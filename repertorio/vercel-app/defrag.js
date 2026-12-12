// Converte MP4 fragmentado (como o Chrome grava) em MP4 normal, com duração certa. Não recodifica.
function mp4Normal(ab){
  const d=new DataView(ab),u8=new Uint8Array(ab);
  const tipo=o=>String.fromCharCode(u8[o+4],u8[o+5],u8[o+6],u8[o+7]);
  function filhos(ini,fim){const r=[];let o=ini;while(o+8<=fim){let sz=d.getUint32(o),h=8;if(sz===1){sz=Number(d.getBigUint64(o+8));h=16}else if(sz===0)sz=fim-o;if(sz<h||o+sz>fim)break;r.push({t:tipo(o),o,h,sz,c:o+h,f:o+sz});o+=sz}return r}
  const topo=filhos(0,ab.byteLength);
  const moov=topo.find(b=>b.t==="moov");if(!moov||!topo.some(b=>b.t==="moof"))return null;
  const mk=(b)=>filhos(b.c,b.f);const ach=(arr,t)=>arr.find(x=>x.t===t);
  const mvKids=mk(moov),traks=mvKids.filter(b=>b.t==="trak"),mvex=ach(mvKids,"mvex");
  const trex={};if(mvex)for(const b of mk(mvex))if(b.t==="trex"){const id=d.getUint32(b.c+4);trex[id]={dur:d.getUint32(b.c+12),size:d.getUint32(b.c+16),flags:d.getUint32(b.c+20)}}
  const T={};for(const tk of traks){const tkhd=ach(mk(tk),"tkhd"),v=u8[tkhd.c],id=d.getUint32(tkhd.c+(v===1?20:12));const mdia=ach(mk(tk),"mdia"),mdhd=ach(mk(mdia),"mdhd"),mv=u8[mdhd.c];T[id]={tk,ts:d.getUint32(mdhd.c+(mv===1?20:12)),am:[]}}
  for(const mf of topo.filter(b=>b.t==="moof")){
    for(const tf of mk(mf).filter(b=>b.t==="traf")){
      const k=mk(tf),th=ach(k,"tfhd"),fl=d.getUint32(th.c)&0xffffff,id=d.getUint32(th.c+4);let p=th.c+8;
      const df=trex[id]||{dur:0,size:0,flags:0};let base=mf.o,dDur=df.dur,dSize=df.size,dFl=df.flags;
      if(fl&1){base=Number(d.getBigUint64(p));p+=8}if(fl&2)p+=4;if(fl&8){dDur=d.getUint32(p);p+=4}if(fl&0x10){dSize=d.getUint32(p);p+=4}if(fl&0x20){dFl=d.getUint32(p);p+=4}
      const tr=T[id];if(!tr)continue;
      for(const tn of k.filter(b=>b.t==="trun")){
        const v=u8[tn.c],tfl=d.getUint32(tn.c)&0xffffff,n=d.getUint32(tn.c+4);let q=tn.c+8,off=base;
        if(tfl&1){off=base+d.getInt32(q);q+=4}let first=null;if(tfl&4){first=d.getUint32(q);q+=4}
        for(let i=0;i<n;i++){let du=dDur,sz=dSize,f=dFl,ct=0;
          if(tfl&0x100){du=d.getUint32(q);q+=4}if(tfl&0x200){sz=d.getUint32(q);q+=4}if(tfl&0x400){f=d.getUint32(q);q+=4}if(tfl&0x800){ct=v===0?d.getUint32(q):d.getInt32(q);q+=4}
          if(i===0&&first!==null)f=first;tr.am.push({o:off,sz,du,f,ct});off+=sz}}}}
  // monta: ftyp + mdat + moov
  const partes=[];const B=(t,...c)=>{const len=8+c.reduce((a,x)=>a+x.byteLength,0);const h=new Uint8Array(8);new DataView(h.buffer).setUint32(0,len);for(let i=0;i<4;i++)h[4+i]=t.charCodeAt(i);return cat([h,...c])};
  const cat=a=>{const n=a.reduce((s,x)=>s+x.byteLength,0),r=new Uint8Array(n);let o=0;for(const x of a){r.set(x,o);o+=x.byteLength}return r};
  const u32=a=>{const r=new Uint8Array(a.length*4),v=new DataView(r.buffer);a.forEach((x,i)=>v.setUint32(i*4,x>>>0));return r};
  const ftyp=topo.find(b=>b.t==="ftyp");const ftypB=ftyp?u8.slice(ftyp.o,ftyp.f):B("ftyp",new TextEncoder().encode("isom"),u32([512]),new TextEncoder().encode("isomiso2avc1mp41"));
  let total=0;for(const id in T)for(const s of T[id].am)total+=s.sz;
  const mdatHdr=new Uint8Array(16);const mv=new DataView(mdatHdr.buffer);mv.setUint32(0,1);mdatHdr.set([109,100,97,116],4);mv.setBigUint64(8,BigInt(total+16));
  let pos=ftypB.byteLength+16;const corpo=new Uint8Array(total);let cp=0;
  for(const id in T)for(const s of T[id].am){corpo.set(u8.subarray(s.o,s.o+s.sz),cp);s.no=pos+cp;cp+=s.sz}
  const mvhdTS=(()=>{const m=ach(mvKids,"mvhd"),v=u8[m.c];return d.getUint32(m.c+(v===1?20:12))})();
  let maxDurMv=0;const novosTraks=[];
  for(const id in T){const tr=T[id],am=tr.am;if(!am.length)continue;
    const dur=am.reduce((a,s)=>a+s.du,0),durMv=Math.round(dur*mvhdTS/tr.ts);maxDurMv=Math.max(maxDurMv,durMv);
    const stts=[];for(const s of am){const l=stts[stts.length-1];if(l&&l[1]===s.du)l[0]++;else stts.push([1,s.du])}
    const temCt=am.some(s=>s.ct);const ctts=[];if(temCt)for(const s of am){const l=ctts[ctts.length-1];if(l&&l[1]===s.ct)l[0]++;else ctts.push([1,s.ct])}
    const sync=[];am.forEach((s,i)=>{if(!(s.f&0x10000))sync.push(i+1)});
    const co=new Uint8Array(am.length*8),cv=new DataView(co.buffer);am.forEach((s,i)=>cv.setBigUint64(i*8,BigInt(s.no)));
    const tkKids=mk(tr.tk);const out=[];
    for(const b of tkKids){
      if(b.t==="tkhd"){const c=u8.slice(b.c,b.f),v=c[0],cv2=new DataView(c.buffer);if(v===1)cv2.setBigUint64(28,BigInt(durMv));else cv2.setUint32(20,durMv);out.push(B("tkhd",c))}
      else if(b.t==="mdia"){const mo=[];for(const m of mk(b)){
          if(m.t==="mdhd"){const c=u8.slice(m.c,m.f),v=c[0],cv3=new DataView(c.buffer);if(v===1)cv3.setBigUint64(24,BigInt(dur));else cv3.setUint32(16,dur);mo.push(B("mdhd",c))}
          else if(m.t==="minf"){const mi=[];for(const x of mk(m)){
              if(x.t==="stbl"){const stsd=ach(mk(x),"stsd");const st=[u8.slice(stsd.o,stsd.f),
                B("stts",u32([0,stts.length,...stts.flat()])),...(temCt?[B("ctts",u32([0,ctts.length,...ctts.flat()]))]:[]),
                B("stsc",u32([0,1,1,1,1])),B("stsz",u32([0,0,am.length,...am.map(s=>s.sz)])),B("co64",u32([0,am.length]),co),
                ...(sync.length&&sync.length<am.length?[B("stss",u32([0,sync.length,...sync]))]:[])];mi.push(B("stbl",...st))}
              else mi.push(u8.slice(x.o,x.f))}mo.push(B("minf",...mi))}
          else mo.push(u8.slice(m.o,m.f))}out.push(B("mdia",...mo))}
      else if(b.t!=="edts")out.push(u8.slice(b.o,b.f))}
    novosTraks.push(B("trak",...out))}
  const mvhd=ach(mvKids,"mvhd"),mc=u8.slice(mvhd.c,mvhd.f),mvv=mc[0],mcv=new DataView(mc.buffer);if(mvv===1)mcv.setBigUint64(24,BigInt(maxDurMv));else mcv.setUint32(16,maxDurMv);
  const outros=mvKids.filter(b=>!["mvhd","trak","mvex"].includes(b.t)).map(b=>u8.slice(b.o,b.f));
  const moovB=B("moov",B("mvhd",mc),...novosTraks,...outros);
  return cat([ftypB,mdatHdr,corpo,moovB]);
}
if(typeof module!=="undefined")module.exports=mp4Normal;

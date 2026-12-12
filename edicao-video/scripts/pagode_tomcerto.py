"""Ensaio 'Tom Certo' (12/12/2026): recorte da parte nítida, color grading quente, tratamento leve de pele (só no tom de pele, 35%),
vertical 1080x1920 com fundo desfocado escuro, título discreto em cima e ondas do som em dourado embaixo. Uso: python3 pagode.py ENTRADA SAIDA [frames:t1,t2]"""
import sys, subprocess, numpy as np, cv2, wave
from PIL import Image, ImageDraw, ImageFont, ImageFilter
SRC, OUT = sys.argv[1], sys.argv[2]; PREV = sys.argv[3] if len(sys.argv) > 3 else None
T0, T1 = 2.55, 91.35; FPS = 30; W, H = 1080, 1920; CW, CH = 720, 952
FD = "/home/user/next-netlify-starter/edicao-video/assets/fonts"
GRADE = ("crop=720:952:0:164,colortemperature=temperature=5400:mix=0.55,eq=contrast=1.06:saturation=1.08:gamma=0.98,"
         "curves=all='0/0 0.25/0.23 0.75/0.78 1/1',hqdn3d=1.5:1.5:3:3")
GOLD = (226, 196, 130)

def pele(img):
    """suaviza só a pele (máscara pelo tom em YCrCb), mantém textura: bilateral misturado a 35% e um leve clareamento"""
    ycc = cv2.cvtColor(img, cv2.COLOR_RGB2YCrCb)
    m = cv2.inRange(ycc, (40, 135, 85), (240, 175, 128)).astype(np.float32) / 255
    m = cv2.GaussianBlur(m, (0, 0), 6)[..., None] * 0.35
    lisa = cv2.bilateralFilter(img, 9, 28, 7).astype(np.float32)
    lisa = np.clip(lisa * 1.04 + 4, 0, 255)                       # pele 4% mais luminosa
    return (img.astype(np.float32) * (1 - m) + lisa * m).astype(np.uint8)

def texto():
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    f1 = ImageFont.truetype(f"{FD}/PlayfairDisplay-Italic.ttf", 92); f2 = ImageFont.truetype(f"{FD}/Montserrat-SemiBold.ttf", 26)
    d.text((W / 2, 118), "Tom Certo", font=f1, fill=(255, 255, 255, 255), anchor="mm")
    d.text((W / 2, 196), "E  N  S  A  I  O", font=f2, fill=GOLD + (255,), anchor="mm")
    d.rectangle((W / 2 - 40, 226, W / 2 + 40, 228), fill=GOLD + (200,))
    sh = lay.copy(); sh.putalpha(lay.getchannel("A").point(lambda v: int(v * .5))); sh = sh.filter(ImageFilter.GaussianBlur(10))
    out = Image.new("RGBA", (W, H), (0, 0, 0, 0)); out.alpha_composite(sh, (0, 4)); out.alpha_composite(lay); return out

def amplitudes():
    raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(T0), "-t", str(T1 - T0), "-i", SRC, "-ac", "1", "-ar", "48000", "-f", "s16le", "-"], capture_output=True).stdout
    a = np.frombuffer(raw, np.int16).astype(np.float32) / 32768; n = int((T1 - T0) * FPS); hop = 1600
    e = np.array([np.sqrt((a[k * hop:(k + 1) * hop] ** 2).mean()) if k * hop < len(a) else 0 for k in range(n)])
    return e / (np.percentile(e, 97) + 1e-6)

TXT = texto(); AMP = None
def compor(fr, k):
    fr = pele(fr)
    fg = cv2.resize(fr, (1080, 1428), interpolation=cv2.INTER_LANCZOS4)
    fg = cv2.addWeighted(fg, 1.25, cv2.GaussianBlur(fg, (0, 0), 1.6), -0.25, 0)       # nitidez leve depois de ampliar
    bg = cv2.resize(fr, (W // 10, int(W / 10 * CH / CW)), interpolation=cv2.INTER_AREA); bg = cv2.GaussianBlur(bg, (0, 0), 3)
    bg = cv2.resize(bg, (W, int(W * CH / CW))); y0 = (bg.shape[0] - H) // 2
    bg = bg[max(0, y0):max(0, y0) + H] if bg.shape[0] >= H else cv2.resize(bg, (W, H))
    bg = (bg.astype(np.float32) * 0.38).astype(np.uint8)
    out = bg.copy(); Y = 246; m = np.ones((1428, 1080, 1), np.float32); f = 36; r = np.linspace(0, 1, f)[:, None, None]
    m[:f] *= r; m[-f:] *= r[::-1]
    out[Y:Y + 1428] = (fg * m + out[Y:Y + 1428] * (1 - m)).astype(np.uint8)
    im = Image.fromarray(out).convert("RGBA")
    a = min(1, k / 18) * min(1, (len(AMP) - k) / 20)
    t = TXT if a >= 1 else Image.fromarray((np.array(TXT) * np.array([1, 1, 1, a])).astype(np.uint8))
    im.alpha_composite(t)
    d = ImageDraw.Draw(im); n = 41; cx = W / 2
    for i in range(n):                                            # ondas do som: barras finas douradas, suavizadas no tempo
        kk = max(0, min(len(AMP) - 1, k - abs(i - n // 2)))
        v = np.mean(AMP[max(0, kk - 2):kk + 3]); hh = 6 + 70 * min(1, v) * (1 - abs(i - n // 2) / (n / 2)) ** 0.6
        x = cx + (i - n // 2) * 18; d.rounded_rectangle((x - 4, 1798 - hh / 2, x + 4, 1798 + hh / 2), 4, fill=GOLD + (int(200 * a),))
    return im.convert("RGB")

def main():
    global AMP
    AMP = amplitudes()
    if PREV:
        for ts in PREV[7:].split(","):
            raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(T0 + float(ts)), "-i", SRC, "-frames:v", "1", "-vf", GRADE, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
            compor(np.frombuffer(raw, np.uint8).reshape(CH, CW, 3), int(float(ts) * FPS)).save(f"prev_{ts}.jpg", quality=90)
        return
    dec = subprocess.Popen(["ffmpeg", "-v", "error", "-ss", str(T0), "-t", str(T1 - T0), "-i", SRC, "-vf", GRADE + ",fps=30", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p", OUT], stdin=subprocess.PIPE)
    k = 0
    while True:
        raw = dec.stdout.read(CW * CH * 3)
        if len(raw) < CW * CH * 3: break
        enc.stdin.write(compor(np.frombuffer(raw, np.uint8).reshape(CH, CW, 3), k).tobytes()); k += 1
    enc.stdin.close(); enc.wait(); print("ok", k)
main()

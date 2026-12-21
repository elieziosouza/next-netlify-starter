// Sugestão de tom para a voz do cantor (baixo-barítono), a partir da voz do cantor original.
// Valores aproximados: servem de ponto de partida para testar, não substituem o ouvido.
(function(){
// artista -> classificação vocal de quem canta a gravação mais conhecida ("?" = menos certeza)
window.VOZ_EXTRA={
 "Jota Quest":"tenor","Nando Reis":"barítono","Legião Urbana":"barítono","Titãs":"barítono","Skank":"tenor",
 "Paralamas do Sucesso":"barítono?","Charlie Brown Jr.":"barítono?","Raimundos":"tenor?","Tribalistas":"vozes variadas",
 "Marisa Monte":"mezzo-soprano","Caetano Veloso":"tenor","Alceu Valença":"tenor","Cazuza":"barítono",
 "Adriana Calcanhotto":"contralto?","Maria Gadú":"contralto","Ana Vilela":"mezzo-soprano?","Vitor Kley":"tenor",
 "Banda do Mar":"mezzo-soprano?","Chitãozinho & Xororó":"tenor","Almir Sater":"barítono","Roberto Carlos":"tenor?",
 "Grupo Revelação":"tenor","Arlindo Cruz":"barítono","Fundo de Quintal":"vozes variadas","Adoniran Barbosa":"barítono?",
 "Djavan":"tenor","Milton Nascimento":"tenor","Gilberto Gil":"tenor","Chico Buarque":"barítono","Tim Maia":"barítono",
 "Ed Motta":"barítono","Seu Jorge":"baixo-barítono","Lulu Santos":"tenor","Kid Abelha":"mezzo-soprano?","Capital Inicial":"barítono?",
 "Engenheiros do Hawaii":"tenor?","Barão Vermelho":"barítono?","Frejat":"barítono?","Zeca Baleiro":"barítono","Lenine":"barítono?",
 "Jorge Vercillo":"tenor","Fábio Jr.":"tenor?","Zé Ramalho":"baixo-barítono","Fagner":"tenor","Belchior":"barítono",
 "Renato Teixeira":"barítono","Sérgio Reis":"baixo-barítono?","Zezé Di Camargo & Luciano":"tenor","Leonardo":"barítono?",
 "Bruno & Marrone":"tenor","Jorge & Mateus":"tenor","Henrique & Juliano":"tenor","Gusttavo Lima":"tenor","Luan Santana":"tenor",
 "Marília Mendonça":"contralto?","Anavitória":"mezzo-soprano?","Melim":"tenor?","Armandinho":"tenor?","Natiruts":"tenor?",
 "Cidade Negra":"barítono?","O Rappa":"barítono?","Los Hermanos":"barítono?","Pitty":"mezzo-soprano?","Rita Lee":"mezzo-soprano?",
 "Elis Regina":"mezzo-soprano","Gal Costa":"soprano","Maria Bethânia":"contralto","Cássia Eller":"contralto","Ivete Sangalo":"mezzo-soprano",
 "Zeca Pagodinho":"barítono","Jorge Aragão":"barítono","Péricles":"tenor","Thiaguinho":"tenor","Exaltasamba":"tenor","Sorriso Maroto":"tenor",
 "Raça Negra":"tenor","Só Pra Contrariar":"tenor","Alcione":"contralto","Beth Carvalho":"contralto","Diogo Nogueira":"barítono",
 "Paulinho da Viola":"barítono","Martinho da Vila":"baixo-barítono","Benito di Paula":"barítono?","Vinicius de Moraes":"barítono?",
 "Tom Jobim":"barítono","João Gilberto":"barítono?","Toquinho":"barítono?","Emílio Santiago":"barítono","Agepê":"tenor?"
};
window.CANTOR_EXTRA={"Jota Quest":"Rogério Flausino","Legião Urbana":"Renato Russo","Titãs":"Sérgio Britto","Skank":"Samuel Rosa",
 "Paralamas do Sucesso":"Herbert Vianna","Charlie Brown Jr.":"Chorão","Raimundos":"Digão","Banda do Mar":"Mallu Magalhães",
 "Grupo Revelação":"Xande de Pilares","Chitãozinho & Xororó":"Xororó","Exaltasamba":"Péricles","Só Pra Contrariar":"Alexandre Pires",
 "Raça Negra":"Luiz Carlos","Capital Inicial":"Dinho Ouro Preto","Engenheiros do Hawaii":"Humberto Gessinger","Barão Vermelho":"Frejat",
 "Kid Abelha":"Paula Toller","Cidade Negra":"Toni Garrido","O Rappa":"Falcão","Los Hermanos":"Marcelo Camelo","Melim":"Rodrigo Melim",
 "Sorriso Maroto":"Bruno Cardoso","Natiruts":"Alexandre Carlo"};
})();

// voz por música (quando o artista não está no catálogo); "?" = aproximado
window.VOZ_ID=Object.assign(window.VOZ_ID||{},{"sonho-meu":"contralto?","lucidez":"barítono","coisinha-do-pai":"barítono","camarao-que-dorme":"barítono",
 "nascente":"tenor?","mar-de-carinho":"tenor?","meiguice-descarada":"tenor?","samba-de-arere":"tenor","sentimento-nu":"tenor?","sentinela-eu-era-feliz":"tenor?",
 "mina-de-fe":"tenor?","chua-chua-fui-passear-no-norte-moema-morenou":"vozes variadas"});
Object.assign(window.VOZ_EXTRA,{"Dona Ivone Lara":"contralto?","Reynaldo":"tenor?","Reinaldo":"tenor?","Sem Compromisso":"tenor?","Sem compromisso":"tenor?",
 "Grupo Sensação":"tenor?","Sensação":"tenor?","Art Popular":"tenor?","Grupo Malícia":"tenor?","Grupo Malicia":"tenor?","Os Morenos":"tenor?","Os morenos":"tenor?",
 "Grupo Fundo de Quintal":"vozes variadas","Almir Guineto":"barítono?"});

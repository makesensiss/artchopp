// Troque o nome aqui para atualizar o site inteiro.
var NOME = "Art Chopp";

document.title = NOME + " – Hamburgueria e comida brasileira";
document.querySelectorAll("[data-nome]").forEach(function(e){e.textContent = NOME;});

// letras do nome animadas (uma entrada orquestrada por slide)
function letras(el){
  el.textContent = "";
  var i = 0;
  NOME.split("").forEach(function(c){
    var s = document.createElement("span");
    s.textContent = c === " " ? "\u00a0" : c;
    s.style.animationDelay = (i++ * 45) + "ms";
    el.appendChild(s);
  });
}
var titulos = document.querySelectorAll("[data-nome-letras]");
titulos.forEach(letras);

// slide
var slides = document.querySelectorAll(".slide"), pontos = document.getElementById("pontos"), atual = 0, timer;
slides.forEach(function(_, i){
  var b = document.createElement("button");
  b.className = "ponto" + (i === 0 ? " ativo" : "");
  b.setAttribute("aria-label", "Ir para o slide " + (i + 1));
  b.onclick = function(){ ir(i); reiniciar(); };
  pontos.appendChild(b);
});
function ir(n){
  var velho = slides[atual];
  velho.classList.add("saindo"); velho.classList.remove("ativo");
  setTimeout(function(){ velho.classList.remove("saindo"); }, 700);
  atual = (n + slides.length) % slides.length;
  slides[atual].classList.add("ativo");
  letras(titulos[atual]);
  pontos.querySelectorAll(".ponto").forEach(function(p, i){ p.classList.toggle("ativo", i === atual); });
}
function reiniciar(){ clearInterval(timer); timer = setInterval(function(){ ir(atual + 1); }, 5500); }
document.getElementById("ant").onclick = function(){ ir(atual - 1); reiniciar(); };
document.getElementById("prox").onclick = function(){ ir(atual + 1); reiniciar(); };
reiniciar();

var FOTOS = {
 "costela": "img/costela.jpg",
 "burger": "img/burger.jpg",
 "tabua": "img/tabua.jpg",
 "parmegiana": "img/parmegiana.jpg",
 "picanha": "img/picanha.jpg",
 "petisco": "img/petisco.jpg",
 "bolinho": "img/bolinho.jpg",
 "filezinho": "img/filezinho.jpg",
 "sobremesa": "img/sobremesa.jpg",
 "drinks": "img/drinks.jpg"
};
document.querySelectorAll("[data-foto]").forEach(function(i){ i.src = FOTOS[i.getAttribute("data-foto")]; });
var DSL = `# Almoço|parmegiana
## Proteínas para o almoço, buffet liberado|Terça a sexta, das 11h30 às 16h
Peito de frango||39,90
Sobrecoxa desossada||39,90
Carré||39,90
Peito de frango à milanesa||42,90
Alcatra à milanesa||44,90
Alcatra||44,90
Contra filé||44,90
Parmegiana de frango||48,90
Parmegiana de carne||50,90
Ancho||50,90
# Petiscos|petisco
## Petiscos de buteco
Bolinho de ouro|Massa feita com queijo muçarela e queijo minas marinado por 40min no chopp, com recheio de costela bovina defumada por 14 horas em lenha de macieira e molho da costela puxado com cebola.|39,90
Toscana gratinada com recheio de pão de alho||39,90
O porquinho deu o cuscuz|Copa lombo defumada em lenha de macieira por mais de 10h, servida com farofa de cuscuz nordestino.|39,90
Peitinho de boi defumado com chips de aipim|Peito bovino defumado em lenha de macieira por mais de 10h, acompanha chips de aipim e vinagrete da casa.|45,90
Caldos|Feijão Amigo, Caldo Verde ou Caldo de Ervilha. Servidos em 400ml.|29,90
## Porções
Batata frita|700g|45,90
Batata cheddar e bacon|700g|49,90
Batata frita com queijo e bacon|700g|49,90
Aipim frito ou cozido|550g|55,90
Calabresa acebolada|550g, acompanha torradas|55,90
Torresmo mineiro|700g|68,90
Gurjão de frango|800g|90,90
Frango à passarinho|1,5kg|90,90
Filezinho aperitivo|500g, acompanha torradas|95,90
Carne seca desfiada|500g, acompanha torradas|95,90
# Bolinhos e pastéis|bolinho
## Bolinhos|Cada bolinho R$ 13,90. Porção com 4 unidades: R$ 44,90.
Aipim com carne seca|Recheado com carne seca desfiada e queijo muçarela.|13,90
Feijoada|Massa de feijoada com bacon, calabresa, couve fresquinha e super leve.|13,90
Costela bovina|Costela defumada em lenha de macieira por 6 horas e mais 8 horas para deixar desfiando, um sabor que só se encontra no Art Chopp.|13,90
Costela suína|Costela suína defumada em lenha de macieira por 2 horas e mais 4 horas para finalizar com uma pitada de molho barbecue.|13,90
Cupim|Cupim defumado em lenha de macieira e queijo muçarela.|13,90
## Pastéis|Cada pastel R$ 13,90. Porção com 4 unidades: R$ 44,90.
Carne moída|Carne moída com tempero da casa.|13,90
Queijo|Queijo muçarela.|13,90
Carne seca|Carne seca triturada e catupiry de verdade.|13,90
Costela suína|Costela suína defumada e um toque de molho de barbecue.|13,90
Costela bovina|Costela bovina defumada em lenha de macieira.|13,90
Cupim|Cupim defumado em lenha de macieira e queijo muçarela.|13,90
Camarão|Recheio de camarão com molho caseiro.|13,90
Chocolate preto|Delicioso chocolate ao leite sem miserinha.|13,90
# Hambúrgueres|burger
## Hambúrguer na brasa
Art Cheeseburguer|Pão, hambúrguer de 120g na brasa, cheddar, ketchup e alface.|30,90
Art Burguer|Pão, hambúrguer de 180g na brasa, cebola caramelizada, bacon em cubos e cheddar.|40,90
Art Salada|Pão, hambúrguer de 180g, cheddar, alface, tomate, cebola roxa e gergelim.|40,90
Art Bacon|Pão, hambúrguer de 180g na brasa, 4 tiras de bacon e 2 fatias de cheddar.|40,90
Art Queijos|Pão, hambúrguer de 180g, gorgonzola, muçarela, manjericão, tomate cereja e gergelim.|44,90
Sem Miserinha Burguer|Pão, 2 hambúrgueres de 180g na brasa, cebola caramelizada, bacon em cubos e cheddar.|59,90
# Churrasco e tábuas|filezinho
## Churrasco|Linguiça, fraldinha, contra-filé e ancho: com guarnição ou gratinado, mais R$ 18,00.
Meio de asa (tulipinha)|800g|69,90
Sobrecoxa desossada|800g|69,90
Coração|800g|69,90
Linguiça mineira|600g|85,90
Fraldinha|600g|135,90
Contra-filé|600g|135,90
Bife de ancho|600g|139,90
## Tábuas sem miserinha
Filezinho Art Chopp|1,4kg de muito sabor. Tiras de filé de alcatra no molho shoyu acebolado, cobertas com muçarela e cheddar, acompanhadas de batata frita.|138,90
Combinado de carne seca|1,3kg de muito sabor. Generosas fatias de carne seca com cebola e aipim cozido na manteiga de garrafa, cobertos com queijo muçarela gratinado.|145,90
Tábua mineira|2kg de pura gostosura. Majestosa carne seca desfiada e acebolada, acompanhada de linguicinha mineira artesanal, aipim frito e torresmo mineiro frito.|218,90
Tábua Art Chopp|2kg de pura gostosura. Calabresa acebolada, bolinho de queijo (feito com massa do petisco tipo rei), filé de alcatra aperitivo acebolado e batata frita.|208,90
# Costelas defumadas|costela
## Costela suína defumada em lenha de macieira|Escolha até 3 acompanhamentos
Costela suína|Defumada em lenha de macieira por 1h30 e finalizada por mais 5h no pit smoker. Mix exclusivo de 9 temperos, inspirado no american barbecue, com sabor levemente adocicado.|1 pessoa (600g)=75,90;2 pessoas (1,2kg)=135,90;4 pessoas (2,4kg)=208,90
## Costela bovina defumada em lenha de macieira|Escolha até 3 acompanhamentos
Costela bovina|Defumada em lenha de macieira por 4 horas, com mix exclusivo da casa de 11 temperos. Mantém as características do american barbecue tradicional: carne extremamente macia, desmanchando, com um toque levemente adocicado. Com guarnição.|2 pessoas (1,2kg)=185,90;4 pessoas (2,4kg)=275,90
# Refeições|picanha
## Refeições
Feijoada|Acompanha guarnição: arroz, couve mineira, torresmo e farofa.|1 pessoa=68,90;2 pessoas=118,90;3 pessoas=179,90
Parmegiana|Com molho de tomate, queijo gratinado, purê de batata ou batata frita e arroz branco.|Frango, 2 pessoas (600g)=99,90;Frango, 4 pessoas (1,2kg)=182,90;Carne, 2 pessoas (600g)=115,99;Carne, 4 pessoas (1,2kg)=198,90
Picanha na brasa|Com guarnições à escolha: arroz, farofa, fritas e molho à campanha.|1 pessoa (500g)=139,90;2 pessoas (1kg)=209,90;4 pessoas (1,8kg)=299,90
Cupim|Defumado por 4 horas em lenha de macieira e finalizado por mais 6 horas no pit smoker. Com arroz, farofa, fritas e molho à campanha (a escolher).|2 pessoas (600g)=189,90;4 pessoas (1,2kg)=299,90
## Guarnições|Escolha até 3 opções, para quem pediu refeição.
Arroz branco|Soltinho e macio, feito na hora com alho e um toque de óleo. O companheiro certo para qualquer prato da casa.|15,00
Arroz de brócolis|Arroz soltinho misturado com brócolis fresco refogado no alho. Leve, colorido e cheio de sabor.|15,00
Arroz maluco|Arroz bem temperado, misturado com calabresa, bacon e ovo. Uma guarnição que quase vira prato principal.|15,00
Farofa com bacon e calabresa|Farofa crocante de farinha de mandioca, dourada com bacon e calabresa fritos. Perfeita com carnes e feijoada.|15,00
Farofa de ovos|Farofa macia e amanteigada com ovos mexidos e cebola. Aquela farofa de casa.|15,00
Farofa de cuscuz|Feita com flocão de milho hidratado e temperado, solta e dourada. Combina muito com carne seca e costela.|15,00
Batata frita|Palitos de batata fritos na hora, sequinhos por fora e macios por dentro. Para dividir na mesa.|45,90
Batata portuguesa|Batatas douradas com azeite, alho e ervas. Crocantes por fora e bem macias por dentro.|45,90
Guarnições completas|Pergunte ao seu garçom.|32,90
## Extra
Feijão|Feijão cozido devagar com temperos da casa, de caldo grosso e encorpado. O toque de comida caseira da refeição.|15,00
Salada|Folhas frescas, tomate e cebola, temperadas na hora. Para equilibrar a refeição.|18,00
## Prato infantil|Pratos apenas para crianças.
Prato infantil|Arroz, feijão, batata frita e frango ou carne.|39,90
# Sobremesas|sobremesa
## Sobremesas
Petit gâteau com sorvete|Bolinho de chocolate com sorvete de creme.|35,90
Brownie com sorvete de creme||35,90
Taça de sorvete|Sabor creme, com fruta a escolher: banana ou morango.|22,90
# Drinks|drinks
## Batidas|Sabores: café, churros, coco, limão, maracujá, milho verde, ovomaltine e paçoca.
Copo 200ml||18,00
Garrafa 1L||55,90
Aquarela de shot||32,90
## Caipirinha e caipivodka (400ml)|Sabores: maracujá, limão, abacaxi, kiwi e morango.
Caipirinha||23,90
Caipivodka||25,90
## Drinks da casa
Red & Guaraná|JW Red Label, refrigerante sabor guaraná e laranja.|33,90
Sexy on the Beach|Vodka, licor de pêssego, suco de laranja e xarope de groselha.|33,90
Lagoa Azul|Vodka, licor curaçau e suco de limão.|33,90
Piña Colada|Vodka Smirnoff, suco de abacaxi e leite de coco.|33,90
Art Drink|Sabores, com ou sem álcool.|29,90
Margarita|Tequila, licor de laranja e suco de limão.|36,90
Tereza Batista|Licor de banana, maracujá, limão e espuma de gengibre.|38,90
Smirnoff Mule|Vodka Smirnoff, suco de limão Tahiti, água com gás e espuma de gengibre.|33,90
JW Penicilin|JW Black Label, suco de limão siciliano, xarope de mel e gengibre fresco.|38,90
Gordon’s Tônica|Gordon’s London Dry, água tônica e limão Tahiti.|33,90
Tanqueray Fitzgerald|Tanqueray London Dry, suco de limão siciliano, xarope de açúcar e angostura.|36,90
Bossa Nova Sour|Tanqueray Bossa Nova, suco de limão Tahiti, xarope de açúcar e hortelã.|35,90
# Chopp e bebidas
## Chopp
Brahma Claro|Caldereta e caneca 0°|Caldereta=8,90;Caneca 0°=12,50
Vinho|Caldereta e caneca 0°|Caldereta=9,50;Caneca 0°=14,50
## Garrafa 600ml
Brahma||12,00
Budweiser||12,00
Original||16,00
Spaten||16,00
Stella||18,00
Stella Pure Gold||18,00
Corona||21,00
## Long necks
Stella Pure Gold||16,00
Corona||16,00
Corona Zero||16,00
Michelob Ultra||16,00
## Doses
Cachaça com mel e canela||12,00
Vodka||18,00
Tequila|Ouro ou prata|28,90
Red Label||28,90
Black Label||35,90
## Sem álcool
Água sem gás||5,50
Água com gás||5,50
Refrigerante||8,90
Suco Del Valle||8,50
Mate|Garrafinha|7,00
Copo de suco natural||12,00
Jarra de suco natural||25,90
Red Bull||19,90
## Vinhos|Preço por garrafa. Taça de vinho suave ou seco: R$ 24,90.
Torre Romànica Rosso|Itália|98,90
Torre Romànica Bianco|Itália|98,90
Errázuriz Pinot Noir|Chile|92,90
Errázuriz Sauvignon Blanc|Chile|92,90
Errázuriz Shiraz|Chile|92,90
VIK A Edição Limitada|Chile|198,90
Viejo Feo Tinajas Carménère|Chile|92,90
Viejo Feo Tinajas Cabernet Sauvignon|Chile|92,90
Buenos Aires Malbec|Argentina|85,90
Buenos Aires Cabernet Sauvignon|Argentina|85,90`;
var tabs = [];
DSL.split("\n").forEach(function(l){
  l = l.trim(); if(!l) return;
  var t = tabs[tabs.length-1], g = t && t.grupos[t.grupos.length-1];
  if(l.slice(0,2) === "##"){ var q = l.slice(2).split("|"); t.grupos.push({t:q[0].trim(), nota:(q[1]||"").trim(), itens:[]}); }
  else if(l[0] === "#"){ var p = l.slice(1).split("|"); tabs.push({nome:p[0].trim(), foto:(p[1]||"").trim(), grupos:[]}); }
  else { var r = l.split("|"); g.itens.push({n:r[0].trim(), d:(r[1]||"").trim(), p:(r[2]||"").trim()}); }
});
var cats = document.getElementById("categorias"), menu = document.getElementById("menuCompleto"), btnVer = document.getElementById("verCardapio"), buscaTopo = document.getElementById("buscaTopo"), sug = document.getElementById("sugestoes"), aberto = false;
var IFOOD = "https://www.ifood.com.br/delivery/rio-de-janeiro-rj/art-chopp-taquara/34d9c07d-98aa-41c7-9362-6a9fb9dea59d?utm_medium=share";
var POS = ["20% 30%","80% 60%","50% 50%","15% 85%","90% 15%","40% 70%"];
var ILUS = {
 caneca:'<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="22" y="30" width="44" height="52" rx="6" fill="#ffc93c" stroke="#fff" stroke-width="3"/><path d="M66 40h10a8 8 0 0 1 8 8v12a8 8 0 0 1-8 8H66" fill="none" stroke="#fff" stroke-width="5"/><path d="M20 32c0-10 10-14 16-10 4-7 14-7 18 0 6-3 14 2 14 10z" fill="#fff"/><path d="M32 42v34M44 42v34M56 42v34" stroke="#fff" stroke-opacity=".35" stroke-width="3"/></svg>',
 garrafa:'<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="43" y="4" width="14" height="6" rx="2" fill="#d62d20"/><path d="M44 10h12v22l8 14v44a4 4 0 0 1-4 4H40a4 4 0 0 1-4-4V46l8-14z" fill="#6b3a12" stroke="#fff" stroke-width="3"/><rect x="38" y="54" width="24" height="22" rx="3" fill="#ffc93c"/></svg>',
 dose:'<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 28h40l-5 54a4 4 0 0 1-4 4H39a4 4 0 0 1-4-4z" fill="none" stroke="#fff" stroke-width="3"/><path d="M33 46h34l-2 36H35z" fill="#ffc93c" opacity=".85"/></svg>',
 copo:'<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M58 6l-6 36" stroke="#d62d20" stroke-width="5" stroke-linecap="round"/><path d="M28 26h44l-5 58a4 4 0 0 1-4 4H37a4 4 0 0 1-4-4z" fill="none" stroke="#fff" stroke-width="3"/><path d="M31 44h38l-3 40H34z" fill="#5a2418"/><rect x="38" y="48" width="12" height="12" rx="2" fill="#fff" opacity=".5"/><rect x="52" y="60" width="12" height="12" rx="2" fill="#fff" opacity=".5"/></svg>',
 vinho:'<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M26 10h10v20l5 10v44a3 3 0 0 1-3 3H24a3 3 0 0 1-3-3V40l5-10z" fill="#5a0f2a" stroke="#fff" stroke-width="3"/><path d="M60 14h26c0 22-4 34-13 36-9-2-13-14-13-36z" fill="#8f1a3a" stroke="#fff" stroke-width="3"/><path d="M73 50v30M62 82h22" stroke="#fff" stroke-width="3"/></svg>',
 coquetel:'<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M20 22h60L50 56z" fill="#ff6b5a" stroke="#fff" stroke-width="3"/><path d="M50 56v28M34 86h32" stroke="#fff" stroke-width="3"/><circle cx="72" cy="20" r="8" fill="#ffc93c"/></svg>'
};
function ilus(t, g){
  if(t.nome === "Drinks") return ILUS.coquetel;
  var k = {"Chopp":"caneca","Garrafa 600ml":"garrafa","Long necks":"garrafa","Doses":"dose","Sem álcool":"copo","Vinhos":"vinho"}[g.t];
  return k ? ILUS[k] : null;
}
function norm(x){ return x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""); }
function slug(n){ return "cat-" + n.toLowerCase().replace(/[^a-z0-9]+/g,"-"); }
function el(tag, cls, txt){ var e = document.createElement(tag); if(cls) e.className = cls; if(txt) e.textContent = txt; return e; }
function minPreco(p){
  var v = p.split(";").map(function(x){ return parseFloat(x.split("=").pop().replace(",",".")); });
  return Math.min.apply(null, v).toFixed(2).replace(".",",");
}
var uid = 0, ITENS = [];
function cartao(it, t, g, i){
  var c = el("div","cartao cit"), id = "it-" + (uid++), capa = null, svg = ilus(t, g);
  c.id = id; c.dataset.q = norm(it.n + " " + it.d); c.dataset.cat = t.nome;
  c.dataset.precos = it.p.split(";").map(function(x){ return parseFloat(x.split("=").pop().replace(",",".")); }).join(",");
  if(t.nome === "Costelas defumadas" && t.foto){
    capa = el("div","capa"); var im = el("img"); im.src = FOTOS[t.foto]; im.alt = ""; im.loading = "lazy"; im.style.objectPosition = POS[i % POS.length]; capa.appendChild(im);
  } else if(svg){ capa = el("div","capa ilus"); capa.innerHTML = svg; }
  if(capa) c.appendChild(capa);
  var b = el("div","corpo"), r = el("div","rodape"), partes = it.p.split(";");
  b.appendChild(el("b","",it.n)); if(it.d) b.appendChild(el("p","desc",it.d));
  if(partes.length === 1){ r.appendChild(el("span","preco","R$ " + it.p)); r.appendChild(btnAdd(it.n, "", it.p)); }
  else {
    var pr = el("div","vars");
    partes.forEach(function(x){
      var kv = x.split("="), v = el("button","var-btn"); v.type = "button";
      v.setAttribute("aria-label","Adicionar " + it.n + ", " + kv[0] + ", R$ " + kv[1]);
      v.appendChild(el("span","rot",kv[0])); v.appendChild(el("b","","R$ " + kv[1])); v.appendChild(el("span","mais","+"));
      v.onclick = function(){ adicionar(it.n, kv[0], kv[1]); };
      pr.appendChild(v);
    });
    b.appendChild(pr);
  }
  if(r.childNodes.length) b.appendChild(r);
  c.appendChild(b);
  ITENS.push({n:it.n, d:it.d, p:it.p, t:t.nome, g:g.t, id:id});
  return c;
}
function btnAdd(nome, variante, preco){
  var b = el("button","mais","+"); b.type = "button";
  b.setAttribute("aria-label","Adicionar " + nome + " ao carrinho");
  b.onclick = function(){ adicionar(nome, variante, preco); };
  return b;
}
tabs.forEach(function(t){
  var sec = el("div","cat"); sec.id = slug(t.nome); sec.appendChild(el("h3","",t.nome));
  var n = 0;
  t.grupos.forEach(function(g){
    var gm = el("div","grupo-menu"); gm.appendChild(el("h4","",g.t)); if(g.nota) gm.appendChild(el("p","nota-grupo",g.nota));
    var tr = el("div","trilho"); g.itens.forEach(function(it){ tr.appendChild(cartao(it, t, g, n++)); }); gm.appendChild(tr); sec.appendChild(gm);
  });
  cats.appendChild(sec);
});
function expandir(sim){ aberto = sim; menu.hidden = !sim; btnVer.textContent = sim ? "Ver menos ‹" : "Ver cardápio ›"; btnVer.setAttribute("aria-expanded", sim); }
btnVer.onclick = function(){ expandir(!aberto); if(aberto) menu.scrollIntoView({behavior:"smooth", block:"start"}); };
document.querySelectorAll('a[href="#cardapio"]').forEach(function(a){
  a.addEventListener("click", function(e){
    expandir(true);
    var t = a.getAttribute("data-tab");
    if(t){ e.preventDefault(); var alvo = document.getElementById(slug(t)); if(alvo) alvo.scrollIntoView({behavior:"smooth"}); }
  });
});
if(location.hash === "#cardapio") expandir(true);

var filtro = document.getElementById("filtro"), filtroTxt = document.getElementById("filtroTxt");
var pf = document.getElementById("painelFiltro"), btnFiltro = document.getElementById("btnFiltro"), pMin = document.getElementById("pMin"), pMax = document.getElementById("pMax"), chipsCat = document.getElementById("chipsCat"), faixas = document.getElementById("faixas");
var FAIXAS = [["Até R$ 20","0","20"],["R$ 20 a 50","20","50"],["R$ 50 a 100","50","100"],["R$ 100 a 200","100","200"],["Acima de R$ 200","200",""]];
function chip(txt){ var b = el("button","chip",txt); b.type = "button"; b.setAttribute("aria-pressed","false"); return b; }
function marcar(b, on){ b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }
function atualizarFaixas(){ faixas.querySelectorAll(".chip").forEach(function(b){ marcar(b, pMin.value === b.dataset.min && pMax.value === b.dataset.max); }); }
FAIXAS.forEach(function(f){
  var b = chip(f[0]); b.dataset.min = f[1]; b.dataset.max = f[2];
  b.onclick = function(){ var on = !(pMin.value === f[1] && pMax.value === f[2]); pMin.value = on ? f[1] : ""; pMax.value = on ? f[2] : ""; atualizarFaixas(); };
  faixas.appendChild(b);
});
pMin.addEventListener("input", atualizarFaixas); pMax.addEventListener("input", atualizarFaixas);
tabs.forEach(function(t){ var b = chip(t.nome); b.dataset.cat = t.nome; b.onclick = function(){ marcar(b, !b.classList.contains("on")); }; chipsCat.appendChild(b); });
function num(v){ var n = parseFloat(String(v).replace(",",".")); return isNaN(n) ? null : n; }
function brl(n){ return "R$ " + String(n).replace(".",","); }
function limparFiltro(){
  cats.querySelectorAll("[hidden]").forEach(function(x){ x.hidden = false; });
  cats.querySelectorAll(".sel").forEach(function(x){ x.classList.remove("sel"); });
  filtro.hidden = true;
}
function resetFiltros(){
  pMin.value = ""; pMax.value = ""; atualizarFaixas();
  chipsCat.querySelectorAll(".chip").forEach(function(b){ marcar(b, false); });
  btnFiltro.classList.remove("ativo");
}
function aplicar(idSel){
  var termo = buscaTopo.value.trim(), q = norm(termo), fmin = num(pMin.value), fmax = num(pMax.value);
  var sel = [].map.call(chipsCat.querySelectorAll(".chip.on"), function(b){ return b.dataset.cat; });
  var temFiltro = fmin !== null || fmax !== null || sel.length > 0;
  btnFiltro.classList.toggle("ativo", temFiltro);
  if(!q && !temFiltro){ limparFiltro(); return; }
  expandir(true); sug.hidden = true; pf.hidden = true; btnFiltro.setAttribute("aria-expanded","false"); limparFiltro();
  var total = 0;
  cats.querySelectorAll(".cat").forEach(function(cat){
    var algum = false;
    cat.querySelectorAll(".grupo-menu").forEach(function(gm){
      var ga = false;
      gm.querySelectorAll(".cartao").forEach(function(c){
        var ok = (!q || c.dataset.q.indexOf(q) > -1) && (!sel.length || sel.indexOf(c.dataset.cat) > -1) &&
          c.dataset.precos.split(",").some(function(v){ v = parseFloat(v); return (fmin === null || v >= fmin) && (fmax === null || v <= fmax); });
        if(ok){ if(q) c.classList.add("sel"); ga = true; total++; } else { c.hidden = true; }
      });
      gm.hidden = !ga; if(ga) algum = true;
    });
    cat.hidden = !algum;
  });
  var partes = [];
  if(q) partes.push("“" + termo + "”");
  if(fmin !== null && fmax !== null) partes.push("de " + brl(fmin) + " até " + brl(fmax));
  else if(fmin !== null) partes.push("a partir de " + brl(fmin));
  else if(fmax !== null) partes.push("até " + brl(fmax));
  if(sel.length) partes.push(sel.length === 1 ? sel[0] : sel.length + " categorias");
  filtroTxt.textContent = (total ? "Mostrando " + total + (total === 1 ? " item" : " itens") : "Nenhum item encontrado") + " · " + partes.join(" · ");
  filtro.hidden = false; buscaTopo.blur();
  setTimeout(function(){
    var alvo = idSel ? document.getElementById(idSel) : cats.querySelector(".cartao:not([hidden])");
    if(idSel && alvo){ alvo.classList.add("destaque"); setTimeout(function(){ alvo.classList.remove("destaque"); }, 2400); }
    (alvo || filtro).scrollIntoView({behavior:"smooth", block:"center", inline:"center"});
  }, 80);
}
function sugerir(){
  var q = norm(buscaTopo.value.trim()); sug.innerHTML = ""; pf.hidden = true; btnFiltro.setAttribute("aria-expanded","false");
  if(!q){ sug.hidden = true; return; }
  var achados = ITENS.filter(function(x){ return norm(x.n + " " + x.d).indexOf(q) > -1; }).slice(0, 8);
  if(!achados.length){ sug.appendChild(el("div","sem-res","Nenhum item encontrado.")); }
  achados.forEach(function(x){
    var b = el("button","sug"), l = el("span"), multi = x.p.indexOf(";") > -1;
    b.type = "button"; l.appendChild(el("b","",x.n)); l.appendChild(el("small","",x.t + " · " + x.g)); b.appendChild(l);
    b.appendChild(el("span","p",(multi ? "a partir de " : "") + "R$ " + (multi ? minPreco(x.p) : x.p)));
    b.onclick = function(){ aplicar(x.id); };
    sug.appendChild(b);
  });
  sug.hidden = false;
}
buscaTopo.addEventListener("input", function(){ sugerir(); if(!buscaTopo.value.trim()) aplicar(null); });
buscaTopo.addEventListener("keydown", function(e){
  if(e.key === "Enter"){ e.preventDefault(); aplicar(null); }
  if(e.key === "Escape"){ sug.hidden = true; pf.hidden = true; }
});
btnFiltro.onclick = function(){ pf.hidden = !pf.hidden; btnFiltro.setAttribute("aria-expanded", !pf.hidden); sug.hidden = true; };
document.getElementById("pfAplicar").onclick = function(){ aplicar(null); };
document.getElementById("pfLimpar").onclick = function(){ resetFiltros(); aplicar(null); };
document.getElementById("limparBusca").onclick = function(){ buscaTopo.value = ""; sug.hidden = true; resetFiltros(); limparFiltro(); };

var btnC = document.getElementById("btnContatos"), pop = document.getElementById("popContatos");
btnC.addEventListener("click", function(e){ e.stopPropagation(); pop.hidden = !pop.hidden; btnC.setAttribute("aria-expanded", !pop.hidden); });
document.addEventListener("click", function(e){
  if(!pop.hidden && !pop.contains(e.target)){ pop.hidden = true; btnC.setAttribute("aria-expanded","false"); }
  if(!e.target.closest(".busca")){ sug.hidden = true; pf.hidden = true; btnFiltro.setAttribute("aria-expanded","false"); }
});
document.addEventListener("keydown", function(e){ if(e.key === "Escape" && !pop.hidden){ pop.hidden = true; btnC.setAttribute("aria-expanded","false"); } });

var POP = [["burger","Art Burguer","40,90"],["costela","Costela suína, 1 pessoa","75,90"],["tabua","Tábua mineira","218,90"],["picanha","Picanha na brasa, 1 pessoa","139,90"],["parmegiana","Parmegiana de frango, 2 pessoas","99,90"],["filezinho","Filezinho Art Chopp","138,90"],["bolinho","Bolinho de costela bovina","13,90"],["sobremesa","Taça de sorvete","22,90"]];
var trilho = document.getElementById("trilho");
POP.forEach(function(p){
  var c = el("div","cartao"), im = el("img"), b = el("div","corpo"), r = el("div","rodape");
  im.src = FOTOS[p[0]]; im.alt = p[1]; im.loading = "lazy"; c.appendChild(im);
  b.appendChild(el("b","",p[1])); r.appendChild(el("span","preco","R$ " + p[2])); r.appendChild(btnAdd(p[1], "", p[2])); b.appendChild(r); c.appendChild(b); trilho.appendChild(c);
});
var AVALIACOES = [
  // Cole aqui as avaliações reais do Google, uma por linha, neste formato:
  // {nome:"Nome do cliente", nota:5, quando:"há 2 meses", texto:"Comentário do cliente."},
];
(function(){
  var sec = document.getElementById("avaliacoes"), tr = document.getElementById("avTrilho");
  if(!AVALIACOES.length) return;
  sec.hidden = false;
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3.100 6.300 6.900 1-5 4.900 1.200 6.800L12 17.800 5.800 21l1.200-6.800-5-4.900 6.900-1z" fill="currentColor"/></svg>';
  AVALIACOES.forEach(function(a){
    var c = el("article","aval"), est = el("div","estrelas");
    est.setAttribute("role","img"); est.setAttribute("aria-label","Nota " + a.nota + " de 5");
    for(var i = 1; i <= 5; i++){ var w = el("span"); w.innerHTML = STAR; if(i > a.nota) w.firstChild.setAttribute("class","vazia"); est.appendChild(w.firstChild); }
    est.appendChild(el("span","num", String(a.nota).replace(".",",") + ",0".slice(String(a.nota).indexOf(".") > -1 ? 2 : 0)));
    c.appendChild(est); c.appendChild(el("p","","“" + a.texto + "”"));
    var au = el("div","autor"), tx = el("div");
    au.appendChild(el("span","inicial",(a.nome || "?").trim().charAt(0).toUpperCase()));
    tx.appendChild(el("b","",a.nome)); if(a.quando) tx.appendChild(el("small","",a.quando)); au.appendChild(tx);
    c.appendChild(au); tr.appendChild(c);
  });
  function passo(dir){
    var c = tr.querySelector(".aval"), w = c.getBoundingClientRect().width + 16, max = tr.scrollWidth - tr.clientWidth, alvo = tr.scrollLeft + dir * w;
    if(dir > 0 && tr.scrollLeft >= max - 4) alvo = 0;
    if(dir < 0 && tr.scrollLeft <= 4) alvo = max;
    tr.scrollTo({left:alvo, behavior:"smooth"});
  }
  var pausa = false;
  ["mouseenter","focusin","touchstart"].forEach(function(ev){ tr.addEventListener(ev, function(){ pausa = true; }, {passive:true}); });
  ["mouseleave","focusout","touchend"].forEach(function(ev){ tr.addEventListener(ev, function(){ pausa = false; }, {passive:true}); });
  document.getElementById("avAnt").onclick = function(){ passo(-1); };
  document.getElementById("avProx").onclick = function(){ passo(1); };
  if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){ setInterval(function(){ if(!pausa) passo(1); }, 6000); }
})();

(function(){
  var NOME = "consent_artchopp", bn = document.getElementById("cookies");
  function ler(){
    try{ var m = document.cookie.match(new RegExp("(?:^|; )" + NOME + "=([^;]*)")); if(m) return m[1]; }catch(e){}
    try{ return localStorage.getItem(NOME); }catch(e){}
    return null;
  }
  function gravar(v){
    try{ document.cookie = NOME + "=" + v + "; max-age=31536000; path=/; SameSite=Lax" + (location.protocol === "https:" ? "; Secure" : ""); }catch(e){}
    try{ localStorage.setItem(NOME, v); }catch(e){}
  }
  function apagar(){
    try{ document.cookie = NOME + "=; max-age=0; path=/; SameSite=Lax"; }catch(e){}
    try{ localStorage.removeItem(NOME); }catch(e){}
  }
  document.getElementById("cookPref").onclick = function(){ apagar(); bn.hidden = false; };
  if(!ler()) setTimeout(function(){ bn.hidden = false; }, 700);
  document.getElementById("cookAceitar").onclick = function(){ gravar("aceito"); bn.hidden = true; };
  document.getElementById("cookEssenciais").onclick = function(){ gravar("essenciais"); bn.hidden = true; };
})();

var CART_CHAVE = "carrinho_artchopp", carrinho = [];
try{ carrinho = JSON.parse(sessionStorage.getItem(CART_CHAVE) || "[]"); if(!Array.isArray(carrinho)) carrinho = []; }catch(e){ carrinho = []; }
var cartEl = document.getElementById("carrinho"), cartFundo = document.getElementById("cartFundo"), cartLista = document.getElementById("cartLista"), cartBadge = document.getElementById("cartBadge"), toastEl = document.getElementById("toast"), cartMsg = document.getElementById("cartMsg"), ultimoFoco = null, toastT;
function salvarCarrinho(){ try{ sessionStorage.setItem(CART_CHAVE, JSON.stringify(carrinho)); }catch(e){} }
function pnum(t){ return parseFloat(String(t).replace(",",".")); }
function moeda(n){ return "R$ " + n.toFixed(2).replace(".",","); }
function total(){ return carrinho.reduce(function(a,l){ return a + l.preco * l.qtd; }, 0); }
function resumo(){
  var t = "Pedido Art Chopp\n";
  carrinho.forEach(function(l){ t += l.qtd + "x " + l.nome + (l.variante ? " (" + l.variante + ")" : "") + " - " + moeda(l.preco * l.qtd) + "\n"; });
  return t + "Total pelo cardápio do site: " + moeda(total());
}
function avisar(txt){ toastEl.textContent = txt; toastEl.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(function(){ toastEl.classList.remove("on"); }, 1800); }
function adicionar(nome, variante, preco){
  var id = nome + "|" + variante, l = carrinho.filter(function(x){ return x.id === id; })[0];
  if(l){ l.qtd++; } else { carrinho.push({id:id, nome:nome, variante:variante, preco:pnum(preco), qtd:1}); }
  salvarCarrinho(); renderCarrinho(); avisar(nome + " adicionado ao carrinho");
  cartBadge.classList.remove("pulo"); void cartBadge.offsetWidth; cartBadge.classList.add("pulo");
}
function mudarQtd(id, d){
  var l = carrinho.filter(function(x){ return x.id === id; })[0]; if(!l) return;
  l.qtd += d; if(l.qtd <= 0) carrinho = carrinho.filter(function(x){ return x.id !== id; });
  salvarCarrinho(); renderCarrinho();
}
function renderCarrinho(){
  var n = carrinho.reduce(function(a,l){ return a + l.qtd; }, 0);
  cartBadge.textContent = n; cartBadge.hidden = !n;
  cartLista.innerHTML = "";
  if(!carrinho.length){ cartLista.appendChild(el("p","cart-vazio","Seu carrinho está vazio. Toque no + dos itens do cardápio para adicionar.")); }
  carrinho.forEach(function(l){
    var li = el("div","cart-item"), e = el("div"), d = el("div","ci-preco", moeda(l.preco * l.qtd)), q = el("div","qtd");
    e.appendChild(el("b","",l.nome)); if(l.variante) e.appendChild(el("small","",l.variante)); e.appendChild(el("small","",moeda(l.preco) + " cada"));
    var menos = el("button","","−"), mais_ = el("button","","+");
    menos.type = mais_.type = "button"; menos.setAttribute("aria-label","Diminuir " + l.nome); mais_.setAttribute("aria-label","Aumentar " + l.nome);
    menos.onclick = function(){ mudarQtd(l.id, -1); }; mais_.onclick = function(){ mudarQtd(l.id, 1); };
    q.appendChild(menos); q.appendChild(el("span","",String(l.qtd))); q.appendChild(mais_); e.appendChild(q);
    var rem = el("button","ci-rem","Remover"); rem.type = "button"; rem.onclick = function(){ mudarQtd(l.id, -l.qtd); }; e.appendChild(rem);
    li.appendChild(e); li.appendChild(d); cartLista.appendChild(li);
  });
  document.getElementById("cartTotal").textContent = moeda(total());
  document.getElementById("cartZap").href = "https://wa.me/5521995668424?text=" + encodeURIComponent(carrinho.length ? resumo() : "Oi! Quero fazer um pedido no Art Chopp.");
  document.getElementById("cartFinalizar").disabled = !carrinho.length;
}
function abrirCarrinho(){
  ultimoFoco = document.activeElement; cartMsg.textContent = "";
  cartFundo.hidden = false; cartEl.classList.add("aberto"); cartEl.setAttribute("aria-hidden","false");
  document.documentElement.style.overflow = "hidden"; document.getElementById("cartFechar").focus();
}
function fecharCarrinho(){
  cartEl.classList.remove("aberto"); cartEl.setAttribute("aria-hidden","true"); cartFundo.hidden = true;
  document.documentElement.style.overflow = ""; if(ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
}
function copiar(txt){
  if(navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(txt);
  return new Promise(function(ok, erro){
    try{ var ta = document.createElement("textarea"); ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); var r = document.execCommand("copy"); ta.remove(); r ? ok() : erro(); }catch(e){ erro(e); }
  });
}
document.getElementById("btnCarrinho").onclick = abrirCarrinho;
document.getElementById("cartFechar").onclick = fecharCarrinho;
cartFundo.onclick = fecharCarrinho;
document.addEventListener("keydown", function(e){ if(e.key === "Escape" && cartEl.classList.contains("aberto")) fecharCarrinho(); });
document.getElementById("cartLimpar").onclick = function(){ carrinho = []; salvarCarrinho(); renderCarrinho(); cartMsg.textContent = ""; };
document.getElementById("cartFinalizar").onclick = function(){
  if(!carrinho.length) return;
  window.open(IFOOD, "_blank", "noopener,noreferrer");
  copiar(resumo()).then(function(){ cartMsg.textContent = "Resumo copiado. No iFood, adicione os mesmos itens."; }, function(){ cartMsg.textContent = "Não foi possível copiar. Use o botão do WhatsApp para enviar a lista."; });
};
renderCarrinho();

var telaLegal = document.getElementById("telaLegal");
function rotaLegal(){
  var h = location.hash.slice(1), ok = (h === "termos" || h === "privacidade");
  telaLegal.hidden = !ok; document.documentElement.style.overflow = ok ? "hidden" : "";
  document.getElementById("txtTermos").hidden = h !== "termos";
  document.getElementById("txtPrivacidade").hidden = h !== "privacidade";
  document.getElementById("tituloLegal").textContent = h === "privacidade" ? "Política de privacidade" : "Termos de uso";
  if(ok) telaLegal.scrollTop = 0;
}
window.addEventListener("hashchange", rotaLegal); rotaLegal();
document.getElementById("voltarLegal").onclick = function(){ location.hash = "inicio"; };
document.addEventListener("keydown", function(e){ if(e.key === "Escape" && !telaLegal.hidden) location.hash = "inicio"; });

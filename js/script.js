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
 "drinks": "img/drinks.jpg",
 "agua-fresh": "img/agua-fresh.jpg",
 "agua-min": "img/agua-min.jpg",
 "aipim": "img/aipim.jpg",
 "alcatra-milanesa": "img/alcatra-milanesa.jpg",
 "arroz-maluco": "img/arroz-maluco.jpg",
 "bife-alcatra": "img/bife-alcatra.jpg",
 "bife-ancho": "img/bife-ancho.jpg",
 "bol-aipim": "img/bol-aipim.jpg",
 "bol-costela-bovina": "img/bol-costela-bovina.jpg",
 "bol-costela-suina": "img/bol-costela-suina.jpg",
 "bolinho-feijoada": "img/bolinho-feijoada.jpg",
 "caldo-feijao": "img/caldo-feijao.jpg",
 "caldo-verde": "img/caldo-verde.jpg",
 "contra-file": "img/contra-file.jpg",
 "costela-bovina-if": "img/costela-bovina-if.jpg",
 "costela-suina-if": "img/costela-suina-if.jpg",
 "farofa-cuscuz": "img/farofa-cuscuz.jpg",
 "frango-grelhado": "img/frango-grelhado.jpg",
 "frango-milanesa": "img/frango-milanesa.jpg",
 "frango-passarinho": "img/frango-passarinho.jpg",
 "pastel-camarao": "img/pastel-camarao.jpg",
 "pastel-carne-seca": "img/pastel-carne-seca.jpg",
 "pastel-chocolate": "img/pastel-chocolate.jpg",
 "pastel-costela-suina": "img/pastel-costela-suina.jpg",
 "pastel-queijo": "img/pastel-queijo.jpg"
};
document.querySelectorAll("[data-foto]").forEach(function(i){ i.src = FOTOS[i.getAttribute("data-foto")]; });
var DSL = `
# Ofertas
## Pratos mais pedidos
Pastel de Queijo ¦ Massa Caseira e Recheio Cremoso|O pastel que é puro sabor e crocância: massa caseira fininha e douradinha, recheada com queijo muçarela derretido e cremoso…|8,90~9,90|pastel-queijo
Bife Ancho + 3 Acompanhamentos ¦ Arroz + Feijão + 1 Acompanhamento a Escolha|O bife que é puro sabor e suculência: Bife Ancho grelhado no ponto, macio e cheio de sabor, acompanhado de arroz soltinho,…|57,90~62,90|bife-ancho
## Ofertas sem miséria
Contra Filé + 3 Acompanhamentos ¦ Arroz + Feijão + 1 Acompanhamento a Escolha|O contra filé que é puro sabor e suculência: grelhado no ponto, macio e cheio de sabor, acompanhado de arroz soltinho, feijão…|47,90~52,90|contra-file
Costela Suína Defumada na Lenha de Macieira ¦ Para 2 Pessoas + Refri 1,5l|A costela que é puro sabor e suculência: defumada por 8 horas na lenha de macieira, com temperos característicos da casa.…|ap:186,99~194,90|costela-suina-if
## Indicações do chefe
Pastel de Costela Suína ¦ Suculência e Defumado|O pastel que é puro sabor e suculência: massa caseira crocante, recheada com costela suína defumada, desfiada e envolvida em…|8,90~9,90|pastel-costela-suina
Bolinho de Feijoada ¦ Recheio Suculento e Crocante|O bolinho que é puro sabor e tradição: massa de feijoada envolta em casquinha crocante, recheado com bacon suculento,…|29,90~33,90|bolinho-feijoada
Peito de Frango à Milanesa + Arroz + Feijão + 1 Acompanhamento ¦ Executivo|O frango que é puro sabor e crocância: peito de frango empanado na hora, douradinho por fora e suculento por dentro,…|46,90~49,90|frango-milanesa
# Almoço|parmegiana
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
# Executivos
## Executivos sem miserinha
Peito de Frango + Arroz + Feijão + 1 Acompanhamento a Escolha ¦ Executivo|O frango que é puro sabor e suculência: filé de frango grelhado no ponto, macio e cheio de sabor, acompanhado de arroz…|43,90|frango-grelhado
Peito de Frango à Milanesa + Arroz + Feijão + 1 Acompanhamento ¦ Executivo|O frango que é puro sabor e crocância: peito de frango empanado na hora, douradinho por fora e suculento por dentro,…|46,90|frango-milanesa
Alcatra à Milanesa + Arroz + Feijão + 1 Acompanhamento|A alcatra que é puro sabor e crocância: bife de alcatra empanado na hora, douradinho por fora e suculento por dentro,…|49,90|alcatra-milanesa
Bife de Alcatra + Arroz + Feijão + 1 Acompanhamento|O bife que é puro sabor e suculência: alcatra grelhada no ponto, macia e cheia de sabor, acompanhada de arroz soltinho, feijão…|49,90|bife-alcatra
Contra Filé + 3 Acompanhamentos ¦ Arroz + Feijão + 1 Acompanhamento a Escolha|O contra filé que é puro sabor e suculência: grelhado no ponto, macio e cheio de sabor, acompanhado de arroz soltinho, feijão…|52,90|contra-file
Bife Ancho + 3 Acompanhamentos ¦ Arroz + Feijão + 1 Acompanhamento a Escolha|O bife que é puro sabor e suculência: Bife Ancho grelhado no ponto, macio e cheio de sabor, acompanhado de arroz soltinho,…|57,90|bife-ancho
# Petiscos
## Petiscos ¦ Comida di buteco
O Porquinho deu o Cuscuz ¦ Farofa de Cuscuz Nordestino|10 horas de defumação. Uma farofa que é puro Nordeste. Aqui o porco não brinca em serviço: copa lombo defumada por mais de 10 horas na lenha de macieira, com aquele defumado…|53,90
Toscana Gratinada com Recheio de Pão de Alho|Linguiça toscana suculenta, recheada com pão de alho cremoso e coberta com queijo gratinado até dourar. Cada corte entrega aquele mix perfeito: a carne temperada da toscana, o aroma…|53,90
Peitinho de Boi Defumado com Chips de Aipim|Peito bovino defumado lentamente por mais de 10 horas na lenha de macieira: o tempo exato pra carne absorver aquele defumado adocicado e chegar à mesa macia, suculenta e desfiando no…|61,99
Batata Frita Cheddar e Bacon ¦ Aprox. 700g|Batatas selecionadas, fritas até ficarem crocantes e sequinhas, cobertas com cheddar cremoso derretido e bacon crocante em pedaços generosos. Aproximadamente 700g de puro excesso.|66,99
Batata Frita com Queijo e Bacon ¦ Aprox. 700g|Batatas selecionadas, fritas até ficarem crocantes e sequinhas, cobertas com queijo derretido e bacon crocante em pedaços generosos. Aproximadamente 700g de puro excesso.|66,99
Aipim Frito ou Cozido|Aipim selecionado, macio por dentro, servido como você preferir: frito até ficar dourado e crocante, ou cozido no ponto certo,…|68,90|aipim
Calabresa Acebolada com Torrada ¦ Aprox. 550g|Calabresa fatiada e grelhada até dourar, coberta com cebola caramelizada no ponto e aquele azeite aromático que dá água na boca. Acompanha torradas crocantes pra montar do seu jeito.…|74,99
Torresmo Mineiro ¦ Aprox. 700g|Torresmo mineiro preparado no capricho, frito até atingir aquela crocância que estala na mordida e o interior macio e suculento. Aproximadamente 700g de puro sabor raiz.|92,99
Filezinho Aperitivo|Tiras de alcatra macias, salteadas e puxadas naquele molho shoyu encorpado da casa, com cebola dourada no ponto certo. Acompanha torradas crocantes pra você montar a mordida…|105,90
Banana Verde e Rocambole|Aqui a gente levou o sabor do bar a sério: banana verde frita até atingir aquele crocante inconfundível, ao lado do nosso rocambole salgado: uma combinação ousada, inesperada e que…|120,99
Gurjão de Frango ¦ Aprox. 800g|Frango em pedaços generosos, empanado e frito até atingir aquela crocância dourada que estala na mordida, com o interior macio e suculento. Aproximadamente 800g de puro sabor, perfeito…|122,90
Frango a Passarinho ¦ 1,5 Kg|Sobrecoxa fatiada em cortes de frango a passarinho, temperada do jeito caseiro e frita até ficar dourada e crocante por fora,…|123,50|frango-passarinho
Carne Seca Desfiada com Torradas ¦ Aprox. 500g|Carne seca selecionada, desfiada cuidadosamente e temperada do jeito que a cozinha da casa sabe fazer: intensa, marcante e no ponto certo de sal. Acompanha torradas crocantes.|128,99
## Caldos
Caldo de Ervilha ¦ 400ml|Caldo de ervilha cremoso, temperado no ponto e servido bem quentinho: daqueles que abraçam por dentro e preparam o paladar pra próxima rodada. 400ml de puro aconchego e sabor.|40,90
Caldo de Feijão Amigo Raiz ¦ 400ml|Caldo de feijão encorpado, temperado do jeito caseiro e servido bem quentinho: daqueles que aquecem por dentro.|50,90|caldo-feijao
Caldo Verde ¦ 400ml|Caldo verde cremoso, com couve fininha e aquele tempero caseiro que abraça. Servido bem quentinho, 400ml.|50,90|caldo-verde
# Bolinhos e pastéis
## Bolinhos sem miserinha
Bolinho de Aipim com Carne Seca|Massa de aipim macia e dourada na medida certa, recheada com carne seca cuidadosamente triturada e queijo muçarela…|29,90|bol-aipim
Bolinho de Costela Bovina Defumada|Massa dourada e crocante envolvendo um recheio que é puro luxo: costela bovina defumada por 6 horas na lenha de macieira,…|29,90|bol-costela-bovina
Bolinho de Costela Suína Defumada|Massa dourada e crocante envolvendo um recheio que é puro vício: costela suína defumada por 6 horas na lenha de macieira,…|29,90|bol-costela-suina
Bolinho de Feijoada ¦ Recheio Suculento e Crocante|O bolinho que é puro sabor e tradição: massa de feijoada envolta em casquinha crocante, recheado com bacon suculento,…|29,90|bolinho-feijoada
## Pastéis
Pastel de Camarão|Pastel dourado e sequinho, recheado com camarão selecionado envolvido naquele recheio de receita caseira da casa.|8,90|pastel-camarao
Pastel de Carne Seca|Pastel dourado e sequinho, recheado com carne seca triturada no ponto certo de tempero e aquele Catupiry cremoso derretendo…|8,90|pastel-carne-seca
Pastel de Chocolate|Massa dourada e sequinha, recheada com chocolate ao leite ou branco que derrete a cada mordida. Aquele contraste perfeito…|8,90|pastel-chocolate
Pastel de Costela Bovina Defumada|Massa dourada e crocante envolvendo um recheio que é puro luxo: costela bovina defumada na lenha de macieira, desfiada e suculenta, com aquele defumado adocicado que só a macieira…|8,90
Pastel de Costela Suína ¦ Suculência e Defumado|O pastel que é puro sabor e suculência: massa caseira crocante, recheada com costela suína defumada, desfiada e envolvida em…|8,90|pastel-costela-suina
Pastel de Queijo ¦ Massa Caseira e Recheio Cremoso|O pastel que é puro sabor e crocância: massa caseira fininha e douradinha, recheada com queijo muçarela derretido e cremoso…|8,90|pastel-queijo
Pastel de Cupim Defumado|O cupim que derrete na boca, agora dentro de um pastel. Massa dourada e crocante recheada com cupim defumado na lenha de macieira, desfiado e suculento, envolvido por muçarela…|18,90
# Hambúrgueres|burger
## Hambúrguer na brasa
Art Cheeseburguer|Pão, hambúrguer de 120g na brasa, cheddar, ketchup e alface.|30,90
Art Burguer|Pão, hambúrguer de 180g na brasa, cebola caramelizada, bacon em cubos e cheddar.|40,90
Art Salada|Pão, hambúrguer de 180g, cheddar, alface, tomate, cebola roxa e gergelim.|40,90
Art Bacon|Pão, hambúrguer de 180g na brasa, 4 tiras de bacon e 2 fatias de cheddar.|40,90
Art Queijos|Pão, hambúrguer de 180g, gorgonzola, muçarela, manjericão, tomate cereja e gergelim.|44,90
Sem Miserinha Burguer|Pão, 2 hambúrgueres de 180g na brasa, cebola caramelizada, bacon em cubos e cheddar.|59,90
# Churrasco e tábuas|filezinho
## Churrasco da casa
Linguiça Mineira ¦ Aproximadamente 600g|Aquele sabor de Minas que a gente reconhece na primeira mordida. Linguiça mineira de verdade, temperada no capricho, grelhada até ficar dourada por fora e suculenta por dentro.…|115,99
Fraldinha ¦ Aproximadamente 600g|A carne que é puro sabor e suculência: fraldinha grelhada no ponto, macia, suculenta e com aquele sabor marcante que só um bom corte tem! Aproximadamente 600g de pura satisfação.…|181,99
Contra-Filé ¦ Aprox. 600g|Contra-filé selecionado, grelhado no ponto certo pra manter a suculência por dentro e aquele dourado por fora. Aproximadamente 600g de carne macia, saborosa e do jeito que você gosta,…|181,99
Bife de Ancho ¦ Aprox. 600g|Ancho selecionado, grelhado no ponto certo pra selar a suculência por dentro e entregar aquela casquinha dourada por fora. Aproximadamente 600g de carne macia, com sabor profundo e…|188,90
Picanha Bovina ¦ Aproximadamente 600g|Picanha bovina selecionada, com a capa de gordura no ponto certo pra garantir suculência e…|consulte
## Tábuas sem miserinha
Filezinho Art Chopp|1,4kg de muito sabor. Tiras de filé de alcatra no molho shoyu acebolado, cobertas com muçarela e cheddar, acompanhadas de batata frita.|138,90
Combinado de carne seca|1,3kg de muito sabor. Generosas fatias de carne seca com cebola e aipim cozido na manteiga de garrafa, cobertos com queijo muçarela gratinado.|145,90
Tábua mineira|2kg de pura gostosura. Majestosa carne seca desfiada e acebolada, acompanhada de linguicinha mineira artesanal, aipim frito e torresmo mineiro frito.|218,90
Tábua Art Chopp|2kg de pura gostosura. Calabresa acebolada, bolinho de queijo (feito com massa do petisco tipo rei), filé de alcatra aperitivo acebolado e batata frita.|208,90
# Costelas defumadas
## Refeições p/ 2 ¦ Na brasa
Costela Suína Defumada na Lenha de Macieira ¦ Serve 2 Pessoas|8 horas de defumação lenta na lenha de macieira: madeira nobre que dá aquele toque adocicado e defumado inconfundível.…|176,90|costela-suina-if
Costela Bovina Defumada na Lenha de Macieira ¦ P/ 2 Pessoas|Carne maturada, defumada lentamente na lenha de macieira: madeira nobre que empresta aquele aroma adocicado e…|199,90|costela-bovina-if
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
## Porções extras
Arroz Maluco|Arroz soltinho, temperado no ponto e misturado com ingredientes que dão vida ao prato.|19,90|arroz-maluco
Farofa de Cuscuz|Cuscuz nordestino preparado do jeito tradicional, soltinho no ponto e com aquele tempero caseiro que dá água na boca.…|19,90|farofa-cuscuz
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
Água Aqua Min s/ Gás 500ml||5,50|agua-min
Água Mineral Aqua Fresh com Gás 510ml|Unidade 510ml|5,50|agua-fresh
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
Buenos Aires Cabernet Sauvignon|Argentina|85,90
`;
var tabs = [];
DSL.split("\n").forEach(function(l){
  l = l.trim(); if(!l) return;
  var t = tabs[tabs.length-1], g = t && t.grupos[t.grupos.length-1];
  if(l.slice(0,2) === "##"){ var q = l.slice(2).split("|"); t.grupos.push({t:q[0].trim().replace(/¦/g,"|"), nota:(q[1]||"").trim(), itens:[]}); }
  else if(l[0] === "#"){ var p = l.slice(1).split("|"); tabs.push({nome:p[0].trim(), foto:(p[1]||"").trim(), grupos:[]}); }
  else { var r = l.split("|"); g.itens.push({n:r[0].trim().replace(/¦/g,"|"), d:(r[1]||"").trim(), p:(r[2]||"").trim(), f:(r[3]||"").trim()}); }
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
  var v = p.split(";").map(function(x){ return precoNum(x.split("=").pop()); });
  return Math.min.apply(null, v).toFixed(2).replace(".",",");
}
var uid = 0, ITENS = [];
function parsePreco(t){ var ap = t.indexOf("ap:") === 0; if(ap) t = t.slice(3); var q = t.split("~"); return {valor:q[0], antigo:q[1] || "", ap:ap}; }
function precoNum(t){ return parseFloat(parsePreco(t).valor.replace(",", ".")); }
function precoEl(t){
  var sp = el("span","preco");
  if(t === "consulte"){ sp.className = "preco consulte"; sp.textContent = "Consulte o preço no iFood"; return sp; }
  var q = parsePreco(t); sp.appendChild(document.createTextNode((q.ap ? "A partir de " : "") + "R$ " + q.valor));
  if(q.antigo){ var o = el("s","antigo","R$ " + q.antigo); sp.appendChild(document.createTextNode(" ")); sp.appendChild(o); }
  return sp;
}
function rotuloPreco(p){
  if(p === "consulte") return "consulte no iFood";
  if(p.indexOf(";") > -1) return "a partir de R$ " + minPreco(p);
  var q = parsePreco(p); return (q.ap ? "a partir de " : "") + "R$ " + q.valor;
}
function cartao(it, t, g, i){
  var c = el("a","cartao cit"), id = "it-" + (uid++), capa = null, svg = ilus(t, g);
  c.id = id; c.dataset.q = norm(it.n + " " + it.d); c.dataset.cat = t.nome;
  c.dataset.precos = it.p.split(";").map(function(x){ return precoNum(x.split("=").pop()); }).join(",");
  c.href = IFOOD; c.target = "_blank"; c.rel = "noopener noreferrer"; c.title = "Ver no iFood";
  if(it.f && FOTOS[it.f]){ capa = el("div","capa"); var im = el("img"); im.src = FOTOS[it.f]; im.alt = it.n; im.loading = "lazy"; capa.appendChild(im); }
  else if(svg){ capa = el("div","capa ilus"); capa.innerHTML = svg; }
  if(capa) c.appendChild(capa);
  var b = el("div","corpo"), r = el("div","rodape"), partes = it.p.split(";");
  b.appendChild(el("b","",it.n)); if(it.d) b.appendChild(el("p","desc",it.d));
  if(partes.length === 1){ r.appendChild(precoEl(it.p)); }
  else {
    var pr = el("div","precos");
    partes.forEach(function(x){ var kv = x.split("="), sp = el("span"); sp.appendChild(document.createTextNode(kv[0] + ": ")); sp.appendChild(el("b","","R$ " + parsePreco(kv[1]).valor)); pr.appendChild(sp); });
    b.appendChild(pr);
  }
  if(r.childNodes.length) b.appendChild(r);
  c.appendChild(b);
  ITENS.push({n:it.n, d:it.d, p:it.p, t:t.nome, g:g.t, id:id});
  return c;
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
    b.appendChild(el("span","p", rotuloPreco(x.p)));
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

var POP = [["pastel-queijo","Pastel de Queijo","8,90~9,90"],["bife-ancho","Bife Ancho + 3 Acompanhamentos","57,90~62,90"],["contra-file","Contra Filé + 3 Acompanhamentos","47,90~52,90"],["costela-suina-if","Costela Suína Defumada | Para 2 Pessoas + Refri 1,5l","ap:186,99~194,90"],["bolinho-feijoada","Bolinho de Feijoada","29,90~33,90"],["frango-milanesa","Peito de Frango à Milanesa | Executivo","46,90~49,90"],["pastel-costela-suina","Pastel de Costela Suína","8,90~9,90"],["costela-bovina-if","Costela Bovina Defumada | P/ 2 Pessoas","199,90"],["caldo-feijao","Caldo de Feijão Amigo Raiz","50,90"],["bol-costela-bovina","Bolinho de Costela Bovina","29,90"]];
var trilho = document.getElementById("trilho");
POP.forEach(function(p){
  var c = el("a","cartao"), im = el("img"), b = el("div","corpo"), r = el("div","rodape");
  c.href = IFOOD; c.target = "_blank"; c.rel = "noopener noreferrer"; c.title = "Ver no iFood";
  im.src = FOTOS[p[0]]; im.alt = p[1]; c.appendChild(im);
  b.appendChild(el("b","",p[1])); r.appendChild(precoEl(p[2])); b.appendChild(r); c.appendChild(b); trilho.appendChild(c);
});
(function(){
  var n = trilho.children.length;
  [].slice.call(trilho.children).forEach(function(c){ var k = c.cloneNode(true); k.setAttribute("aria-hidden","true"); k.tabIndex = -1; trilho.appendChild(k); });
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var pausa = false, pos = 0, ult = 0;
  function periodo(){ return trilho.children[n].offsetLeft - trilho.children[0].offsetLeft; }
  function passo(t){
    if(!ult) ult = t; var dt = Math.min(t - ult, 60); ult = t;
    if(!pausa){ pos += dt * 0.045; var per = periodo(); if(per > 0 && pos >= per) pos -= per; trilho.scrollLeft = pos; }
    requestAnimationFrame(passo);
  }
  ["mouseenter","touchstart","focusin","wheel"].forEach(function(ev){ trilho.addEventListener(ev, function(){ pausa = true; }, {passive:true}); });
  ["mouseleave","focusout"].forEach(function(ev){ trilho.addEventListener(ev, function(){ pos = trilho.scrollLeft; pausa = false; }); });
  trilho.addEventListener("touchend", function(){ setTimeout(function(){ pos = trilho.scrollLeft; pausa = false; }, 1500); }, {passive:true});
  requestAnimationFrame(passo);
})();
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


document.querySelectorAll(".faiscas").forEach(function(box){
  var N = 20;
  for(var i = 0; i < N; i++){
    var a = (i / N) * Math.PI * 2 + (i % 3) * 0.12, jit = 1 + ((i * 37) % 10) / 40, e = document.createElement("i");
    e.className = i % 3 === 0 ? "ponto" : "tri";
    e.style.setProperty("--x", (50 + Math.cos(a) * 58 * jit) + "%"); e.style.setProperty("--y", (50 + Math.sin(a) * 66 * jit) + "%");
    e.style.setProperty("--s", (8 + (i * 5) % 9) + "px"); e.style.setProperty("--d", ((i * 0.23) % 1.8).toFixed(2) + "s"); e.style.setProperty("--r", ((i * 47) % 120 - 60) + "deg");
    box.appendChild(e);
  }
});
document.querySelectorAll('a[href="#quem-somos"],a[href="#contato"]').forEach(function(a){
  a.addEventListener("click", function(e){
    var alvo = document.querySelector(a.getAttribute("href")); if(!alvo) return;
    e.preventDefault();
    alvo.scrollIntoView({behavior:"smooth", block: alvo.offsetHeight < window.innerHeight * 0.9 ? "center" : "start"});
  });
});

var telaLegal = document.getElementById("telaLegal");
function rotaLegal(){
  var h = location.hash.slice(1), ok = (h === "termos" || h === "privacidade" || h === "trabalhe");
  telaLegal.hidden = !ok; document.documentElement.style.overflow = ok ? "hidden" : "";
  document.getElementById("txtTermos").hidden = h !== "termos";
  document.getElementById("txtPrivacidade").hidden = h !== "privacidade";
  document.getElementById("txtTrabalhe").hidden = h !== "trabalhe";
  document.getElementById("tituloLegal").textContent = h === "privacidade" ? "Política de privacidade" : h === "trabalhe" ? "Trabalhe conosco" : "Termos de uso";
  if(ok) telaLegal.scrollTop = 0;
}
window.addEventListener("hashchange", rotaLegal); rotaLegal();
document.getElementById("voltarLegal").onclick = function(){ location.hash = "inicio"; };
document.addEventListener("keydown", function(e){ if(e.key === "Escape" && !telaLegal.hidden) location.hash = "inicio"; });

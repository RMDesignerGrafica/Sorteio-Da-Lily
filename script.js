// Lista de opções do sorteio
var opcoes = [
  "pagar uma casquinha 🍦",
  "pagar um amendoim 🥜",
  "pagar um Monster ⚡",
  "fazer carinho nas costas 🥰",
  "dar um beijo na bochecha 😘"
];

var resultado = document.getElementById("resultado");
var botaoSortear = document.getElementById("botaoSortear");
var novaOpcao = document.getElementById("novaOpcao");
var botaoAdicionar = document.getElementById("botaoAdicionar");
var lista = document.getElementById("lista");

// Mostra as opções na tela
function mostrarLista() {
  lista.innerHTML = "";

  for (var i = 0; i < opcoes.length; i++) {
    var item = document.createElement("li");
    item.innerHTML = opcoes[i] + ' <button onclick="removerOpcao(' + i + ')">x</button>';
    lista.appendChild(item);
  }
}

// Faz o sorteio com animação
function sortear() {
  if (opcoes.length == 0) {
    resultado.innerHTML = "Adicione alguma opção primeiro! 💭";
    return;
  }

  // trava o botão enquanto sorteia
  botaoSortear.disabled = true;
  resultado.className = "resultado sorteando";

  // troca o texto rapidinho, como uma roleta
  var troca = setInterval(function () {
    var aleatorio = Math.floor(Math.random() * opcoes.length);
    resultado.innerHTML = "🎲 " + opcoes[aleatorio];
  }, 100);

  // depois de 3 segundos, para e mostra o resultado
  setTimeout(function () {
    clearInterval(troca);

    var numero = Math.floor(Math.random() * opcoes.length);
    resultado.innerHTML = "🎉 Você foi sorteado a " + opcoes[numero] + " 🎉";
    resultado.className = "resultado ganhou";

    chuvaDeCoracoes();
    botaoSortear.disabled = false;
  }, 3000);
}

// Faz uns corações caírem na tela
function chuvaDeCoracoes() {
  var emojis = ["💖", "💙", "🎀", "✨", "💕"];

  for (var i = 0; i < 25; i++) {
    var coracao = document.createElement("div");
    coracao.className = "coracao";
    coracao.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
    coracao.style.left = Math.random() * 100 + "%";
    coracao.style.animationDelay = Math.random() * 1 + "s";
    document.body.appendChild(coracao);

    // some depois de um tempo
    setTimeout(function (c) {
      c.remove();
    }, 3500, coracao);
  }
}

// Adiciona uma opção nova
function adicionarOpcao() {
  var texto = novaOpcao.value;

  if (texto == "") {
    return;
  }

  opcoes.push(texto);
  novaOpcao.value = "";
  mostrarLista();
}

// Remove uma opção
function removerOpcao(posicao) {
  opcoes.splice(posicao, 1);
  mostrarLista();
}

botaoSortear.onclick = sortear;
botaoAdicionar.onclick = adicionarOpcao;

mostrarLista();

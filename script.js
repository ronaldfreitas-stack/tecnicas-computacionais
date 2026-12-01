const perguntas = [
  "Qual é a capital do Brasil?",
  "Qual é o maior planeta do Sistema Solar?",
  "Quantos lados tem um hexágono?",
  "Qual animal é conhecido como rei da selva?"
];

const numeroAleatorio = Math.floor(
  Math.random() * perguntas.length
);

console.log(perguntas[numeroAleatorio]);
export const perguntas = [
  "Qual é a capital do Brasil?",
  "Qual é o maior planeta do Sistema Solar?",
  "Quantos lados tem um hexágono?"
];
export function sortearPergunta(perguntas) {
  const indice = Math.floor(
    Math.random() * perguntas.length
  );

  return perguntas[indice];
}
import { perguntas } from "./perguntas.js";
import { sortearPergunta } from "./sorteio.js";

const pergunta = sortearPergunta(perguntas);

console.log(pergunta);
import { perguntas } from "./perguntas.js";
import { sortearPergunta } from "./sorteio.js";

const pergunta = sortearPergunta(perguntas);

console.log(pergunta);
export const perguntas = [
  {
    pergunta: "Qual é a capital do Brasil?",
    resposta: "Brasília"
  },
  {
    pergunta: "Qual é o maior planeta?",
    resposta: "Júpiter"
  }
];
export function sortearPergunta(lista) {
  const indice = Math.floor(
    Math.random() * lista.length
  );

  return lista[indice];
}
import { perguntas } from "./perguntas.js";
import { sortearPergunta } from "./sorteio.js";

const pergunta = sortearPergunta(perguntas);

console.log(pergunta.pergunta);
function jogarNovamente() {
  pontuacao = 0;
  perguntaAtual = 0;

  mostrarPergunta();
}

const botao = document.querySelector("#jogarNovamente");

botao.addEventListener("click", jogarNovamente);
export const perguntas = [
  {
    pergunta: "Qual caminho você deseja seguir?",
    opcoes: [
      {
        texto: "Explorar a floresta",
        proxima: "floresta"
      },
      {
        texto: "Entrar na caverna",
        proxima: "caverna"
      }
    ]
  },
  {
    chave: "floresta",
    pergunta: "Você encontrou um tesouro escondido!",
    opcoes: [
      {
        texto: "Pegar o tesouro",
        proxima: "final1"
      }
    ]
  },
  {
    chave: "caverna",
    pergunta: "Você encontrou um desafio misterioso!",
    opcoes: [
      {
        texto: "Enfrentar o desafio",
        proxima: "final2"
      }
    ]
  }
];
function entrarNoJogo() {
  document.querySelector(".tela-inicial").style.display = "none";

  document.querySelector(".quiz").style.display = "block";
}

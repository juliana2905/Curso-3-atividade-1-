const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Você é jurado(a) em um caso de homicídio. O réu, Marcos Almeida, é acusado de matar um conhecido após uma discussão violenta. A promotoria inicia o julgamento apresentando o caso. Qual sua reação inicial diante da acusação?",
        alternativas: [
            "Quero ouvir todas as evidências antes de tirar conclusões.",
            "A acusação parece grave. É provável que ele seja culpado."
        ]
    },
    {
        enunciado: "Uma testemunha anônima diz ter visto Marcos arrastando algo enrolado em um cobertor até um terreno baldio, durante a madrugada. O que você pensa?",
        alternativas: [
            "Pode ser uma coincidência, é preciso investigar mais.",
            "Isso parece muito suspeito, algo está errado."
        ]
    },
    {
        enunciado: "A testemunha é chamada ao tribunal. Ela declara ter visto claramente o momento em que Marcos usou uma pá para cavar e enterrar algo grande. A polícia investiga e encontra um corpo no local. Como isso impacta sua visão do caso?",
        alternativas: [
            "A evidência é forte, mas ainda quero ouvir a defesa.",
            "Com o corpo encontrado, a culpa parece quase certa."
        ]
    },
    {
        enunciado: "A defesa argumenta que Marcos foi coagido a enterrar o corpo por terceiros perigosos, e que sua vida estava em risco. Nenhuma outra testemunha confirma isso. O que você acha?",
        alternativas: [
            "Pode ser verdade, mas sem provas, é difícil acreditar.",
            "Parece uma tentativa desesperada de fugir da culpa."
        ]
    },
    {
        enunciado: "A promotoria apresenta o laudo pericial: o corpo tinha marcas de luta e um objeto com impressões digitais de Marcos foi encontrado na cena do crime. Chegou a hora do veredito. O que você decide?",
        alternativas: [
            "Culpado – todas as provas apontam para ele.",
            "Inocente – ainda restam dúvidas importantes."
        ]
    },
];

let atual = 0;
let perguntaAtual;

function mostraPergunta() {
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    mostraAlternativas();
}

function mostraAlternativas() {
    caixaAlternativas.innerHTML = ""; // Limpa alternativas anteriores

    for (const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa;
        botaoAlternativas.addEventListener("click", proximaPergunta);
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function proximaPergunta() {
    atual++;
    if (atual < perguntas.length) {
        mostraPergunta();
    } else {
        mostraResultado();
    }
}

function mostraResultado() {
    caixaPerguntas.style.display = "none";
    caixaAlternativas.style.display = "none";
    caixaResultado.style.display = "block";
    textoResultado.textContent = "Você chegou ao fim do julgamento. Independente do veredito, o caso mostra como decisões difíceis exigem atenção às evidências e à responsabilidade moral.";
}

mostraPergunta();

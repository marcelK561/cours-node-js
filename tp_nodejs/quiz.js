const quiz = [
    { question: "Quelle est la capitale du Cameroun ?", reponse: "yaounde" },
    { question: "Combien font 2 + 2 ?", reponse: "4" },
    { question: "Quel langage s'exécute dans un navigateur ?", reponse: "javascript" }
];

let index = 0;
let score = 0;

function getQuestion() {
    return index < quiz.length ? quiz[index].question : null;
}

function checkAnswer(saisie) {
    if (index >= quiz.length) return null;

    const bonneReponse = quiz[index].reponse.toLowerCase();
    const correct = saisie.trim().toLowerCase() === bonneReponse;
    if (correct) score++;
    index++;
    return correct;
}

function getScore() {
    return { score, total: quiz.length };
}

function isFinished() {
    return index >= quiz.length;
}

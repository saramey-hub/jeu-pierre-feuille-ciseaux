let userScore = 0;
let computerScore = 0;

const userScore_span = document.getElementById("user-score");
const computerScore_span = document.getElementById("computer-score");
const message_p = document.getElementById("message");
const choices = document.querySelectorAll(".choice");
const resetBtn = document.getElementById("reset");

const choicesArray = ["rock", "paper", "scissors"];

function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * 3);
    return choicesArray[randomIndex];
}

function highlightResult(userChoiceEl, result) {
    userChoiceEl.classList.add(result);
    setTimeout(() => userChoiceEl.classList.remove(result), 600);
}

function changeBackground(result) {
    if (result === 'win') {
        document.body.style.background = "linear-gradient(135deg, #a8ff78, #78ffd6)";
    } else if (result === 'lose') {
        document.body.style.background = "linear-gradient(135deg, #ff6a6a, #ff8e8e)";
    } else {
        document.body.style.background = "linear-gradient(135deg, #ffe680, #fff5b7)";
    }
}

function win(userChoiceEl, userChoice, computerChoice) {
    userScore++;
    userScore_span.textContent = userScore;
    message_p.textContent = `${userChoice} bat ${computerChoice}. Vous gagnez ! 🎉`;
    highlightResult(userChoiceEl, "win");
    changeBackground("win");
}

function lose(userChoiceEl, userChoice, computerChoice) {
    computerScore++;
    computerScore_span.textContent = computerScore;
    message_p.textContent = `${computerChoice} bat ${userChoice}. Vous perdez ! 😢`;
    highlightResult(userChoiceEl, "lose");
    changeBackground("lose");
}

function draw(userChoiceEl, userChoice) {
    message_p.textContent = `Égalité avec ${userChoice} ! 🤝`;
    highlightResult(userChoiceEl, "draw");
    changeBackground("draw");
}

function game(userChoiceEl) {
    const userChoice = userChoiceEl.id;
    const computerChoice = getComputerChoice();
    if (userChoice === computerChoice) {
        draw(userChoiceEl, userChoice);
    } else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {
        win(userChoiceEl, userChoice, computerChoice);
    } else {
        lose(userChoiceEl, userChoice, computerChoice);
    }
}

choices.forEach(button => {
    button.addEventListener("click", () => game(button));
});

resetBtn.addEventListener("click", () => {
    userScore = 0;
    computerScore = 0;
    userScore_span.textContent = userScore;
    computerScore_span.textContent = computerScore;
    message_p.textContent = "Faites votre choix !";
    document.body.style.background = "linear-gradient(135deg, #ff9a9e, #fad0c4)";
});

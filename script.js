let p1Score = 0;
let cpuScore = 0;
const beats = { rock: "scissors", paper: "rock", scissors: "paper" };
const startBtn = document.getElementById('start-btn');
const playArea = document.getElementById('play-area');
const message = document.getElementById('message');
const scoreDisplay = document.getElementById('score');
const choiceButtons = document.querySelectorAll('.choice-btn');

startBtn.addEventListener('click', () => {
    p1Score = 0;
    cpuScore = 0;
    scoreDisplay.textContent = "You: 0 | CPU: 0";
    message.textContent = "First to 3 wins!";
    startBtn.style.display = 'none';
    playArea.style.display = 'block';
});

choiceButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        const playerChoice = event.target.id;
        const options = ["rock", "paper", "scissors"];
        const cpuChoice = options[Math.floor(Math.random() * 3)];
        if (playerChoice === cpuChoice) {
            message.textContent = "TIE - REPLAY ROUND";
            message.style.color = "#ffff00";
        } else if (beats[playerChoice] === cpuChoice) {
            p1Score++;
            message.textContent = "PLAYER 1 WINS ROUND!";
            message.style.color = "#39ff14";
        } else {
            cpuScore++;
            message.textContent = "CPU WINS ROUND!";
            message.style.color = "#ff003c";
        }
        scoreDisplay.textContent = "You: " + p1Score + " | CPU: " + cpuScore;
        if (p1Score === 3 || cpuScore === 3) {
            showScreen(endScreen);

            if (p1Score === 3) {
                finalResult.textContent = "MATCH OVER: You are the Champion! 🥇";
                finalResult.style.color = 'gold';
            } else {
                finalResult.textContent = "MATCH OVER: The CPU wins! 🤖";
                finalResult.style.color = '#7b0000'
            }
        }
    });
});

const startScreen = document.getElementById('start-screen');
const endScreen = document.getElementById('end-screen');
const playAgainBtn = document.getElementById('play-again-btn');
const quitBtn = document.getElementById('quit-btn');
const finalResult = document.getElementById('final-result');

function showScreen(screenToShow) {
    startScreen.style.display = "none";
    playArea.style.display = "none";
    endScreen.style.display = "none";

    screenToShow.style.display = "block";
}

quitBtn.addEventListener('click', () => {
    showScreen(startScreen);
});

playAgainBtn.addEventListener('click', () => {
    p1Score = 0;
    cpuScore = 0;
    scoreDisplay.textContent = "You: 0 | CPU: 0";
    message.textContent = "First to 3 wins!";
    showScreen(playArea);
});
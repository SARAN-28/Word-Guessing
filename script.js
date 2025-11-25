const questions = [
    { hint: "King of Forest", word: "lion" },
    { hint: "Largest animal", word: "elephant" },
    { hint: "Ship of desert", word: "camel" },
    { hint: "National bird of India", word: "peacock" },
    { hint: "A black and white bear", word: "panda" }
];

const hintBox = document.querySelector(".hint-box");
const wordBox = document.querySelector(".word-box");
const attemptBox = document.querySelector(".attempt");
const input = document.querySelector(".letter-input");
const guessBtn = document.querySelector(".guess-btn");
const resetBtn = document.querySelector(".reset-btn");
const exitBtn = document.querySelector(".exit-btn");
const guessLetter = document.querySelector("#guessLetter");

let attempts = 5;
let word = "";
let letters = [];

function loadQuestion() {
    attempts = 5;
    attemptBox.textContent = "Attempts Left: " + attempts;

    let index = Math.floor(Math.random() * questions.length);
    word = questions[index].word;

    hintBox.textContent = "Hint: " + questions[index].hint;
    wordBox.innerHTML = "";

    letters = [];

    for (let i = 0; i < word.length; i++) {
        let show = "_";
        if (i === word.length - 2 || i === word.length - 4 || i === word.length - 7) {
            show = word[i];
        }
        letters.push(show);

        const div = document.createElement("div");
        div.className = "letter";
        div.textContent = show;
        wordBox.appendChild(div);
    }
}
function checkLetter() {

    let letter = input.value.toLowerCase();
    input.value = "";

    if (!letter.match(/^[a-z]$/)) 
        return;
    
    let found = false;
    for (let i = 0; i < word.length; i++) {
        if (word[i] === letter) {
            letters[i] = letter;
            wordBox.children[i].textContent = letter; 
            found = true;
        }
    }
    if (!found) {
        attempts--;
        attemptBox.textContent = "Attempts Left: " + attempts;
    }
    if (letters.join("") === word) {
        attemptBox.textContent = "🎉 You Won!";
    }
    if (attempts === 0) {
        attemptBox.textContent = "❌ Game Over! Word was: " + word;
    }
}
guessBtn.addEventListener("click", checkLetter);
resetBtn.addEventListener("click", loadQuestion);
exitBtn.addEventListener("click", () => window.close());
loadQuestion();
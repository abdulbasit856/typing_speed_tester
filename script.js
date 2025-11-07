const testTextElement = document.getElementById("test-text");
const inputArea = document.getElementById("input-area");
const timerElement = document.getElementById("timer");
const resultsElement = document.getElementById("results");
const timeResult = document.getElementById("time");
const wpmResult = document.getElementById("wpm");
const accuracyResult = document.getElementById("accuracy");
const difficultySelect = document.getElementById("difficulty");
document.getElementById("reset-btn").addEventListener("click", resetTest);

const sentences = {
  easy: [
    "The cat sleeps on the bed.",
    "I like to eat apples.",
    "The sun is shining bright.",
  ],
  medium: [
    "Typing is a useful skill to learn.",
    "JavaScript makes websites interactive.",
    "The quick brown fox jumps over the lazy dog.",
  ],
  hard: [
    "Programming requires patience, practice, and problem-solving.",
    "Typing speed tests measure words per minute and accuracy.",
    "Complex algorithms can be optimized for better performance.",
  ],
};

let timer;
let time = 0;
let currentSentence = "";
let isTimerRunning = false;

function startTimer() {
  timer = setInterval(() => {
    time++;
    timerElement.textContent = time;
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
  isTimerRunning = false;
}
// asdfghdsaasdfghgfdsaADFGHJDSAFGHJGDSASFGHhjsdfghjhgfds
function resetTest() {
  clearInterval(timer); // stop timer if running
  timeLeft = 0; // reset your timer value
  inputArea.value = ""; // clear textarea
  inputArea.disabled = false;
  document.getElementById("timer").innerText = timeLeft; // reset timer UI
  document.getElementById("results").innerText = ""; // clear results
  startButton.disabled = false; // if you have a start button
  inputArea.focus();
}

// sdfghgasdfhjsasdfghjjhgfdsaSDFGHJHGFDSASDFGHJHGFDSAdfghjkjhgfd

function loadSentence() {
  const difficulty = difficultySelect.value;
  const sentenceList = sentences[difficulty];
  currentSentence =
    sentenceList[Math.floor(Math.random() * sentenceList.length)];
  testTextElement.innerHTML = "";
  inputArea.value = "";
  resultsElement.classList.add("hidden");
  time = 0;
  timerElement.textContent = time;

  currentSentence.split("").forEach((char) => {
    const span = document.createElement("span");
    span.textContent = char;
    testTextElement.appendChild(span);
  });
}

function showResults() {
  const typedText = inputArea.value;
  const wordsTyped = typedText.trim().split(/\s+/).length;
  const wpm = Math.round((wordsTyped / time) * 60);

  let correctChars = 0;
  const spans = testTextElement.querySelectorAll("span");
  spans.forEach((span, index) => {
    if (typedText[index] === span.textContent) {
      correctChars++;
    }
  });
  const accuracy = Math.round((correctChars / currentSentence.length) * 100);

  timeResult.textContent = `Time: ${time} seconds`;
  wpmResult.textContent = `WPM: ${isNaN(wpm) ? 0 : wpm}`;
  accuracyResult.textContent = `Accuracy: ${accuracy}%`;
  resultsElement.classList.remove("hidden");
}

inputArea.addEventListener("input", () => {
  const spans = testTextElement.querySelectorAll("span");
  const typedText = inputArea.value;

  if (!isTimerRunning && typedText.length > 0) {
    startTimer();
    isTimerRunning = true;
  }

  spans.forEach((span, index) => {
    const char = typedText[index];
    if (char == null) {
      span.classList.remove("correct", "incorrect");
    } else if (char === span.textContent) {
      span.classList.add("correct");
      span.classList.remove("incorrect");
    } else {
      span.classList.add("incorrect");
      span.classList.remove("correct");
    }
  });

  if (typedText.length >= currentSentence.length) {
    stopTimer();
    showResults();
  }
});

difficultySelect.addEventListener("change", loadSentence);

// Load initial sentence
loadSentence();

//Stop when Enter is pressed
inputArea.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    endTest();
  }
});
inputArea.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    console.log("Enter pressed — attempting to end test");

    if (typeof endTest === "function") {
      endTest();
      return;
    }
    if (typeof stopTimer === "function") {
      stopTimer();
      if (typeof showResults === "function") showResults();
      return;
    }
    if (typeof stop === "function") {
      stop();
      return;
    }

    console.warn(
      "No known stop function found. Call your test-ending function here."
    );
  }
});

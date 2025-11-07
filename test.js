// === Typing Speed Test - Step 1: Random Text Generator ===

// Sentences for typing (you can add more!)
const sentences = {
  easy: [
    "The sun sets in the west.",
    "Coding is fun and creative.",
    "I love learning new skills.",
  ],
  medium: [
    "JavaScript powers the interactive elements of the web.",
    "Practice every day to become a better developer.",
    "Consistency is the key to mastering web development.",
  ],
  hard: [
    "Typing speed tests measure your ability to accurately and quickly reproduce text under time pressure.",
    "Asynchronous programming allows multiple operations to occur without blocking the main execution thread.",
  ],
};

// DOM elements
const testTextElement = document.getElementById("test-text");
const difficultySelect = document.getElementById("difficulty");
const lengthSelect = document.getElementById("length");

// Global variable to store current sentence
let currentSentence = "";

// Function to get a random sentence
function getRandomSentence() {
  const difficulty = difficultySelect.value; // easy/medium/hard
  const options = sentences[difficulty];
  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
}

// Function to display sentence in #test-text with <span>
function renderSentence(sentence) {
  testTextElement.innerHTML = ""; // clear old text

  sentence.split("").forEach((char) => {
    const charSpan = document.createElement("span");
    charSpan.innerText = char;
    testTextElement.appendChild(charSpan);
  });

  // Highlight the first character as "current"
  testTextElement.firstChild.classList.add("current");
}

// Function to load a new test text
function loadNewText() {
  currentSentence = getRandomSentence();
  renderSentence(currentSentence);
}

// === Initialize on page load ===
window.addEventListener("DOMContentLoaded", () => {
  loadNewText();
});

// === Step 2: Typing Input Logic ===

// Input area
const inputArea = document.getElementById("input-area");

// Function to handle typing
function handleTyping() {
  const input = inputArea.value.split(""); // user typed chars
  const charSpans = testTextElement.querySelectorAll("span");

  let correctCount = 0;

  charSpans.forEach((charSpan, index) => {
    const typedChar = input[index];

    if (typedChar == null) {
      // Reset styling if not typed yet
      charSpan.classList.remove("correct", "wrong", "current");
      if (index === input.length) {
        charSpan.classList.add("current"); // highlight current
      }
    } else if (typedChar === charSpan.innerText) {
      charSpan.classList.add("correct");
      charSpan.classList.remove("wrong", "current");
      correctCount++;
    } else {
      charSpan.classList.add("wrong");
      charSpan.classList.remove("correct", "current");
    }
  });
}

// Listen for typing
inputArea.addEventListener("input", handleTyping);

// === Step 3: Timer Logic ===
const timerElement = document.getElementById("timer");
let timer = 0;
let timerInterval = null;
let timerRunning = false;

// Start timer when typing starts
function startTimer() {
  if (!timerRunning) {
    timerRunning = true;
    timerInterval = setInterval(() => {
      timer++;
      timerElement.innerText = timer;
    }, 1000);
  }
}

// Stop timer
function stopTimer() {
  clearInterval(timerInterval);
  timerRunning = false;

  const timeTaken = Math.floor((Date.now() - startTime) / 1000);
  const input = inputArea.value.trim();

  // Count words typed (split by spaces)
  const wordsTyped = input.split(/\s+/).length;

  // WPM = words / minutes
  const wpm = Math.round((wordsTyped / timeTaken) * 60);

  // Accuracy = correct characters / total characters
  let correctChars = 0;
  const charSpans = testTextElement.querySelectorAll("span");
  charSpans.forEach((charSpan, index) => {
    if (input[index] === charSpan.innerText) {
      correctChars++;
    }
  });
  const accuracy = Math.round((correctChars / currentSentence.length) * 100);

  // Show results
  document.getElementById("time").innerText = `Time Taken: ${timeTaken}s`;
  document.getElementById("wpm").innerText = `WPM: ${wpm}`;
  document.getElementById("accuracy").innerText = `Accuracy: ${accuracy}%`;

  document.getElementById("results").classList.remove("hidden");
}

// Update handleTyping to include timer + stop condition
function handleTyping() {
  const input = inputArea.value;
  const charSpans = testTextElement.querySelectorAll("span");

  let correctSoFar = true;

  charSpans.forEach((charSpan, index) => {
    const typedChar = input[index];

    if (typedChar == null) {
      charSpan.classList.remove("correct", "wrong", "current");
      if (index === input.length) {
        charSpan.classList.add("current");
      }
      correctSoFar = false;
    } else if (typedChar === charSpan.innerText) {
      charSpan.classList.add("correct");
      charSpan.classList.remove("wrong", "current");
    } else {
      charSpan.classList.add("wrong");
      charSpan.classList.remove("correct", "current");
      correctSoFar = false;
    }
  });

  // Start timer on first keystroke
  if (input.length === 1 && !timerRunning) {
    startTimer();
  }

  // Stop timer once user typed ALL characters (or more)
  if (input.length >= currentSentence.length) {
    stopTimer();
  }
}

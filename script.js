

/* =====================================
   THE WAY TO BE A GENIUS
   Main JavaScript File
   Author: Deedar Shahbaz
   Voice Feature Added
===================================== */

// Normalize Sindhi Unicode text
function normalizeSindhi(text) {
    return (text || "").normalize("NFKC");
}

// =====================================
// ENGLISH VOICE SYSTEM
// =====================================

function speakEnglish(text) {

    if (!("speechSynthesis" in window)) {
        alert("English Voice is not supported by this browser.");
        return;
    }

    if (!text || !text.trim()) return;

    // Stop previous speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = "en-US";
    utterance.rate = 0.85;
    utterance.pitch = 1;
    utterance.volume = 1;

    window.speechSynthesis.speak(utterance);
}

// Stop voice
function stopEnglishVoice() {

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
}

// Create voice button
function createVoiceButton(label, text, className) {

    const button = document.createElement("button");

    button.type = "button";
    button.className = className;
    button.textContent = label;

    button.addEventListener("click", () => {
        speakEnglish(text);
    });

    return button;
}

// Load dictionary entries from dictionary.js
const dictionary = (window.dictionaryEntries || []).map(item => ({
    id: item.id,
    word: item.word || "",
    pronunciation: item.pronunciation || "",
    partOfSpeech: item.partOfSpeech || "",
    meaning: item.sindhiMeaning || "",
    wordForms: item.wordForms || "",
    example: item.example || "",
    translation: item.sindhiTranslation || ""
}));

// Get page elements
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const resultsContainer = document.getElementById("results");

// =====================================
// DISPLAY DICTIONARY RESULTS
// =====================================

function displayResults(words) {

    if (!resultsContainer) return;

    resultsContainer.innerHTML = "";

    if (words.length === 0) {
        resultsContainer.innerHTML =
            "<p>No matching word found. Try another word.</p>";
        return;
    }

    // Global Stop Voice button
    const stopButton = document.createElement("button");

    stopButton.type = "button";
    stopButton.className = "stop-voice-button";
    stopButton.textContent = "⏹ Stop Voice";

    stopButton.addEventListener("click", stopEnglishVoice);

    resultsContainer.appendChild(stopButton);

    words.forEach(item => {

        const entry = document.createElement("div");
        entry.className = "word-entry";

        // Word heading
        const heading = document.createElement("h3");

        const wordNumber = document.createElement("span");
        wordNumber.className = "word-number";
        wordNumber.textContent =
            String(item.id).padStart(3, "0") + ". ";

        heading.append(
            wordNumber,
            document.createTextNode(item.word)
        );

        // Word Voice Button
        const wordVoiceButton = createVoiceButton(
            "🔊 Listen Word",
            item.word,
            "voice-button"
        );

        // Pronunciation
        const pronunciation = document.createElement("p");
        pronunciation.className = "pronunciation";
        pronunciation.textContent =
            "Pronunciation: " + item.pronunciation;

        // Part of Speech
        const part = document.createElement("p");
        part.textContent =
            "Part of Speech: " + item.partOfSpeech;

        // Sindhi Meaning
        const meaning = document.createElement("p");
        meaning.className = "meaning";
        meaning.textContent = normalizeSindhi(item.meaning);
        meaning.dir = "rtl";

        // Word Forms
        const wordForms = document.createElement("p");
        wordForms.className = "word-forms";
        wordForms.textContent =
            "Word Forms: " + item.wordForms;

        // Example Sentence
        const example = document.createElement("p");
        example.className = "example";
        example.textContent =
            "Example: " + item.example;

        // Example Voice Button
        const exampleVoiceButton = createVoiceButton(
            "🔊 Listen Example",
            item.example,
            "voice-button"
        );

        // Sindhi Translation
        const translation = document.createElement("p");
        translation.className = "translation";
        translation.textContent = normalizeSindhi(item.translation);
        translation.dir = "rtl";

        // Add all elements
        entry.append(
            heading,
            wordVoiceButton,
            pronunciation,
            part,
            meaning,
            wordForms,
            example,
            exampleVoiceButton,
            translation
        );

        resultsContainer.appendChild(entry);
    });
}

// =====================================
// SEARCH IN ENGLISH AND SINDHI
// =====================================

function searchDictionary() {

    if (!searchInput) return;

    const query = normalizeSindhi(searchInput.value)
        .trim()
        .toLowerCase();

    if (!query) {
        if (resultsContainer) {
            resultsContainer.innerHTML =
                "<p>Please enter an English or Sindhi word.</p>";
        }
        return;
    }

    const filteredWords = dictionary.filter(item => {

        return (
            item.word.toLowerCase().includes(query) ||
            normalizeSindhi(item.meaning).includes(query) ||
            normalizeSindhi(item.translation).includes(query) ||
            item.pronunciation.toLowerCase().includes(query) ||
            item.partOfSpeech.toLowerCase().includes(query) ||
            String(item.wordForms).toLowerCase().includes(query)
        );
    });

    displayResults(filteredWords);
}

// Search button
if (searchButton) {
    searchButton.addEventListener(
        "click",
        searchDictionary
    );
}

// Press Enter to search
if (searchInput) {
    searchInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            searchDictionary();
        }
    });
}

// =====================================
// ALPHABETICAL SORTING
// =====================================

dictionary.sort((a, b) =>
    a.word.localeCompare(b.word)
);

// Display all dictionary entries initially
displayResults(dictionary);

// Ready message
console.log(
    "The Way to Be a Genius dictionary is ready. Entries:",
    dictionary.length
);

console.log("English Voice System is ready.");

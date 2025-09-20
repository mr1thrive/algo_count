
function sentenceAnalyzer(sentence) {
    let length = 0;
    let words = 0;
    let vowels = 0;

    for (let i = 0; i < sentence.length; i++) {
        let ch = sentence[i];

        
        if (ch === ".") break;

        length++;

        
        if (ch === " ") {
            words++;
        }

        
        switch (ch) {
    case "a": case "e": case "i": case "o": case "u":
    case "A": case "E": case "I": case "O": case "U":
        vowels++;
        break;
}
    }

    // account for the last word before the period
    if (length > 0) {
        words++;
    }

    console.log("Length of sentence: " + length);
    console.log("Number of words: " + words);
    console.log("Number of vowels: " + vowels);
}

// Example usage
let input = prompt("Enter a sentence ending with a period:");
sentenceAnalyzer(input);


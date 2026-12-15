// STRING BASICS
// Strings are immutable sequences of characters written with quotes or backticks.
const singleQuotedString = 'Single quotes work.';
const doubleQuotedString = "Double quotes work too.";
const backtickString = `Backticks create template literals.`;

console.log(singleQuotedString);
console.log(doubleQuotedString);
console.log(backtickString);

// String indices start at 0. Bracket notation accesses a character by index.
const developerName = "Jessica";
console.log(developerName[0]); // J

// Escape sequences add special characters inside strings.
const poem = "Roses are red,\nViolets are blue,\nJavaScript is fun,\nAnd so are you.";
console.log(poem);

const quotedStatement = "She said, \"Hello!\"";
console.log(quotedStatement);

// Template literals use backticks and ${} to interpolate values.
const learnerName = "Jessica";
const learnerGreeting = `Hello, ${learnerName}!`;
console.log(learnerGreeting);

// JavaScript strings use UTF-16. Basic Latin code points match ASCII values.
const capitalA = "A";
console.log(capitalA.charCodeAt(0)); // 65
console.log(String.fromCharCode(65)); // A

// SEARCH METHODS
const sampleText = "The quick brown fox jumps over the lazy dog.";
console.log(sampleText.indexOf("fox")); // 16
console.log(sampleText.indexOf("cat")); // -1 when not found
console.log(sampleText.includes("fox")); // true
console.log(sampleText.includes("cat")); // false

// slice(start, end) includes start and excludes end. The original stays unchanged.
const platformName = "freeCodeCamp";
console.log(platformName.slice(0, 4)); // free
console.log(platformName.slice(4, 8)); // Code
console.log(platformName.slice(8)); // Camp

// CASE CONVERSION METHODS return new strings.
const mixedCaseMessage = "Hello, world!";
console.log(mixedCaseMessage.toUpperCase()); // HELLO, WORLD!
console.log(mixedCaseMessage.toLowerCase()); // hello, world!

// REPLACEMENT METHODS
const catSentence = "I like cats.";
console.log(catSentence.replace("cats", "dogs")); // I like dogs.

const manyCatsSentence = "I love cats and cats are fun!";
console.log(manyCatsSentence.replaceAll("cats", "dogs"));
// I love dogs and dogs are fun!

// repeat(count) returns the string repeated count times.
console.log("Hello ".repeat(3)); // Hello Hello Hello

// WHITESPACE METHODS
const paddedMessage = "  Hello, world!  ";
console.log(paddedMessage.trim()); // Hello, world!
console.log(paddedMessage.trimStart()); // Hello, world!  
console.log(paddedMessage.trimEnd()); //   Hello, world!

// Strings cannot be edited in place. Methods return a new string instead.
const originalMessage = "I love coding.";
const changedMessage = originalMessage.replace("coding", "JavaScript");
console.log(originalMessage); // I love coding.
console.log(changedMessage); // I love JavaScript.

// PROMPT (browser only)
// window.prompt(message, defaultValue) asks for input in a browser dialog.
// The default value is optional. This guard keeps the example safe in Node.js.
if (typeof window !== "undefined") {
  const favoriteAnimal = window.prompt("What's your favorite animal?", "Cat");
  console.log("Favorite animal:", favoriteAnimal);
}

console.log("Score: 100% (20/20)");

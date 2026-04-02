// Example file to test Custom Syntax Highlighter

// These words should be highlighted with custom colors:
function exampleFunction() {
    var x = 10;
    var y = 20;

    // Debug mode
    debug("Starting control flow");

    // Control structures
    control: for (let i = 0; i < 10; i++) {
        if (i === 5) {
            debug("Found debug point");
            break control;
        }
    }

    return x + y;
}

// Test case sensitivity
Function anotherFunction() {
    VAR result = function () {
        return "Testing case insensitivity";
    };

    debug(result());
}

// Test whole word matching
var myvar = 10; // "var" should match, "myvar" should not
var variable = 20; // "var" should match at start only

// Custom words to try:
// - function
// - control  
// - debug
// - var

console.log("Regular syntax highlighting still works!");
const items = [1, 2, 3, 4, 5];
items.forEach(item => console.log(item));

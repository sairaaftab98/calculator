const display = document.getElementById("display");

// Add value to display
function appendValue(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function backspace() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {

    try {

        let expression = display.value;

        // Convert % into /100
        expression = expression.replace(/%/g, "/100");

        display.value = eval(expression);

    }

    catch {

        display.value = "Error";

    }

}

// Keyboard Support
document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Numbers
    if (!isNaN(key)) {
        appendValue(key);
    }

    // Operators
    else if (key === "+" || key === "-" || key === "*" || key === "/" || key === ".") {
        appendValue(key);
    }

    // Percentage
    else if (key === "%") {
        appendValue("%");
    }

    // Enter = Calculate
    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    // Backspace
    else if (key === "Backspace") {
        backspace();
    }

    // Escape = Clear
    else if (key === "Escape") {
        clearDisplay();
    }

});
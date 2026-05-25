// Declare a variable 'counter' and initialize it by checking if a saved value exists in localStorage
// If a saved value exists, parse it as an integer; otherwise, default to 0
let counter = localStorage.getItem('counter') ? parseInt(localStorage.getItem('counter')) : 0;

// Declare constant variable that references the HTML element with id 'counterDisplay' where the counter value will be shown
const counterDisplay = document.getElementById('counterDisplay');
// Declare constant variable that references the HTML element with id 'increaseBtn' (the + button)
const increaseBtn = document.getElementById('increaseBtn');
// Declare constant variable that references the HTML element with id 'decreaseBtn' (the − button)
const decreaseBtn = document.getElementById('decreaseBtn');
// Declare constant variable that references the HTML element with id 'resetBtn' (the Reset button)
const resetBtn = document.getElementById('resetBtn');
// Declare constant variable that references the HTML element with id 'saveBtn' (the Save button)
const saveBtn = document.getElementById('saveBtn');
// Declare constant variable that references the HTML element with id 'loadBtn' (the Load button)
const loadBtn = document.getElementById('loadBtn');

// Define a function named 'updateDisplay' that updates the visual counter display on the page
function updateDisplay() {
    // Set the text content of the counterDisplay element to the current value of the counter variable
    counterDisplay.textContent = counter;
}

//  increaseBtn that triggers when the button is clicked
increaseBtn.addEventListener('click', () => {
    // Increment the counter variable by 1 (counter++)
    counter++;
    // Call the updateDisplay function to refresh the counter value shown on the page
    updateDisplay();
});

// Add an event listener to the decreaseBtn that triggers when the button is clicked
decreaseBtn.addEventListener('click', () => {
    // Decrement the counter variable by 1 (counter--)
    counter--;
    // Call the updateDisplay function to refresh the counter value shown on the page
    updateDisplay();
});

// Add an event listener to the resetBtn that triggers when the button is clicked
resetBtn.addEventListener('click', () => {
    // Set the counter variable back to 0, resetting the counter
    counter = 0;
    // Call the updateDisplay function to refresh the counter value shown on the page
    updateDisplay();
});

// Add an event listener to the saveBtn that triggers when the button is clicked
saveBtn.addEventListener('click', () => {
    // Save the current counter value to the browser's localStorage under the key 'counter'
    localStorage.setItem('counter', counter);
    // Display an alert dialog to the user showing the current counter value that was saved
    alert(`Counter saved: ${counter}`);
});

// Add an event listener to the loadBtn that triggers when the button is clicked
loadBtn.addEventListener('click', () => {
    // Retrieve the saved counter value from localStorage and store it in a local variable 'saved'
    const saved = localStorage.getItem('counter');
    // Check if the saved variable contains a value (is not null, meaning a value was previously saved)
    if (saved !== null) {
        // Parse the saved string value as an integer and update the counter variable with it
        counter = parseInt(saved);
        // Call the updateDisplay function to refresh the counter value shown on the page
        updateDisplay();
        // Display an alert dialog to the user showing the counter value that was loaded
        alert(`Counter loaded: ${counter}`);
    } else {
        // If no saved value exists in localStorage, display an alert telling the user
        alert('No saved counter found');
    }
});

// Call the updateDisplay function to show the initial counter value when the page first loads
updateDisplay();

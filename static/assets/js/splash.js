/*
 * Draws the initial disclaimer when accessing the landing page for the first time. 
 */

// Constants
const TIME_TO_REMOVE    = 500;  // (ms) Time before removing the splash element and setting the overflow to regular

// Global variables
let body;
let splashContainer;
let splashButton;

// Hook the start function to when the DOM finishes loading
document.addEventListener('DOMContentLoaded', showDisclaimer);

/**
 * Handles displaying the disclaimer.
 */
function showDisclaimer() {
    // Fetch the required elements
    body            = document.getElementById('body');
    splashContainer = document.getElementById('splash-c');
    splashButton    = document.getElementById('splash-button');

    // The URL is parsed to check for the existance of the nospl flag
    const urlParams = new URLSearchParams(window.location.search);

    if (!urlParams.has('nospl')) {
        // If the URL does not contain nospl
        // Initially, the splash is hidden at all times and only after validating the URL is it presented to the user
        splashContainer.classList.remove('fade');

        // Wait until the user presses OK
        splashButton.addEventListener('click', fadeSplash);
    } else {
        // If the flag is present, remove the splash immediately
        clearSplash();
    }
}

/**
 * Starts fading and removes the splash screen.
 */
function fadeSplash() {
    // The splash disclaimer is faded
    splashContainer.classList.add('fade');

    // Initially, to avoid scrolling the body has hidden overflow. Remove it after a while
    setTimeout(clearSplash, TIME_TO_REMOVE);
}

/**
 * Removes the splash screen.
 */
function clearSplash() {
    splashContainer.style.display = 'none';
    body.style.overflowY = 'visible';
}

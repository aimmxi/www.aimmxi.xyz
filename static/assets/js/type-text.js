/*
 * Types text character by character at the specified div and at the specified speed. 
 * Requires storing the text, speed and start delay as attributes. For example:
 * <h5 data-subtext="Text" data-speed="100" data-delay="750" class="type-text"></h5>
 */

// Hook the start function to when the DOM finishes loading
document.addEventListener('DOMContentLoaded', typeTextStart);

/**
 * Starts typing on each div.
 */
function typeTextStart() {
    // Fetch all the elements that have type-text on their name
    const divs = document.getElementsByClassName("type-text");

    // Iterate over all divs
    for (let div of divs) {
        // Extract the value of the attribs
        const delay = div.getAttribute("data-delay");
        const speed = div.getAttribute("data-speed");
        const subtext = div.getAttribute("data-subtext");

        // Start typing after the delay
        setTimeout(typeCharacter, delay, div, subtext, 0, speed);
    }
}

/**
 * Types a single character and calls itself until all characters are typed.
 * 
 * @param {*} div The div that will contain the text
 * @param {*} subtext The text to type
 * @param {*} index The index of the character that has to be typed on this call
 * @param {*} speed The delay before typing the next character. Bad name, smaller values are actually faster.
 */
function typeCharacter(div, subtext, index, speed) {
    // While there is text left to be typed
    if (index < subtext.length) {
        // Add a single character to the div
        div.innerHTML += subtext.charAt(index);
        
        // Move on to the next character and call this again
        index++;
        setTimeout(typeCharacter, speed, div, subtext, index, speed);
    }
}

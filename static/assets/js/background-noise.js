/*
 * Draws and shifts the background noise of the error screens. 
 */

// Constants
// Dimms of the image that will contain the random noise
const NOISE_WIDTH       = 300;  // (px) Width of the noise pattern 
const NOISE_HEIGHT      = 300;  // (px) Height of the noise pattern 
const NUM_CHANNELS      = 4;    // (#) Number of channels in an RGBA pixel

// Others
const MAX_SHIFT_OFFSET  = 1000;  // (px) Maximum number of pixels in which the background can be shifted
const NUM_RANDOM_SHIFTS = 20;   // (#) Number of maximum precalculated shifts of the background noise   
const MAX_NOISE_VALUE   = 255;  // (#) Max value for the random values on the matrix
const OPACITY           = (MAX_NOISE_VALUE * 0.065);      // (%) Opacity of the image

// Hook the start function on window load
window.onload = bgNoiseStart;

/**
 * Creates a random noise pattern on an array and calls the function that will draw and 
 * shift the pattern indefinitely.
 */
function bgNoiseStart() {
    // Use canvas to create a 2d image
    const canvas = document.getElementById('noise');
    const bgDiv = document.querySelector('.bg-noise');

    // Set the canvas size
    canvas.width = NOISE_WIDTH;
    canvas.height = NOISE_HEIGHT;

    const ctx = canvas.getContext("2d");
    const bgImage = ctx.createImageData(NOISE_WIDTH, NOISE_HEIGHT);

    // Fill the image with random values
    for (let i = 0; i < NOISE_HEIGHT; i++) {
        for (let j = 0; j < NOISE_WIDTH; j++) {
            // Give the same random value to the RGB channels of the image 
            let random = Math.round(Math.random() * MAX_NOISE_VALUE);

            // Each index of the data array contains information for a channel of the current pixel.
            for (let k = 0; k < NUM_CHANNELS; k++) {
                // Calculate the current index
                let index = (i * NOISE_WIDTH + j) * NUM_CHANNELS + k;

                // If the channel is the opacity one, assign the fixed opacity
                if (k === NUM_CHANNELS - 1)     bgImage.data[index] = OPACITY;
                else                            bgImage.data[index] = random;
            }
        }
    }

    // Save the image to the canvas and display the image on the div
    ctx.putImageData(bgImage, 0, 0);
    bgDiv.style.backgroundImage = `url(${canvas.toDataURL()})`;

    // Storage for the precalculated shifts
    let offsetX = [];
    let offsetY = [];
    let shiftIndex = 0;

    // A few random shift positions get precalculated
    for (let i = 0; i < NUM_RANDOM_SHIFTS; i++) {
        // Random values between -100px and 100px are generated
        offsetX.push(Math.floor(Math.random() * MAX_SHIFT_OFFSET) - MAX_SHIFT_OFFSET / 2);
        offsetY.push(Math.floor(Math.random() * MAX_SHIFT_OFFSET) - MAX_SHIFT_OFFSET / 2);
    }

    // Function to shift the background position randomly
    // I'd love to move this outside of here, but scope is an issue and having 4 global vars also causes me discomfort
    function shiftBackground() {
        // Apply the random background position to shift the background image
        bgDiv.style.backgroundPosition = `${offsetX[shiftIndex]}px ${offsetY[shiftIndex]}px`;

        // Update the shiftIndex, loop back to 0 if the end has been reached
        shiftIndex = (shiftIndex + 1) % NUM_RANDOM_SHIFTS;
    }

    // Call the shiftBackground function every 50 milliseconds
    setInterval(shiftBackground, 50);
}

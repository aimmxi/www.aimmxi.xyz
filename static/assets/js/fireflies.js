/*
 * Draws and moves the fireflies on the biography's background. 
 */

// Constants
// Dimms
const CANVAS_HEIGHT         = 200;  // (px) Height of the canvas. These two set the render res, but CSS scales it down
const CANVAS_WIDTH          = 200;  // (px) Width of the canvas 
const FF_RADIUS             = 50;   // (px) Radius of the FF
const NUM_FFS               = 40;   // (#) Total number of fireflies that will be drawn

// Color
const FF_BASE_COLOR         = "#A1FF64";    // (RGB) Base color of the FF

// Other params
const MAX_MOVE_DISTANCE     = 5;    // (%) Maximum percentage of movement for each iteration wrt. the current position in the container
const LEAVE_MARGIN          = 10;   // (%) How far away from the container borders are FFs allowed to move. Encourages border population a bit more. Should scale with MAX_MOVE_DISTANCE to avoid cluttering on the center
const MOVE_INTERVAL         = 1000; // (ms) Time between movements

// Global vars
let canvases = [];                  // Array to store all the fireflies

// Hook the start function to when the DOM finishes loading
document.addEventListener('DOMContentLoaded', ffStart);

/**
 * Creates the FF containers, draws the circle and calls the function that 
 * moves the FFs
 */
function ffStart() {
    // Get the container that will have all the fireflies
    const parent = document.querySelector('.showcase-c');                   // Used for measures
    const container = document.querySelector('.showcase');                  // Contains the FF
    const referenceNode = document.querySelector('.showcase-photo');        // The FF must be on top of this one

    // Add canvases and draw the fireflies
    for (let i = 0; i < NUM_FFS; i++) {
        // Create NUM_FFS canvases and add the ff property to them
        // From https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement 
        canvases[i] = document.createElement("canvas");
        canvases[i].classList.add("ff");

        // Put them inside of the container and move them to the top
        container.insertBefore(canvases[i], referenceNode);

        // Set the dimms
        canvases[i].width = CANVAS_WIDTH;
        canvases[i].height = CANVAS_HEIGHT;

        // For each container, draw a FF
        // From https://www.w3schools.com/graphics/canvas_circles.asp
        const ctx = canvases[i].getContext("2d");
        ctx.beginPath();
        ctx.arc(FF_RADIUS * 2, FF_RADIUS * 2, FF_RADIUS, 0, 2 * Math.PI);
        ctx.fillStyle = FF_BASE_COLOR;
        ctx.fill();

        // Put each FF at a random position inside of the container
        canvases[i].style.left = `${(Math.random() * 100)}%`;
        canvases[i].style.top = `${(Math.random() * 100)}%`;

        // The initial opacity is 0, it will get transitioned later on
        canvases[i].style.opacity = 0;
    }

    // Change direction each MOVE_INTERVAL ms
    setInterval(moveZigzag, MOVE_INTERVAL);
}

/**
 * Moves the FFs by a random offset on each call.
 */
function moveZigzag() {
    // Move each FF individually
    for (let i = 0; i < NUM_FFS; i++) {
        // Fetch the position of each FF. Remove the % and cast it to a number (ew)
        const posX = Number((canvases[i].style.left).replace("%", ""));
        const posY = Number((canvases[i].style.top).replace("%", ""));

        // Generate random movement deltas within the range [-maxMove, maxMove]. 
        // 0.5 to have both positive and negative random vals. Times 2 compensates for the 0.5.
        let dx = (Math.random() - 0.5) * MAX_MOVE_DISTANCE * 2;
        let dy = (Math.random() - 0.5) * MAX_MOVE_DISTANCE * 2;

        // If the new position is outside of the div (> 100% or < 0), adjust the sign of the deltas to prevent FFs from leaving
        if      (posX + dx > 100 + LEAVE_MARGIN || posX + dx < -LEAVE_MARGIN)    dx = -dx;
        else if (posY + dy > 100 + LEAVE_MARGIN || posY + dy < -LEAVE_MARGIN)    dy = -dy;

        // Assign the new position (the interpolation will happen automatically thanks to CSS)
        canvases[i].style.left = `${(posX + dx)}%`;
        canvases[i].style.top = `${(posY + dy)}%`;
    }
}
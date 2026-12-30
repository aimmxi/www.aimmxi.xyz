/*
 * Draws a stroke with the specified pattern on a canvas. 
 * Currently limited to quadratic curves because of the Bezier implementation.
 */

// Brushes
// Matrix of BrushTypes and images for each BrushType
const brushes = [
    [   // 0: Leaves
        "/assets/img/leaves/l0.webp", 
        "/assets/img/leaves/l1.webp", 
        "/assets/img/leaves/l2.webp", 
        "/assets/img/leaves/l3.webp",
        "/assets/img/leaves/l4.webp",
        "/assets/img/leaves/l5.webp",
        "/assets/img/leaves/l6.webp",
        "/assets/img/leaves/l7.webp",
        "/assets/img/leaves/l8.webp",
    ],
];

// Curve paths
// Each curve has a series of steps and should be rendered in a specific canvas size.
const curves = [
    {   // 0: Exponential
        canvasWidth:    300,        // (px) Canvas dimms are 300 x 150
        canvasHeight:   225,
        drawFunction:   0,          // Which draw function should be used 
        path: [
            { x: 0.15,      y: 0.75 },
            { x: 0.30,      y: 0.30 },
            { x: 0.85,      y: 0.25 },
        ],
    }
];

// Hook the start function to when the DOM finishes loading
document.addEventListener('DOMContentLoaded', startDrawStroke);

/**
 * Fetches the arguments of each canvas and preloads the images.
 */
function startDrawStroke() {
    // Fetch all the canvases
    const canvases = document.querySelectorAll('.stroke');

    // Iterate over all canvases
    for (let canvas of canvases) {
        // Read the arguments for this stroke
        const args = {
            brushId         : canvas.getAttribute("data-brush"),
            curveId         : canvas.getAttribute("data-curve"),
            separation      : Number(canvas.getAttribute("data-sep")),        // Guess who got bit by JS's type system :P
            strokeDelay     : canvas.getAttribute("data-stroke-delay"),
            startDelay      : canvas.getAttribute("data-start-delay"),
            strokeSize      : canvas.getAttribute("data-size"),
            deviationX      : canvas.getAttribute("data-dev-x"),
            deviationY      : canvas.getAttribute("data-dev-y"),
            brushImages     : [],
        };

        // Canvas setup
        const ctx       = canvas.getContext("2d");
        canvas.width    = curves[args.curveId].canvasWidth;
        canvas.height   = curves[args.curveId].canvasHeight;

        // Number of images that have fully loaded
        let loadedCount = 0;
        
        // Preload the images before rendering
        for (let i = 0; i < brushes[args.brushId].length; i++) {
            // Create a new image object and set the src to the path of the brush 
            // This triggers the preload
            const b = new Image();
            b.src = brushes[args.brushId][i];
            
            // Keep the image for later
            args.brushImages.push(b);

            // When the image loads, increment the count and kick off the stroke drawing when it everything has loaded
            // I hate arrow functions, but it is much more painful to have this on a separate function
            b.onload = () => {
                loadedCount++;
                if (loadedCount === brushes[args.brushId].length) setTimeout(drawStroke, args.startDelay, ctx, args, 0);
            }
        }
    }
}

/**
 * Steps each frame of the drawing process.
 * 
 * @param {*} ctx 
 * @param {*} args 
 * @param {*} t 
 * @returns 
 */
function drawStroke(ctx, args, t) {
    // If the line has fully been drawn, return
    if (t >= 1) return;

    // Calculate where the next image should be layed and place it
    const point = quadraticBezier(args, t);
    drawImageAtPoint(ctx, args, point.x, point.y);

    // Update the next point to draw
    t += args.separation;

    // Request the next frame after the image delay
    // https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame
    setTimeout(() => {
        // setTimeout is variadic and allows to pass the parameters of the callback as regular arguments, requestAnimationFrame does not, 
        // so arrow functions have to be used.
        requestAnimationFrame(() => drawStroke(ctx, args, t));
    }, args.strokeDelay);
}

/**
 * Places a brush image at a given point of the canvas.
 * 
 * @param {*} ctx The canvas context in which to draw the image.
 * @param {*} args The parameters of the curve.
 * @param {*} x The X coordinate. 
 * @param {*} y The Y coordinate.
 */
function drawImageAtPoint(ctx, args, x, y) {
    // Pick a random image of the brush to draw
    const img = args.brushImages[Math.floor(Math.random() * args.brushImages.length)];

    ctx.save();
    ctx.translate(x, y);

    // Apply some random rotation to the image
    ctx.rotate(Math.random() * Math.PI * 2);

    // Draw the image with the specified size
    ctx.drawImage(img, -args.strokeSize / 2, -args.strokeSize / 2, args.strokeSize, args.strokeSize);
    ctx.restore();
}

/**
 * Calculates where to place the image on the canvas, given a position on the curve.
 * 
 * @param {*} args The parameters of the curve.
 * @param {*} t The point on the curve.
 * @returns Object with the X and Y coordinates on which the image should be placed.
 */
function quadraticBezier(args, t) {
    // Store the curve by hand
    const curve = curves[args.curveId].path;

    // Calculate the X and Y coordinates with the quadratic Bezier formula.
    // (1 - t)^2 * P0 + 2(1- t) * t * P1 + t^2 * P2
    let xp =    (1 - t) * (1 - t) * curve[0].x +
                2 * (1 - t) * t *   curve[1].x +
                t * t *             curve[2].x;

    let yp =    (1 - t) * (1 - t) * curve[0].y +
                2 * (1 - t) * t *   curve[1].y +
                t * t *             curve[2].y;

    // Apply deviation to the points
    xp = xp + (Math.random() - 0.5) * 2 * args.deviationX; 
    yp = yp + (Math.random() - 0.5) * 2 * args.deviationY; 

    // It has to be stretched to the height and width of the canvas
    return { x: xp * curves[args.curveId].canvasWidth , y: yp * curves[args.curveId].canvasHeight };
}
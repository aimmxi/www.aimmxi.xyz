/*
 * Throws the photos when they are inside of the viewport.
 */

// Constants
const THROW_THRESHOLD   = 0.3;  // (%) How much of the photo has to be inside of the viewport for the animation to start

// Run when the entire document and assets have loaded
window.onload = startThrowPhoto();

/**
 * Creates the observer and observes all the targets.
 */
function startThrowPhoto() {
    // Get all the images that have the throw class on them
    const leftTargets = document.querySelectorAll(".throw-photo-left-js");
    const rightTargets = document.querySelectorAll(".throw-photo-right-js");

    // Detect when the viewport intersects with some part of the photo with the Intersection Observer API
    // https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
    const observer = new IntersectionObserver(doThrow, { threshold : THROW_THRESHOLD });

    // Observe when all the targets enter the viewport
    leftTargets.forEach(t => observer.observe(t));
    rightTargets.forEach(t => observer.observe(t));
}

/**
 * Throws the observed photos to the left or right when called. Both arguments are required by the observer
 * 
 * @param {*} entries The list of entries that are being observed.
 * @param {*} observer The observer.
 */
function doThrow(entries, observer) {
    // Iterate over all the entries
    for (const e of entries) {
        // Find the one that is intersecting
        if (e.isIntersecting) {
            const t = e.target;

            // Detect if it has the left or right attrib and assign the throw class
            if (t.classList.contains("throw-photo-left-js"))    t.classList.add("throw-photo-left");
            else                                                t.classList.add("throw-photo-right");

            // Make it visible
            t.classList.remove("invisible");

            // Stop observing once thrown
            observer.unobserve(t);
        }
    }
}

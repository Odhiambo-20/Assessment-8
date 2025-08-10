/* JavaScript for the week 8 index.html file. The images that the script should cycle through
   are images/banner1.jpg, images/banner2.jpg, and images/banner3.jpg
 */

// Global variables to track current image index and store image array
let currentImageIndex = 0;
let imageArray = [];
let switchInterval; // Variable to store the interval reference

/**
 * Function to preload images to improve performance and avoid loading delays
 * @param {Array} images - Array of image file paths to preload
 */
function preloadImages(images) {
    // Clear any existing images in the array
    imageArray = [];
    
    // Loop through each image path and create Image objects to preload them
    for (let i = 0; i < images.length; i++) {
        let img = new Image();
        img.src = images[i];
        // Store preloaded image objects for future use
        imageArray[i] = img;
    }
    
    console.log(`Preloaded ${imageArray.length} images`); // Debug comment
}

/**
 * Function to switch the banner image every 3 seconds
 * Cycles through the available banner images in sequence
 */
function switchImage() {
    // Get the main image element from the DOM
    let mainImage = document.querySelector('#main-image img');
    
    // Check if the main image element exists before proceeding
    if (!mainImage) {
        console.error('Main image element not found');
        return;
    }
    
    // Check if we have images loaded
    if (imageArray.length === 0) {
        console.error('No images loaded in imageArray');
        return;
    }
    
    // Move to next image index, wrapping around to 0 when we reach the end
    currentImageIndex = (currentImageIndex + 1) % imageArray.length;
    
    // Update the src attribute to display the next image
    mainImage.src = imageArray[currentImageIndex].src;
    
    // Update alt text to reflect current image
    mainImage.alt = `Capella Volunteers Banner Image ${currentImageIndex + 1}`;
    
    console.log(`Switched to image ${currentImageIndex + 1}: ${imageArray[currentImageIndex].src}`); // Debug comment
}

/**
 * Function to start the image cycling process
 * Separated into its own function for better modularity
 */
function startImageCycling() {
    // Clear any existing interval to prevent multiple intervals running
    if (switchInterval) {
        clearInterval(switchInterval);
    }
    
    // Start the automatic image switching every 3 seconds (3000 milliseconds)
    switchInterval = setInterval(switchImage, 3000);
    console.log('Image cycling started'); // Debug comment
}

// This will run when the page is done loading
window.onload = function() {
    console.log('Page loaded, initializing image switcher'); // Debug comment
    
    // Define the array of banner images to cycle through
    let bannerImages = [
        'images/banner1.jpg',
        'images/banner2.jpg', 
        'images/banner3.jpg'
    ];
    
    // Verify that the main image element exists
    let mainImage = document.querySelector('#main-image img');
    if (!mainImage) {
        console.error('Main image element not found on page load');
        return;
    }
    
    // Preload all banner images for smooth transitions
    preloadImages(bannerImages);
    
    // Set the initial image (first image in array)
    if (imageArray.length > 0) {
        mainImage.src = imageArray[0].src;
        mainImage.alt = 'Capella Volunteers Banner Image 1';
        currentImageIndex = 0;
    }
    
    // Start the cycling process after a short delay to ensure images are loaded
    setTimeout(startImageCycling, 500);
}
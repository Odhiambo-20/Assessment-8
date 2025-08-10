/**
 * Function to display a larger copy of the clicked image with details
 * @param {Event} e - The mouse click event object
 */
function showImage(e) {
    // Prevent default behavior and stop event bubbling
    e.preventDefault();
    
    // Get the clicked image element
    let img = e.target;
    
    // Verify we have an image element
    if (!img || img.tagName !== 'IMG') {
        console.error('Invalid image element');
        return;
    }
    
    // Extract just the filename from the full image path
    // split('/') creates an array split by '/', pop() gets the last element (filename)
    let fileName = img.src.split('/').pop();
    
    // Get the details text from the data-details attribute
    let imageDetails = img.getAttribute('data-details');
    
    // Get the alt text for additional information
    let altText = img.alt;
    
    // Create HTML string for the details section with better structure
    let detailsHTML = `
        <div class="image-details-container">
            <img src="images/${fileName}" alt="${altText}" class="details-image">
            <div class="details-text">
                <h3>Image Details</h3>
                <p class="details-caption">${imageDetails}</p>
                <p class="details-alt"><em>Image: ${altText}</em></p>
            </div>
        </div>
    `;
    
    // Get the details section element and insert the HTML
    let detailsSection = document.getElementById('details');
    if (detailsSection) {
        detailsSection.innerHTML = detailsHTML;
        // Add a class to indicate details are showing
        detailsSection.classList.add('showing-details');
    } else {
        console.error('Details section not found');
    }
    
    console.log(`Showing details for: ${fileName}`); // Debug comment
}

/**
 * Function to handle mouse over event - shows image details
 * @param {Event} e - The mouse over event object
 */
function handleMouseOver(e) {
    // Add visual feedback for rollover effect
    let img = e.target;
    if (img && img.tagName === 'IMG') {
        img.style.opacity = '0.8';
        img.style.transform = 'scale(1.05)';
        img.style.transition = 'all 0.3s ease';
        
        // Show image details on hover
        showImage(e);
    }
}

/**
 * Function to handle mouse out event - clears image details and resets styling
 * @param {Event} e - The mouse out event object
 */
function handleMouseOut(e) {
    // Reset visual styling
    let img = e.target;
    if (img && img.tagName === 'IMG') {
        img.style.opacity = '1';
        img.style.transform = 'scale(1)';
    }
    
    // Clear the details section after a short delay
    setTimeout(clearImage, 300);
}

/**
 * Function to clear the details section when mouse leaves the image
 * This provides a clean interface by removing the large image and details
 */
function clearImage() {
    // Get the details section element
    let detailsSection = document.getElementById('details');
    
    if (detailsSection) {
        // Add fade-out effect before clearing
        detailsSection.style.opacity = '0.5';
        detailsSection.style.transition = 'opacity 0.3s ease';
        
        // Clear the innerHTML after transition
        setTimeout(() => {
            detailsSection.innerHTML = '';
            detailsSection.classList.remove('showing-details');
            detailsSection.style.opacity = '1';
        }, 300);
    }
    
    console.log('Cleared image details'); // Debug comment
}

/**
 * Function to initialize event listeners for gallery images
 * Separated for better organization and error handling
 */
function initializeGalleryEvents() {
    // Find all img elements within the gallery section
    let galleryImages = document.querySelectorAll('.gallery img');
    
    if (galleryImages.length === 0) {
        console.warn('No gallery images found');
        return;
    }
    
    // Loop through each gallery image and add event listeners
    galleryImages.forEach((image, index) => {
        // Add click event listener to show image details
        image.addEventListener("click", showImage);
        
        // Add mouseover event listener for rollover effect
        image.addEventListener("mouseover", handleMouseOver);
        
        // Add mouseout event listener to clear image details and reset styling
        image.addEventListener("mouseout", handleMouseOut);
        
        // Add additional styling for better interactivity
        image.style.cursor = 'pointer';
        
        console.log(`Event listeners added to gallery image ${index + 1}`); // Debug comment
    });
    
    console.log(`Initialized events for ${galleryImages.length} gallery images`); // Debug comment
}

// Window onload function to set up event listeners when page is fully loaded
window.onload = function() {
    console.log('Gallery page loaded, initializing events'); // Debug comment
    
    // Verify that the details section exists
    let detailsSection = document.getElementById('details');
    if (!detailsSection) {
        console.error('Details section not found - gallery functionality may not work properly');
    }
    
    // Initialize all gallery event listeners
    initializeGalleryEvents();
    
    // Add some basic styling to the details section
    if (detailsSection) {
        detailsSection.style.marginTop = '20px';
        detailsSection.style.padding = '10px';
        detailsSection.style.border = '1px solid #ddd';
        detailsSection.style.borderRadius = '5px';
        detailsSection.style.minHeight = '200px';
    }
}
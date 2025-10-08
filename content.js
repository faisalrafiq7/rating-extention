console.log("Movie Ratings Extension loaded!");
console.log("current URL: ", window.location.href);

function extractMovieTitle() {
  console.log("=== Looking for movie title ===");
  
  try {
    // Get ALL elements with the class - this should never return null
    const allHeaders = document.querySelectorAll('.previewModal--section-header');
    console.log("Found", allHeaders ? allHeaders.length : 0, "header elements");
    
    // Convert NodeList to Array to be safe
    const headersArray = Array.from(allHeaders || []);
    
    // Look through each one to find the "About" section
    for (let i = 0; i < headersArray.length; i++) {
      const header = headersArray[i];
      const headerText = header.textContent || '';
      console.log(`Header ${i + 1}:`, headerText);
      
      // Check if this header contains "About" and has a <strong> tag
      if (headerText.includes('About ')) {
        const titleElement = header.querySelector('strong');
        if (titleElement) {
          const movieTitle = titleElement.textContent.trim();
          console.log("🎬 FOUND MOVIE TITLE:", movieTitle);
          fetchRatingsForTitle(movieTitle);
          return movieTitle;
        }
      }
    }
    
    console.log("No 'About' section found");
    return null;
    
  } catch (error) {
    console.error("Error in extractMovieTitle:", error);
    return null;
  }
}

function fetchRatingsForTitle(movieTitle){
  console.log("Fetching ratings for: ", movieTitle);
  
  chrome.runtime.sendMessage(
    { type: 'GET_RATINGS', title: movieTitle },
    (response) => {
      if (chrome.runtime.lastError){
        console.error("Error sending message: ", chrome.runtime.lastError);
        return;
      }

      console.log("Received ratings response", response);

      if (response && response.success && response.ratings){
        displayRatings(response.ratings);
      }else{
        console.log("Failed to get ratings: ", response?.error || "Unknown Error");
      }
    }
  );
}

// Function to display ratings (for now, just logs to console)
function displayRatings(ratings) {
  console.log("📊 RATINGS RECEIVED:");
  console.log("  Title:", ratings.title);
  console.log("  Year:", ratings.year);
  console.log("  IMDB:", ratings.imdb);
  console.log("  Rotten Tomatoes:", ratings.rottenTomatoes);
  console.log("  Metacritic:", ratings.metacritic);
  console.log("  Plot:", ratings.plot);
  
  // Find the maturity rating section
  const maturityLink = document.querySelector('a[href="#about"] .maturity-rating');
  
  if (!maturityLink) {
    console.log("Maturity rating section not found yet, will retry...");
    // Retry after a short delay if not found
    setTimeout(() => displayRatings(ratings), 1000);
    return;
  }
  
  // Check if we already added ratings to avoid duplicates
  const existingRatings = document.getElementById('custom-movie-ratings');
  if (existingRatings) {
    existingRatings.remove();
  }
  
  // Get the parent container (the <a> tag)
  const parentLink = maturityLink.closest('a[href="#about"]');
  
  if (!parentLink) {
    console.log("Parent link not found");
    return;
  }
  
  // Create the ratings container
  const ratingsContainer = document.createElement('span');
  ratingsContainer.id = 'custom-movie-ratings';
  ratingsContainer.style.cssText = `
    margin-left: 8px;
    display: inline-flex;
    gap: 6px;
    align-items: center;
    vertical-align: middle;
  `;
  
  // Add IMDB rating with icon
  if (ratings.imdb && ratings.imdb !== 'N/A') {
    const imdbIconUrl = chrome.runtime.getURL('icons/imdb48.png');
    const imdbBadge = createIconRatingBadge(imdbIconUrl, ratings.imdb, '#f5c518', '#000');
    ratingsContainer.appendChild(imdbBadge);
  }
  
  // Add Rotten Tomatoes rating with icon
  if (ratings.rottenTomatoes && ratings.rottenTomatoes !== 'N/A') {
    const rtIconUrl = getRottenTomatoesIcon(ratings.rottenTomatoes);
    const rtBadge = createIconRatingBadge(rtIconUrl, ratings.rottenTomatoes, '#fa320a', '#fff');
    ratingsContainer.appendChild(rtBadge);
  }
  
  // Add Metacritic rating with icon
  if (ratings.metacritic && ratings.metacritic !== 'N/A') {
    const metaIconUrl = chrome.runtime.getURL('icons/metacritic-48.png');
    const metaBadge = createIconRatingBadge(metaIconUrl, ratings.metacritic, '#000', '#fff');
    ratingsContainer.appendChild(metaBadge);
  }
  
  // Insert after the maturity rating
  parentLink.parentNode.insertBefore(ratingsContainer, parentLink.nextSibling);
  
  console.log("✅ Ratings displayed successfully!");
  
}

// Helper function to create a rating badge
function createRatingBadge(label, value, bgColor, textColor) {
  const badge = document.createElement('span');
  badge.className = 'rating-badge';
  badge.style.cssText = `
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 8px;
    background-color: ${bgColor};
    color: ${textColor};
    font-size: 14px;
    font-weight: 600;
    border-radius: 4px;
    white-space: nowrap;
  `;
  
  // Create label
  const labelSpan = document.createElement('span');
  labelSpan.textContent = label;
  labelSpan.style.opacity = '0.9';
  
  // Create value
  const valueSpan = document.createElement('span');
  valueSpan.textContent = value;
  valueSpan.style.fontWeight = '700';
  
  badge.appendChild(labelSpan);
  badge.appendChild(valueSpan);
  
  return badge;
}

// Helper function to get the appropriate Rotten Tomatoes icon URL based on score
function getRottenTomatoesIcon(rtScore) {
  // Remove the % sign and convert to number
  const score = parseInt(rtScore.replace('%', ''));
  
  if (score < 60) {
    return chrome.runtime.getURL('icons/rt-splat.png');
  } else if (score >= 60 && score <= 75) {
    return chrome.runtime.getURL('icons/rt-fresh.png');
  } else {
    return chrome.runtime.getURL('icons/rt-certified-fresh.png');
  }
}

// Helper function to create a rating badge with an icon
function createIconRatingBadge(iconUrl, value, bgColor, textColor) {
  const badge = document.createElement('span');
  badge.className = 'rating-badge';
  badge.style.cssText = `
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 3px 7px;
    background-color: ${bgColor};
    color: ${textColor};
    font-size: 14px;
    font-weight: 700;
    border-radius: 2px;
    white-space: nowrap;
    vertical-align: middle;
    min-height: 22px;
    min-width: 50px;
    box-sizing: border-box;
  `;
  
  // Create icon
  const icon = document.createElement('img');
  icon.src = iconUrl;
  icon.style.cssText = `
    width: 15px;
    height: 15px;
    object-fit: contain;
    display: block;
    margin: 0;
    padding: 0;
    flex-shrink: 0;
  `;
  
  // Create value
  const valueSpan = document.createElement('span');
  valueSpan.textContent = value;
  valueSpan.style.cssText = `
    font-weight: 700;
    line-height: 1.2;
    display: inline-block;
    margin: 0;
    padding: 0;
  `;
  
  badge.appendChild(icon);
  badge.appendChild(valueSpan);
  
  return badge;
}

// Try to extract title after page loads
setTimeout(() => {
  console.log("=== First attempt after 3 seconds ===");
  extractMovieTitle();
}, 3000);

// Try again after more time for slow loading
setTimeout(() => {
  console.log("=== Second attempt after 8 seconds ===");
  extractMovieTitle();
}, 8000);

// Only set up observer if we haven't found the title yet
let hasFoundTitle = false;
let lastRun = 0;

const observer = new MutationObserver(function(mutations) {
  const now = Date.now();
  
  if (now - lastRun > 2000) {
    lastRun = now;
    console.log("=== Observer triggered ===");
    extractMovieTitle();
  }

});

// Start observing, but with less aggressive settings
observer.observe(document.body, {
  childList: true,
  subtree: false 
});
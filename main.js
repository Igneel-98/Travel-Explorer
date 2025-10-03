// API Configuration
const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
const OPENWEATHER_API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

// DOM Elements
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const popularButtons = document.querySelectorAll('.popular-destination');

// Event Listeners
searchForm.addEventListener('submit', handleSearch);
popularButtons.forEach(button => {
  button.addEventListener('click', () => {
    const destination = button.dataset.destination;
    console.log('Popular destination clicked:', destination);
    searchInput.value = destination;
    handleSearch(new Event('submit'));
  });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      console.log('Smooth scrolling to:', this.getAttribute('href'));
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Main search handler
async function handleSearch(e) {
  e.preventDefault();
  
  const destination = searchInput.value.trim();
  
  console.log('Search initiated for:', destination);
  
  if (!destination) {
    console.warn('Empty search input');
    showError('Please enter a destination name');
    return;
  }

  // Scroll to results section
  searchResults.scrollIntoView({ behavior: 'smooth' });
  
  // Show loading state
  showLoading();
  console.log('Loading state displayed');
  
  try {
    // Fetch data from both APIs
    console.log('Fetching data from APIs...');
    const [photosData, weatherData] = await Promise.all([
      fetchPhotos(destination),
      fetchWeather(destination)
    ]);
    
    console.log('Photos fetched:', photosData.length, 'images');
    console.log('Weather data fetched:', weatherData);
    
    // Display results
    displayResults(destination, photosData, weatherData);
    console.log('Results displayed successfully');
  } catch (error) {
    console.error('Error in handleSearch:', error);
    console.error('Error stack:', error.stack);
    showError(`Failed to fetch data: ${error.message}`);
  }
}

// Fetch photos from Unsplash
async function fetchPhotos(destination) {
  console.log('Fetching photos for:', destination);
  
  try {
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(destination)}&per_page=12&orientation=landscape`,
      {
        headers: {
          Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`
        }
      }
    );
    
    console.log('Unsplash API response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Unsplash API error:', errorText);
      throw new Error(`Failed to fetch photos: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log('Photos data received:', data);
    return data.results;
  } catch (error) {
    console.error('Error in fetchPhotos:', error);
    throw error;
  }
}

// Fetch weather from OpenWeatherMap
async function fetchWeather(destination) {
  console.log('Fetching weather for:', destination);
  
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(destination)}&units=metric&appid=${OPENWEATHER_API_KEY}`
    );
    
    console.log('Weather API response status:', response.status);
    
    if (!response.ok) {
      const errorData = await response.json();
      console.error('Weather API error:', errorData);
      throw new Error(`Failed to fetch weather data: ${errorData.message || response.statusText}`);
    }
    
    const data = await response.json();
    console.log('Weather data received:', data);
    return data;
  } catch (error) {
    console.error('Error in fetchWeather:', error);
    throw error;
  }
}

// Show loading state
function showLoading() {
  console.log('Showing loading state');
  searchResults.innerHTML = `
    <div class="loading">
      <div class="spinner"></div>
      <p>Searching for your destination...</p>
    </div>
  `;
}

// Show error message
function showError(message) {
  console.error('Displaying error message:', message);
  searchResults.innerHTML = `
    <div class="error-message">
      <h3>Oops!</h3>
      <p>${message}</p>
    </div>
  `;
}

// Display search results
function displayResults(destination, photos, weather) {
  console.log('Displaying results for:', destination);
  console.log('Photos count:', photos.length);
  console.log('Weather condition:', weather.weather[0].main);
  
  try {
    const weatherIcon = getWeatherIcon(weather.weather[0].main);
    
    const resultsHTML = `
      <div class="results-content">
        <div class="destination-header">
          <h2>${destination}</h2>
        </div>
        
        <div class="weather-info">
          <h3>Current Weather</h3>
          <div class="weather-details">
            <div class="weather-item">
              <span class="weather-icon">${weatherIcon}</span>
              <div>
                <strong>${Math.round(weather.main.temp)}°C</strong>
                <p>Temperature</p>
              </div>
            </div>
            <div class="weather-item">
              <span class="weather-icon">💧</span>
              <div>
                <strong>${weather.main.humidity}%</strong>
                <p>Humidity</p>
              </div>
            </div>
            <div class="weather-item">
              <span class="weather-icon">💨</span>
              <div>
                <strong>${Math.round(weather.wind.speed)} m/s</strong>
                <p>Wind Speed</p>
              </div>
            </div>
            <div class="weather-item">
              <span class="weather-icon">🌡️</span>
              <div>
                <strong>${weather.weather[0].description}</strong>
                <p>Conditions</p>
              </div>
            </div>
          </div>
        </div>
        
        <div class="photos-section">
          <h3>Explore ${destination}</h3>
          ${photos.length > 0 ? `
            <div class="photos-grid">
              ${photos.map(photo => `
                <div class="photo-card">
                  <img src="${photo.urls.regular}" alt="${photo.alt_description || destination}" loading="lazy">
                  <div class="photo-overlay">
                    <p class="photo-credit">Photo by ${photo.user.name}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="no-photos">
              <p>No photos found for this destination.</p>
            </div>
          `}
        </div>
      </div>
    `;
    
    searchResults.innerHTML = resultsHTML;
    console.log('Results HTML generated and inserted successfully');
  } catch (error) {
    console.error('Error in displayResults:', error);
    console.error('Error stack:', error.stack);
    showError('Failed to display results. Please try again.');
  }
}

// Get weather icon based on condition
function getWeatherIcon(condition) {
  const icons = {
    Clear: '☀️',
    Clouds: '☁️',
    Rain: '🌧️',
    Drizzle: '🌦️',
    Thunderstorm: '⛈️',
    Snow: '❄️',
    Mist: '🌫️',
    Smoke: '🌫️',
    Haze: '🌫️',
    Dust: '🌫️',
    Fog: '🌫️',
    Sand: '🌫️',
    Ash: '🌫️',
    Squall: '💨',
    Tornado: '🌪️'
  };
  
  return icons[condition] || '🌤️';
}

// Add active state to navigation on scroll
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu a');
  
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.pageYOffset >= sectionTop - 100) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});
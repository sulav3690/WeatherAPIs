
const API_KEY = '1dbfe771cc191463fb6dfa8f5970594a'; // Replace with your actual API key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const loadingIndicator = document.getElementById('loadingIndicator');
const errorMessage = document.getElementById('errorMessage');
const weatherDisplay = document.getElementById('weatherDisplay');

// Weather display elements
const cityName = document.getElementById('cityName');
const country = document.getElementById('country');
const weatherIcon = document.getElementById('weatherIcon');
const temp = document.getElementById('temp');
const description = document.getElementById('description');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const feelsLike = document.getElementById('feelsLike');

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

// Handle search functionality
function handleSearch() {
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    
    fetchWeatherData(city);
}

// Fetch weather data from API
async function fetchWeatherData(city) {
    // Show loading indicator
    showLoading();
    
    try {
        const url = `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        console.log('Fetching:', url); // Debug log
        
        const response = await fetch(url);
        const data = await response.json();
        
        console.log('Response status:', response.status); // Debug log
        console.log('Response data:', data); // Debug log
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please check the spelling and try again.');
            } else if (response.status === 401) {
                throw new Error('Invalid API key. The API key may need activation (can take up to 2 hours) or may be incorrect. Please verify your API key at openweathermap.org');
            } else {
                throw new Error(data.message || 'Failed to fetch weather data. Please try again later.');
            }
        }
        
        displayWeatherData(data);
        
    } catch (error) {
        console.error('Error:', error); // Debug log
        showError(error.message);
    } finally {
        hideLoading();
    }
}

// Display weather data
function displayWeatherData(data) {
    // Hide error message if visible
    hideError();
    
    // Populate weather information
    cityName.textContent = data.name;
    country.textContent = data.sys.country;
    
    // Weather icon
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIcon.alt = data.weather[0].description;
    
    // Temperature
    temp.textContent = `${Math.round(data.main.temp)}°C`;
    description.textContent = data.weather[0].description;
    
    // Weather details
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${data.wind.speed} m/s`;
    feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
    
    // Show weather display
    weatherDisplay.classList.remove('hidden');
}

// Show loading indicator
function showLoading() {
    loadingIndicator.classList.remove('hidden');
    weatherDisplay.classList.add('hidden');
    hideError();
}

// Hide loading indicator
function hideLoading() {
    loadingIndicator.classList.add('hidden');
}

// Show error message
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    weatherDisplay.classList.add('hidden');
}

// Hide error message
function hideError() {
    errorMessage.classList.add('hidden');
}

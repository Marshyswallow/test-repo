document.addEventListener('DOMContentLoaded', function() {
  const cityInput = document.getElementById('city_input');
  const weatherBtn = document.getElementById('get_weather_btn');
  const weatherInfo = document.getElementById('weather_info');
  const temp = document.getElementById('temperature');
  const cityName = document.getElementById('city-name');
  const weatherDesc = document.getElementById('description');
  const errorMessage = document.getElementById('error_message');

  const apiKey = "a98c8f596f2d4fddb85178b0b4a754ae";
  
  weatherBtn.addEventListener('click', async function() {
    const city = cityInput.value.trim(); 
    if(!city) return;

    try {
      const weatherData = await fetchWeather(city);
      displayWeather(weatherData);
    } catch (error) {
      showError();
    }
  });

  async function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('Weather data not found');
    }
    
    return await response.json();
  }

  function displayWeather(data) {
    weatherInfo.classList.remove('hidden');
    errorMessage.classList.add('hidden');
    temp.textContent = `${Math.round(data.main.temp)}°C`;
    cityName.textContent = data.name;
    weatherDesc.textContent = data.weather[0].description;
  }

  function showError() {
    weatherInfo.classList.add('hidden');
    errorMessage.classList.remove('hidden');
  } 
});
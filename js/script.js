document.addEventListener("DOMContentLoaded", () => {
	console.log("script.js connected");
});


function getWeather() {
  // Fetch weather data for the city entered by the user.
  const city = document.getElementById('cityInput').value;

  const apiKey = '765dc496741eed0c2e0adde10ce7e1e4'; // replace this
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(weatherData => {
      displayWeather(weatherData);
    })
    .catch(error => {
      document.getElementById('weatherResult').innerHTML = error.message;
    });
}

function displayWeather(data) {
  // Render the weather response into the result area.
  const resultDiv = document.getElementById('weatherResult');

  const temp = data.main.temp;
  const minTemp = data.main.temp_min;
  const maxTemp = data.main.temp_max;

  const cityName = data.name;
  const condition = data.weather[0].description;

  resultDiv.innerHTML = `
    <h2>City Name:${cityName}</h2>
    <p> Temperature: ${temp}°C</p>
    <p> Min Temperature: ${minTemp}°C</p>
    <p> Max Temperature: ${maxTemp}°C</p>
    <p>☁️ Condition: ${condition}</p>
  `;
}

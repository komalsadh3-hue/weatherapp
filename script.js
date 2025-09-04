document.getElementById('get-weather-btn').addEventListener('click', checkWeather);

async function checkWeather() {
  const city = document.getElementById('city-input').value;
  const apiKey = "b552a8ca64d313cc2398069aeb2f84a9";  // Replace with your actual API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    let response = await fetch(url);
    let data = await response.json();

    console.log(data);

    if (data && data.main) {
      const temp = data.main.temp;
      const description = data.weather[0].description;
      const location = data.name;
      const humidity=data.main.humidity;
	    const wind =data.wind.speed ;

      // Update the UI with the weather information
      document.getElementById('location').textContent = `Location: ${location}`;
      document.getElementById('temperature').textContent = `Temperature: ${temp}°C`;
      document.getElementById('description').textContent = `Description: ${description}`;
	     document.getElementById('humidity').textContent=`Humidity:${humidity}%`;
	    document.getElementById('wind').textContent=`Wind:${wind}km/h`;

    } else {
      console.error('Weather data is missing or incorrect.');
      alert('Could not fetch weather data. Please try again.');
    }
  } catch (error) {
    console.error('Error fetching weather data:', error);
    alert('Error fetching weather data. Please check your internet connection or try again later.');
  }
}

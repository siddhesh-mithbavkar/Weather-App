const form = document.getElementById('weather-form');
const cityInput = document.getElementById('city-input');
const result = document.getElementById('weather-result');
const errorMsg = document.getElementById('error-message');


// Helper: Sets a gradient background on <body> depending on weather condition
function setWeatherBackground(condition) {
  let gradient;

  const desc = condition.toLowerCase();
  if (desc.includes('sun') || desc.includes('clear')) {
    gradient = 'linear-gradient(135deg, #f9d423 0%, #ff4e50 100%)'; // sunny
  } else if (desc.includes('cloud')) {
    gradient = 'linear-gradient(135deg, #8ecae6 0%, #b6ccd8 100%)'; // cloudy
  } else if (desc.includes('rain') || desc.includes('drizzle')) {
    gradient = 'linear-gradient(135deg, #396afc 0%, #2948ff 100%)'; // rainy
  } else if (desc.includes('storm') || desc.includes('thunder')) {
    gradient = 'linear-gradient(135deg, #232526 0%, #414345 100%)'; // stormy
  } else if (desc.includes('snow')) {
    gradient = 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)'; // snowy
  } else if (desc.includes('mist') || desc.includes('fog') || desc.includes('haze')) {
    gradient = 'linear-gradient(135deg, #d7d2cc 0%, #304352 100%)'; // mist/fog
  } else {
    gradient = 'linear-gradient(135deg, #63a4ff 0%, #83eaf1 100%)'; // default
  }
  document.body.style.background = gradient;
}


// Main logic, compatible with WeatherAPI via RapidAPI
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const location = cityInput.value.trim();
  result.innerHTML = '';
  errorMsg.textContent = '';
  result.classList.remove('show');
  if (!location) return;

  result.innerHTML = 'Loading...';

  try {
    const url = `https://weatherapi-com.p.rapidapi.com/current.json?q=${encodeURIComponent(location)}`;
    const options = {
      method: 'GET',
      headers: {
        'X-RapidAPI-Key': '94600af06emsh29b6c6feba5c10dp10fac4jsne3639eabd1d0', // <-- Replace with your RapidAPI key
        'X-RapidAPI-Host': 'weatherapi-com.p.rapidapi.com'
      }
    };
    const res = await fetch(url, options);
    const data = await res.json();

    if(data.error) throw new Error(data.error.message);

    const cityName = data.location.name;
    const temp = Math.round(data.current.temp_c);
    const condition = data.current.condition.text;
    const icon = `https:${data.current.condition.icon}`;

    // Animate weather card display
    result.innerHTML = `
      <h2>${cityName}</h2>
      <img src="${icon}" alt="${condition}" />
      <div>
        <strong>${temp}&#176;C</strong> – ${condition}
      </div>
    `;
    setWeatherBackground(condition);

    // Restart fadeInSlide animation
    result.classList.remove('show');
    void result.offsetWidth; // trick to restart animation
    result.classList.add('show');
    errorMsg.textContent = '';
  } catch (error) {
    result.innerHTML = '';
    errorMsg.textContent = error.message;
    // Optional: Blur/fade result card on error
    document.body.style.background = 'linear-gradient(135deg, #f85032 0%, #e73827 100%)';
  }
});

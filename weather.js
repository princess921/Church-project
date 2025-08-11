class Weather {
    constructor() {
        this.getLocation();
        setInterval(() => this.getLocation(), 3600000); // Update every hour
    }

    getLocation() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    this.fetchWeather(position.coords.latitude, position.coords.longitude);
                },
                () => {
                    // Geolocation failed, use default
                    this.fetchWeather(5.6037, -0.1870); // Default to Accra, Ghana
                }
            );
        } else {
            // Geolocation not supported, use default
            this.fetchWeather(5.6037, -0.1870); // Default to Accra, Ghana
        }
    }

    fetchWeather(lat, lon) {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

        fetch(url)
            .then(response => response.json())
            .then(data => this.updateWeather(data))
            .catch(error => console.error('Error fetching weather:', error));
    }

    updateWeather(data) {
        if (data && data.current_weather) {
            const tempC = data.current_weather.temperature;
            const tempF = Math.round((tempC * 9/5) + 32);
            const weatherCode = data.current_weather.weathercode;
            const weatherDesc = this.getWeatherDescription(weatherCode);
            const weatherIcon = this.getWeatherIcon(weatherCode);

            document.getElementById('weather-temp').textContent = `${tempF}°F / ${tempC}°C`;
            document.getElementById('weather-desc').textContent = weatherDesc;
            const iconElement = document.getElementById('weather-icon').querySelector('i');
            iconElement.className = `fas ${weatherIcon} text-xl`;
        }
    }

    getWeatherDescription(code) {
        const descriptions = {
            0: 'Clear sky',
            1: 'Mainly clear',
            2: 'Partly cloudy',
            3: 'Overcast',
            45: 'Fog',
            48: 'Depositing rime fog',
            51: 'Drizzle: Light',
            53: 'Drizzle: Moderate',
            55: 'Drizzle: Dense intensity',
            56: 'Freezing Drizzle: Light',
            57: 'Freezing Drizzle: Dense',
            61: 'Rain: Slight',
            63: 'Rain: Moderate',
            65: 'Rain: Heavy',
            66: 'Freezing Rain: Light',
            67: 'Freezing Rain: Heavy',
            71: 'Snow fall: Slight',
            73: 'Snow fall: Moderate',
            75: 'Snow fall: Heavy',
            77: 'Snow grains',
            80: 'Rain showers: Slight',
            81: 'Rain showers: Moderate',
            82: 'Rain showers: Violent',
            85: 'Snow showers: Slight',
            86: 'Snow showers: Heavy',
            95: 'Thunderstorm: Slight or moderate',
            96: 'Thunderstorm with slight hail',
            99: 'Thunderstorm with heavy hail',
        };
        return descriptions[code] || 'Unknown';
    }

    getWeatherIcon(code) {
        if (code >= 0 && code <= 1) return 'fa-sun';
        if (code >= 2 && code <= 3) return 'fa-cloud-sun';
        if (code >= 45 && code <= 48) return 'fa-smog';
        if (code >= 51 && code <= 67) return 'fa-cloud-rain';
        if (code >= 71 && code <= 77) return 'fa-snowflake';
        if (code >= 80 && code <= 86) return 'fa-cloud-showers-heavy';
        if (code >= 95 && code <= 99) return 'fa-bolt';
        return 'fa-question-circle';
    }
}
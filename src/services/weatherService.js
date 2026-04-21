const axios = require("axios");

class WeatherService {
  constructor() {
    this.apiKey = process.env.WEATHER_API_KEY;
    this.apiUrl = process.env.WEATHER_API_URL;
  }

  async getCurrentWeather(city) {
    try {
      const response = await axios.get(`${this.apiUrl}/weather`, {
        params: {
          q: city,
          appid: this.apiKey,
          units: "metric",
        },
      });

      return this.formatWeatherData(response.data);
    } catch (error) {
      if (error.response && error.response.status === 404) {
        throw new Error("City not found");
      }
      throw new Error("Failed to fetch weather data");
    }
  }

  async getCurrentWeatherByCoords(lat, lon) {
    try {
      const response = await axios.get(`${this.apiUrl}/weather`, {
        params: {
          lat: lat,
          lon: lon,
          appid: this.apiKey,
          units: "metric",
        },
      });

      return this.formatWeatherData(response.data);
    } catch (error) {
      throw new Error("Failed to fetch weather data");
    }
  }

  async getForecast(city, days = 5) {
    try {
      const response = await axios.get(`${this.apiUrl}/forecast`, {
        params: {
          q: city,
          appid: this.apiKey,
          units: "metric",
          cnt: days * 8, // 8 data points per day (3-hour intervals)
        },
      });

      return this.formatForecastData(response.data);
    } catch (error) {
      if (error.response && error.response.status === 404) {
        throw new Error("City not found");
      }
      throw new Error("Failed to fetch weather data");
    }
  }

  formatWeatherData(data) {
    return {
      city: data.name,
      country: data.sys.country,
      coordinates: {
        lat: data.coord.lat,
        lon: data.coord.lon,
      },
      temperature: {
        current: Math.round(data.main.temp),
        feels_like: Math.round(data.main.feels_like),
        min: Math.round(data.main.temp_min),
        max: Math.round(data.main.temp_max),
      },
      weather: {
        main: data.weather[0].main,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
      },
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      wind: {
        speed: data.wind.speed,
        direction: data.wind.deg,
      },
      visibility: data.visibility,
      clouds: data.clouds.all,
      sunrise: new Date(data.sys.sunrise * 1000).toISOString(),
      sunset: new Date(data.sys.sunset * 1000).toISOString(),
      timestamp: new Date(data.dt * 1000).toISOString(),
    };
  }

  formatForecastData(data) {
    return {
      city: data.city.name,
      country: data.city.country,
      coordinates: {
        lat: data.city.coord.lat,
        lon: data.city.coord.lon,
      },
      forecast: data.list.map((item) => ({
        timestamp: new Date(item.dt * 1000).toISOString(),
        temperature: {
          current: Math.round(item.main.temp),
          feels_like: Math.round(item.main.feels_like),
          min: Math.round(item.main.temp_min),
          max: Math.round(item.main.temp_max),
        },
        weather: {
          main: item.weather[0].main,
          description: item.weather[0].description,
          icon: item.weather[0].icon,
        },
        humidity: item.main.humidity,
        wind: {
          speed: item.wind.speed,
          direction: item.wind.deg,
        },
        clouds: item.clouds.all,
        pop: item.pop * 100, // Probability of precipitation
      })),
    };
  }
}

module.exports = new WeatherService();
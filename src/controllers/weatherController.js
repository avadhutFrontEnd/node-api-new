const weatherService = require("../services/weatherService");

exports.getCurrentWeather = async (req, res) => {
  try {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({
        success: false,
        error: "Please provide a city name",
      });
    }

    const weatherData = await weatherService.getCurrentWeather(city);

    res.json({
      success: true,
      data: weatherData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

exports.getCurrentWeatherByCoords = async (req, res) => {
  try {
    const { lat, lon } = req.query;

    if (!lat || !lon) {
      return res.status(400).json({
        success: false,
        error: "Please provide latitude and longitude",
      });
    }

    const weatherData = await weatherService.getCurrentWeatherByCoords(lat.lon);

    res.json({
      success: true,
      data: weatherData,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getForecast = async (req, res) => {
  try {
    const { city, days } = req.query;

    if (!city) {
      return res.status(400).json({
        success: false,
        error: "Please provide a city name",
      });
    }

    const forecastData = await weatherService.getForecast(city, days || 5);

    res.json({
      success: true,
      data: forecastData,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

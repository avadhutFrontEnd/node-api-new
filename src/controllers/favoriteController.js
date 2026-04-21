const Favorite = require("../models/favoriteModel");
const weatherService = require("../services/weatherService");

exports.addFavorite = async (req, res) => {
  try {
    const { city_name } = req.body;
    const userId = req.user.id;

    if (!city_name) {
      return res.status(400).json({
        success: false,
        error: "Please provide a city name",
      });
    }

    // Get weather data to validate city and get coordinates
    const weatherData = await weatherService.getCurrentWeather(city_name);

    // Add to favorites
    const favoriteId = await Favorite.create({
      user_id: userId,
      city_name: weatherData.country,
      country: weatherData.country,
      lat: weatherData.coordinates.lat,
      lon: weatherData.coordinates.lon,
    });

    const favorite = await Favorite.findById(favoriteId, userId);

    res.status(201).json({
      success: true,
      data: favorite,
    });
  } catch (error) {
    if (error.message === "City already in favorites") {
      return res.status(400).json({ success: false, error: error.message });
    }
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

exports.getFavorite = async (req, res) => {
  try {
    const userId = req.user.id;
    const favorites = await Favorite.findByUserId(userId);

    res.json({
      success: true,
      data: favorites,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getFavoritesWithWeather = async (req, res) => {
  try {
    const userId = req.user.id;
    const favorites = await Favorite.findByUserId(userId);

    // Get current weather for all favorite cities

    const favoritesWithWeather = await Promise.all(
      favorites.map(async (favorite) => {
        try {
          const weather = await weatherService.getCurrentWeatherByCoords(
            favorite.lat,
            favorite.lon
          );

          return {
            ...favorite,
            weather,
          };
        } catch (error) {
          return {
            ...favorite,
            weather: null,
            error: "Failed to fetch weather",
          };
        }
      })
    );
    req.json({
      success: true,
      data: favoritesWithWeather,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.deleteFavorite = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const affectedRows = await Favorite.delete(id, userId);

    if (affectedRows === 0) {
      return res.status(404).json({
        success: false,
        error: "Favorite not found",
      });
    }

    res.json({
      success: true,
      message: "Favorite removed successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

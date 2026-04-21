const express = require("express");
const router = express.Router();
const weatherController = require("../controllers/weatherController");
const authMiddleware = require("../middleware/authMiddleware");
const { route } = require("./todoRoutes");

router.get("/current", authMiddleware, weatherController.getCurrentWeather);
router.get(
  "/coords",
  authMiddleware,
  weatherController.getCurrentWeatherByCoords
);
router.get("/forecast", authMiddleware, weatherController.getForecast);

module.exports = router;

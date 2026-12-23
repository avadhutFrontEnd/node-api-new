const db = require("../config/weather_database");

class Favorite {
  static async create(favoriteData) {
    const { user_id, city_name, country, lat, lon } = favoriteData;

    try {
      const [result] = await db.query(
        "INSERT INTO favorite_cities (user_id, city_name, country,  lat, lon) VALUES (?, ?, ?, ?, ?)",
        [user_id, city_name, country, lat, lon]
      );

      return result.insertId;
    } catch (error) {
      if (error.code === "ER_DUP_ENTRY") {
        throw new Error("City already in favorites");
      }
      throw error;
    }
  }

  static async findByUserId(userId) {
    const [rows] = await db.query(
      "SELECT * FROM favorite_cities WHERE user_id = ? ORDER BY created_at DESC",
      [userId]
    );

    return rows;
  }

  static async findById(id, userId) {
    const [rows] = await db.query(
      "SELECT * FROM favorite_cities WHERE id = ? AND user_id = ?",
      [id, userId]
    );
    return rows[0];
  }
  
  static async delete(id, userId) {
    const [result] = await db.query(
      "DELETE FROM favorite_cities WHERE id = ? AND user_id = ?",
      [id, userId]
    );
    return result.affectedRows;
  }

  static async deleteByCity(cityName, userId) {
    const [result] = await db.query(
      "DELETE FROM favorite_cities WHERE city_name = ? AND user_id = ?",
      [cityName, userId]
    );
    return result.affectedRows;
  }
}

module.exports = Favorite;


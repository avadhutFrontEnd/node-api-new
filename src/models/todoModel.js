const db = require("../config/database");

class Todo {
  static async findAll() {
    const [rows] = await db.query(
      "SELECT * FROM todos ORDER BY created_at DESC"
    );

    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query("SELECT * FROM todos WHERE id = ?", [id]);
    return rows[0];
  }

  static async create(todoData) {
    const { title, description, status, priority } = todoData;
    const [result] = await db.query(
      "INSERT INTO todos (title, description, status, priority) VALUES(?, ?, ?, ?)",
      [title, description, status || "pending", priority || "medium"]
    );

    return result.insertId;
  }

  static async update(id, todoData) {
    const { title, description, status, priority } = todoData;
    const [result] = await db.query(
      "UPDATE todos SET title = ?,  description = ?, status = ?, priority = ? WHERE id = ?",
      [title, description, status, priority, id]
    );

    return result.affectedRows;
  }

  static async delete(id) {
    const [result] = await db.query("DELETE FROM todos WHERE id = ?", [id]);

    return result.affectedRows;
  }

  static async findByStatus(status) {
    cosnt[rows] = await db.query(
      "SELECT * FROM todos WHEER status = ? ORDER BY created_at DESC",
      [status]
    );

    return rows;
  }
}

module.exports = Todo;
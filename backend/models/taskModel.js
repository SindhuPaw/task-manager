const db = require('../config/db');

const Task = {
  getAll: (callback) => {
    db.query('SELECT * FROM tasks', callback);
  },
  getById: (id, callback) => {
    db.query('SELECT * FROM tasks WHERE id = ?', [id], callback);
  },
  addTask: (newTask, callback) => {
    const { task_name, description, status } = newTask;
    db.query(
      'INSERT INTO tasks (task_name, description, status) VALUES (?, ?, ?)',
      [task_name, description, status],
      (error, results) => {
        if (error) {
          return callback(error, null);
        }
        // Mengembalikan ID dari task yang baru saja dibuat
        callback(null, { id: results.insertId, ...newTask });
      }
    );
  },
  updateTask: (taskId, updatedTask, callback) => {
    const { task_name, description, status } = updatedTask;
    db.query(
      'UPDATE tasks SET task_name = ?, description = ?, status = ? WHERE id = ?',
      [task_name, description, status, taskId],
      (error, results) => {
        if (error) {
          return callback(error, null);
        }
        callback(null, { id: taskId, ...updatedTask });
      }
    );
  },
  deleteTask: (taskId, callback) => {
    db.query('DELETE FROM tasks WHERE id = ?', [taskId], (error, results) => {
      if (error) {
        return callback(error, null);
      }
      callback(null, results);
    });
  },
};

module.exports = Task;
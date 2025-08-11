const Task = require('../models/taskModel');

exports.getAllTasks = (req, res) => {
  Task.getAll((err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(results);
    }
  });
};

// 2. getTaskById: Mengambil satu tugas berdasarkan ID
exports.getTaskById = async (req, res) => {
    try {
        const { id } = req.params; // Mengambil ID dari parameter URL
        const task = await Task.findById(id); // Mencari tugas berdasarkan ID

        if (!task) {
            return res.status(404).json({ message: 'Task not found' }); // Jika tugas tidak ditemukan, kirim status 404 (Not Found)
        }

        res.status(200).json(task); // Jika ditemukan, kirimkan respons
    } catch (err) {
        console.error('Error in getTaskById:', err);
        res.status(500).json({ message: 'Server error' });
    }
};

// 3. createTask: Membuat tugas baru
exports.addTask = (req, res) => {
  // Data dari request body (frontend)
  const newTask = req.body;
  
  Task.addTask(newTask, (err, task) => {
    if (err) {
      res.status(500).send({
        message: err.message || 'Terjadi kesalahan saat menambah tugas.'
      });
    } else {
      res.status(201).json(task); // Mengirimkan task yang baru saja ditambahkan dengan status 201 Created
    }
  });
};

// 4. updateTask: Memperbarui tugas berdasarkan ID
exports.updateTask = (req, res) => {
  const { id } = req.params;
  const updatedTask = req.body;

  Task.updateTask(id, updatedTask, (err, task) => {
    if (err) {
      res.status(500).send({
        message: err.message || `Terjadi kesalahan saat memperbarui tugas dengan id=${id}.`
      });
    } else {
      res.status(200).json(task);
    }
  });
};

// 5. deleteTask: Menghapus tugas berdasarkan ID
exports.deleteTask = (req, res) => {
  const { id } = req.params; // Mengambil ID dari URL

  Task.deleteTask(id, (err, result) => {
    if (err) {
      res.status(500).send({
        message: err.message || `Terjadi kesalahan saat menghapus tugas dengan id=${id}.`
      });
    } else if (result.affectedRows === 0) {
      res.status(404).send({
        message: `Tidak dapat menghapus tugas dengan id=${id}. Tugas tidak ditemukan.`
      });
    } else {
      res.status(200).send({
        message: 'Tugas berhasil dihapus!'
      });
    }
  });
};
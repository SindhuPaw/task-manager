import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [newTaskName, setNewTaskName] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [editingTask, setEditingTask] = useState(null); 
  const [updatedTaskName, setUpdatedTaskName] = useState('');
  const [updatedDescription, setUpdatedDescription] = useState('');


// Fungsi untuk mengambil data tugas dari API
const fetchTasks = async () => {
  try {
    const response = await axios.get('http://localhost:3001/tasks');
    setTasks(response.data);
  } catch (error) {
    console.error('Error fetching tasks:', error);
  }
};

// Fungsi untuk menangani penambahan tugas baru
  const handleAddTask = async (e) => {
    e.preventDefault(); // Mencegah reload halaman
    try {
      const newTask = {
        task_name: newTaskName,
        description: newDescription,
        status: 'pending' // Status default saat membuat tugas baru
      };
      
      const response = await axios.post('http://localhost:3001/tasks', newTask);
      
      // Menambahkan tugas baru ke state 'tasks' tanpa perlu me-reload halaman
      setTasks([...tasks, response.data]);
      
      // Mengosongkan input form setelah berhasil
      setNewTaskName('');
      setNewDescription('');

    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

const handleDeleteTask = async (taskId) => {
    try {
      await axios.delete(`http://localhost:3001/tasks/${taskId}`);

      // Memperbarui state 'tasks' dengan menghapus tugas yang relevan
      setTasks(tasks.filter(task => task.id !== taskId));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

const handleEditClick = (task) => {
    setEditingTask(task.id);
    setUpdatedTaskName(task.task_name);
    setUpdatedDescription(task.description);
  };

  const handleUpdateTask = async (e) => {
    e.preventDefault();
    try {
      const updatedTask = {
        task_name: updatedTaskName,
        description: updatedDescription,
        status: 'pending' 
      };
      const response = await axios.put(`http://localhost:3001/tasks/${editingTask}`, updatedTask);
      
      setTasks(tasks.map(task => 
        task.id === editingTask ? { ...task, ...response.data } : task
      ));
      
      setEditingTask(null);
      setUpdatedTaskName('');
      setUpdatedDescription('');
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="task-list-container">
      {/* Formulir untuk Menambah Tugas Baru */}
      <h2>Tambah Tugas Baru</h2>
      <form onSubmit={handleAddTask}>
        <input
          type="text"
          value={newTaskName}
          onChange={(e) => setNewTaskName(e.target.value)}
          placeholder="Nama Tugas"
          required
        />
        <input
          type="text"
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
          placeholder="Deskripsi Tugas"
          required
        />
        <button type="submit">Tambah</button>
      </form>
      
      <h2>Daftar Tugas</h2>
      <ul className="task-list">
        {tasks.map(task => (
          <li key={task.id} className="task-item">
            <div className="task-info">
              <h3>{task.task_name}</h3>
              <p>{task.description}</p>
            </div>
            <div className="task-actions">
              <button className="edit-button" onClick={() => handleEditClick(task)}>Edit</button>
              <button className="delete-button" onClick={() => handleDeleteTask(task.id)}>Hapus</button>
            </div>
          </li>
        ))}
      </ul>
      
      {/* Pop-up Form Update Task */}
      {editingTask && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <h2>Update Task</h2>
            <form onSubmit={handleUpdateTask} className="update-form">
              <input
                type="text"
                value={updatedTaskName}
                onChange={(e) => setUpdatedTaskName(e.target.value)}
                required
              />
              <input
                type="text"
                value={updatedDescription}
                onChange={(e) => setUpdatedDescription(e.target.value)}
                required
              />
              <button type="submit">Simpan</button>
              <button type="button" onClick={() => setEditingTask(null)}>Batal</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskList;
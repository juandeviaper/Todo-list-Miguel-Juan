const db = require('../config/database');

// Obtener todos los todos
const getAllTodos = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM todo ORDER BY id DESC');
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener todos:', error);
    res.status(500).json({ message: 'Error al obtener las tareas' });
  }
};

// Obtener un todo por ID
const getTodoById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM todo WHERE id = ?', [req.params.id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Tarea no encontrada' });
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error('Error al obtener todo:', error);
    res.status(500).json({ message: 'Error al obtener la tarea' });
  }
};

// Crear un nuevo todo
const createTodo = async (req, res) => {
  try {
    const { title, description } = req.body;
    
    if (!title || title.trim() === '') {
      return res.status(400).json({ message: 'El título es requerido' });
    }
    
    const [result] = await db.query(
      'INSERT INTO todo (title, description, completed) VALUES (?, ?, false)',
      [title, description || null]
    );
    
    const [newTodo] = await db.query('SELECT * FROM todo WHERE id = ?', [result.insertId]);
    
    res.status(201).json(newTodo[0]);
  } catch (error) {
    console.error('Error al crear todo:', error);
    res.status(500).json({ message: 'Error al crear la tarea' });
  }
};

// Actualizar un todo
const updateTodo = async (req, res) => {
  try {
    const { title, description, completed } = req.body;
    const { id } = req.params;
    
    const [rows] = await db.query('SELECT * FROM todo WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Tarea no encontrada' });
    }
    
    await db.query(
      'UPDATE todo SET title = ?, description = ?, completed = ? WHERE id = ?',
      [
        title !== undefined ? title : rows[0].title,
        description !== undefined ? description : rows[0].description,
        completed !== undefined ? completed : rows[0].completed,
        id
      ]
    );
    
    const [updatedTodo] = await db.query('SELECT * FROM todo WHERE id = ?', [id]);
    
    res.json(updatedTodo[0]);
  } catch (error) {
    console.error('Error al actualizar todo:', error);
    res.status(500).json({ message: 'Error al actualizar la tarea' });
  }
};

// Toggle completed status
const toggleTodo = async (req, res) => {
  try {
    const { id } = req.params;
    
    const [rows] = await db.query('SELECT * FROM todo WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Tarea no encontrada' });
    }
    
    await db.query(
      'UPDATE todo SET completed = ? WHERE id = ?',
      [!rows[0].completed, id]
    );
    
    const [updatedTodo] = await db.query('SELECT * FROM todo WHERE id = ?', [id]);
    
    res.json(updatedTodo[0]);
  } catch (error) {
    console.error('Error al cambiar estado:', error);
    res.status(500).json({ message: 'Error al cambiar el estado' });
  }
};

// Eliminar un todo
const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    
    const [rows] = await db.query('SELECT * FROM todo WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Tarea no encontrada' });
    }
    
    await db.query('DELETE FROM todo WHERE id = ?', [id]);
    
    res.json({ message: 'Tarea eliminada exitosamente' });
  } catch (error) {
    console.error('Error al eliminar todo:', error);
    res.status(500).json({ message: 'Error al eliminar la tarea' });
  }
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  toggleTodo,
  deleteTodo
};

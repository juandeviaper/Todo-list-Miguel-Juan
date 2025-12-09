-- Crear base de datos
CREATE DATABASE IF NOT EXISTS todolist_db;

-- Usar la base de datos
USE todolist_db;

-- Crear tabla de todos
CREATE TABLE IF NOT EXISTS todos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insertar datos de ejemplo (opcional)
INSERT INTO todos (title, description, completed) VALUES
('Aprender React', 'Completar el curso de React y hacer proyectos', false),
('Configurar Backend', 'Configurar Node.js con Express y MySQL', true),
('Desplegar en Railway', 'Subir el backend y la base de datos a Railway', false);

// Import required modules
const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

// Create express app
const app = express();
const PORT = 3000;

// ========== MULTER SETUP ==========

// Configure where uploaded files are saved and how they are named
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Save files inside the 'uploads' folder
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    // Use timestamp + original name to avoid file name conflicts
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

// Only allow image and document file types
const fileFilter = function (req, file, cb) {
  const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|txt/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname || mimetype) {
    cb(null, true); // Accept file
  } else {
    cb(new Error('Only images and documents are allowed!'), false); // Reject file
  }
};

// Create multer instance with storage config and 5MB size limit
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB limit
  fileFilter: fileFilter
});

// ========== MIDDLEWARE ==========

// Parse JSON bodies (for non-file requests)
app.use(express.json());

// Serve static files (HTML, CSS, JS) from current folder
app.use(express.static('.'));

// Serve uploaded files from /uploads URL path
app.use('/uploads', express.static('uploads'));

// ========== HELPER FUNCTIONS ==========

// Read todos from JSON file
function getTodos() {
  try {
    const data = fs.readFileSync('todos.json', 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// Write todos to JSON file
function saveTodos(todos) {
  fs.writeFileSync('todos.json', JSON.stringify(todos, null, 2));
}

// ========== API ROUTES ==========

// GET - Get all todos
app.get('/todos', (req, res) => {
  const todos = getTodos();
  res.json(todos);
});

// POST - Create new todo (with optional file upload)
// upload.single('file') tells multer to look for a field named 'file'
app.post('/todos', upload.single('file'), (req, res) => {
  // Check if title is provided
  if (!req.body.title) {
    // If a file was uploaded but title is missing, delete the uploaded file
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.status(400).json({ error: 'Title is required' });
  }

  // Read existing todos
  const todos = getTodos();

  // Build new todo object
  const newTodo = {
    id: Date.now().toString(),
    title: req.body.title,
    description: req.body.description || '',
    // If a file was uploaded, store its path and original name
    file: req.file
      ? {
          originalName: req.file.originalname,
          filename: req.file.filename,
          path: '/uploads/' + req.file.filename,
          size: req.file.size
        }
      : null
  };

  // Add to array and save to file
  todos.push(newTodo);
  saveTodos(todos);

  res.status(201).json(newTodo);
});

// DELETE - Delete a todo and its uploaded file
app.delete('/todos/:id', (req, res) => {
  const todos = getTodos();
  const todo = todos.find(t => t.id === req.params.id);

  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  // If this todo had an uploaded file, delete it from disk too
  if (todo.file && todo.file.filename) {
    const filePath = path.join('uploads', todo.file.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }

  // Remove todo from list and save
  const updatedTodos = todos.filter(t => t.id !== req.params.id);
  saveTodos(updatedTodos);

  res.json({ message: 'Todo deleted' });
});

// ========== ERROR HANDLING ==========

// Handle multer errors (e.g., file too large, wrong type)
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large. Max size is 5MB.' });
    }
    return res.status(400).json({ error: err.message });
  } else if (err) {
    return res.status(400).json({ error: err.message });
  }
  next();
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

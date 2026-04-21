# 📝 Todo App with File Upload

A simple yet functional Todo application backend built with Node.js, Express.js, and Multer. This is a beginner-to-intermediate level student project demonstrating basic backend concepts.

## 🎯 Features

- ✅ **Create Todos** - Add todos with title, description, and optional file upload
- 📂 **File Upload** - Upload images (JPG, PNG, GIF) and documents (PDF, DOC) using Multer
- 🔍 **View Todos** - Retrieve all todos or a specific todo
- ✏️ **Update Todos** - Modify existing todo title and description
- 🗑️ **Delete Todos** - Remove todos and their associated files
- 💾 **Persistent Storage** - Save todos in a JSON file (no database)
- 🎨 **Simple Frontend** - Included HTML/CSS/JavaScript frontend for testing

## 🛠️ Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Multer** - File upload middleware
- **JSON** - Data storage (simple file-based)

## 📁 Project Structure

```
Todo-With-Multer/
├── index.js              # Main server file with all routes
├── index.html            # Frontend interface (open in browser)
├── todos.json            # Data file - todos stored in JSON
├── package.json          # Dependencies and project metadata
├── README.md             # This file
├── .gitignore            # Git ignore file
├── uploads/              # Folder for uploaded files
└── .git/                 # Git repository
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v12 or higher)
- npm (comes with Node.js)

### Installation & Running

1. **Navigate to project folder:**
   ```bash
   cd Todo-With-Multer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open in browser:**
   - Open `http://localhost:3000` in your web browser
   - You'll see the Todo app interface

5. **To stop the server:**
   - Press `Ctrl + C` in the terminal

## 📚 API Routes

### GET /todos
Retrieve all todos
```bash
curl http://localhost:3000/todos
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "1234567890",
      "title": "Buy groceries",
      "description": "Milk, eggs, bread",
      "file": null,
      "createdAt": "2024-04-21T10:30:00.000Z",
      "updatedAt": "2024-04-21T10:30:00.000Z"
    }
  ]
}
```

### GET /todos/:id
Retrieve a specific todo by ID
```bash
curl http://localhost:3000/todos/1234567890
```

### POST /todos
Create a new todo with optional file upload
```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"My Todo","description":"Description here"}'
```

**With file upload (using form-data):**
```bash
curl -X POST http://localhost:3000/todos \
  -F "title=My Todo" \
  -F "description=Description here" \
  -F "file=@path/to/file.pdf"
```

**Response:**
```json
{
  "success": true,
  "message": "Todo created successfully",
  "data": {
    "id": "1234567890",
    "title": "My Todo",
    "description": "Description here",
    "file": {
      "filename": "1234567890-123456.pdf",
      "path": "/uploads/1234567890-123456.pdf",
      "originalName": "document.pdf",
      "size": 102400
    },
    "createdAt": "2024-04-21T10:30:00.000Z",
    "updatedAt": "2024-04-21T10:30:00.000Z"
  }
}
```

### PUT /todos/:id
Update a todo
```bash
curl -X PUT http://localhost:3000/todos/1234567890 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated Title","description":"Updated description"}'
```

### DELETE /todos/:id
Delete a todo (also deletes associated file)
```bash
curl -X DELETE http://localhost:3000/todos/1234567890
```

## 🎓 Code Structure & Concepts

### Middleware Setup
```javascript
app.use(express.json());           // Parse JSON bodies
app.use(express.static('public')); // Serve static files
app.use('/uploads', express.static('uploads')); // Serve uploaded files
```

### Multer Configuration
- **Storage**: Files stored in `uploads/` folder with unique names
- **File Filter**: Only allows images (JPEG, PNG, GIF) and documents (PDF, DOC)
- **Size Limit**: Maximum 10MB per file

### Data Storage
- Todos are stored in `data/todos.json`
- Uses simple file-based storage (no database needed)
- JSON file is automatically created on first run

### Error Handling
- Validation for required fields (title)
- File upload error handling
- Automatic file deletion on upload failure
- Try-catch blocks for database operations

## 🔍 Testing the API

### Using the Web Interface
1. Open http://localhost:3000 in your browser
2. Fill in the form and click "Create Todo"
3. Your todos will appear below
4. Click "Delete" to remove a todo

### Using cURL (Command Line)

**Create a todo:**
```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Study Node.js","description":"Learn Express and Multer"}'
```

**Get all todos:**
```bash
curl http://localhost:3000/todos
```

**Delete a todo (replace ID):**
```bash
curl -X DELETE http://localhost:3000/todos/1234567890
```

### Using Postman
1. Install Postman
2. Create POST request to `http://localhost:3000/todos`
3. Set body type to "form-data"
4. Add fields:
   - `title` (text)
   - `description` (text)
   - `file` (file)
5. Click "Send"

## 📝 Validation & Error Handling

- **Title Required**: Cannot create or update todo without a title
- **File Validation**: Only specific file types allowed
- **File Size**: Maximum 10MB per file
- **File Cleanup**: Uploaded files are deleted when todo is deleted
- **Error Responses**: All errors return meaningful JSON responses

## 🗂️ Data Storage Format

Todos are stored in `todos.json` as a JSON array:

```json
[
  {
    "id": "1234567890",
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "file": {
      "filename": "1234567890.jpg",
      "path": "/uploads/1234567890.jpg",
      "originalName": "shopping.jpg"
    }
  }
]
```

## 🐛 Troubleshooting

### Port 3000 already in use
Change the port in `index.js`:
```javascript
const PORT = 3001; // Change to a different port
```

### Permission denied when uploading files
- Ensure `uploads/` folder has write permissions
- Try deleting the `uploads/` folder and restart the app

### Cannot find module 'express'
Run `npm install` to install dependencies

### Files aren't being saved
- Check that `uploads/` folder exists
- Check file permissions on the uploads folder

## 📖 Learning Objectives

This project demonstrates:
- Creating a REST API with Express
- Handling file uploads with Multer
- File system operations (fs module)
- JSON file-based data storage
- Middleware concepts
- Error handling and validation
- RESTful API design principles
- Frontend-Backend communication

## 📄 License

This project is free to use for educational purposes.

## 👨‍💻 Author

Created as a student project to learn Node.js, Express, and Multer.

---

**Enjoy building! Happy coding! 🚀**
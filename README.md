# 📝 Blog Platform

A full-stack blog application built with React, Node.js, Express, and MongoDB. Create, edit, delete, and share blog posts with image upload support and advanced filtering capabilities.

---

## ✨ Features

- **Post Management**: Create, edit, delete, and view blog posts
- **Local Image Upload**: Upload images directly from your computer
- **Rich Filtering**: Search and filter posts by title, content, and category
- **Live Preview**: See changes in real-time while editing
- **Responsive Design**: Fully functional on desktop and mobile devices
- **Multi-page Navigation**: Seamless routing with React Router
- **Modern UI**: Clean and intuitive user interface
- **Data Persistence**: All posts and images stored permanently

---

## 🛠️ Tech Stack

| Component | Technology |
|-----------|-----------|
| **Frontend** | React 18 + Vite + React Router |
| **Backend** | Node.js + Express.js |
| **Database** | MongoDB + Mongoose |
| **File Upload** | Multer |
| **Styling** | CSS3 |

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use MongoDB Atlas
- **Git** (optional, for cloning the repo)

---

## 🚀 Getting Started

### Quick Start (Windows Batch Script)

Simply run the automated startup script:

```bash
run-project.bat
```

This will:
1. Start the backend server on `http://localhost:5000`
2. Start the frontend development server on `http://localhost:5173`
3. Automatically open the app in your default browser

---

### Manual Installation

#### 1. Clone the Repository (Optional)
```bash
git clone <repository-url>
cd blog-platform
```

#### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/blog_platform
CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

Expected output: `Server running on port 5000`

#### 3. Install Frontend Dependencies

In a new terminal, navigate to the frontend folder:

```bash
cd frontend
npm install
```

Start the development server:

```bash
npm run dev
```

The app will open at `http://localhost:5173`

---

## 📁 Project Structure

```
blog-platform/
├── backend/
│   ├── models/
│   │   └── Post.js           # MongoDB schema for posts
│   ├── routes/
│   │   └── postRoutes.js      # API endpoints
│   ├── uploads/               # Uploaded images directory
│   ├── server.js              # Express server entry point
│   ├── package.json           # Backend dependencies
│   └── .env                   # Environment variables (local)
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── postsApi.js    # API client functions
│   │   ├── components/        # Reusable React components
│   │   ├── context/           # React context (state management)
│   │   ├── hooks/             # Custom React hooks
│   │   ├── pages/             # Page components
│   │   ├── utils/             # Helper functions
│   │   ├── App.jsx            # Main app component
│   │   ├── main.jsx           # React entry point
│   │   └── styles.css         # Global styles
│   ├── index.html             # HTML entry point
│   ├── package.json           # Frontend dependencies
│   ├── vite.config.js         # Vite configuration
│   └── .gitignore
│
├── README.md                  # This file
└── run-project.bat            # Windows startup script
```

---

## 🖼️ How Image Upload Works

The blog platform uses a multi-step process to handle image uploads:

1. **User Selection**: User selects an image file from the blog post form
2. **FormData Transmission**: React wraps the image in `FormData` and sends it to the backend
3. **Server Processing**: Express + Multer middleware processes and stores the image in `backend/uploads/`
4. **Database Storage**: MongoDB saves the image file path with the post data
5. **Display**: Frontend fetches the image path and displays it alongside the post content

**Image Storage Location**: `backend/uploads/` - All uploaded images are stored here

---

## 🌐 API Endpoints

The backend provides the following RESTful endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/posts` | Fetch all posts |
| GET | `/api/posts/:id` | Fetch a specific post |
| POST | `/api/posts` | Create a new post (with image upload) |
| PUT | `/api/posts/:id` | Update an existing post |
| DELETE | `/api/posts/:id` | Delete a post |

---

## 🔧 Available Scripts

### Backend

```bash
# Development server with auto-reload
npm run dev

# Production server
npm start
```

### Frontend

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📖 Usage Guide

### Creating a Post

1. Click "New Post" button
2. Fill in the title and content
3. Upload an image (optional)
4. Click "Publish"

### Editing a Post

1. Navigate to the post
2. Click "Edit"
3. Modify the content or image
4. Click "Save Changes"

### Deleting a Post

1. Navigate to the post
2. Click "Delete"
3. Confirm the deletion

### Searching & Filtering

Use the search bar to find posts by title, content, or category

---

## 🔗 MongoDB Setup

### Local MongoDB

1. Install MongoDB Community Edition
2. Start MongoDB service:
   ```bash
   mongod
   ```
3. MongoDB will be available at `mongodb://127.0.0.1:27017`

### MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster and get your connection string
3. Update `.env`:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/blog_platform
   ```

---

## 🐛 Troubleshooting

### Backend won't start
- Ensure MongoDB is running
- Check if port 5000 is available
- Verify `.env` file exists and has correct values
- Check for typos in `MONGODB_URI`

### Frontend won't connect to backend
- Ensure backend is running on port 5000
- Verify `CLIENT_URL` in backend `.env` matches frontend URL
- Check browser console for CORS errors
- Clear browser cache and try again

### Images not uploading
- Ensure `backend/uploads/` folder exists
- Check file size limits (default 5MB)
- Verify file is in image format (jpg, png, gif, webp)

### Port already in use
- Backend (5000): `netstat -ano | findstr :5000`
- Frontend (5173): `netstat -ano | findstr :5173`

---

## 📦 Dependencies

### Backend
- **express**: Web framework
- **mongoose**: MongoDB object modeling
- **multer**: File upload middleware
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variable management
- **nodemon**: Auto-reload in development

### Frontend
- **react**: UI library
- **react-dom**: React DOM rendering
- **react-router-dom**: Client-side routing
- **vite**: Build tool and dev server

---

## 🎯 Future Enhancements

- [ ] User authentication and authorization
- [ ] Comments section on posts
- [ ] Post categories and tags
- [ ] Dark mode theme
- [ ] Post scheduling
- [ ] Export posts as PDF
- [ ] Social media sharing
- [ ] Analytics dashboard

---

## 📝 License

This project is open source and available under the MIT License.

---

## 🤝 Contributing

Contributions are welcome! Feel free to submit pull requests or open issues for bugs and feature requests.

---

## 📧 Support

For questions or support, please reach out or open an issue on the repository.

---

**Happy Blogging! 🚀**

### Frontend
Open a second terminal:

```bat
cd frontend
npm install
npm run dev
```

Open the app in the browser at:

```txt
http://localhost:5173
```

The backend API runs at:

```txt
http://localhost:5000
```

Uploaded images are served from:

```txt
http://localhost:5000/uploads/<filename>
```

## Important note
This version uses **local file upload** instead of image URLs. Images are stored on your computer inside the backend project folder while the server is running.

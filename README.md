# Simple Image Uploader

![Project Status](https://img.shields.io/badge/status-completed-brightgreen)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB)
![Node](https://img.shields.io/badge/Node.js-18.x-339933)
![Express](https://img.shields.io/badge/Express-4.18.x-000000)

A full-stack image upload application with drag-and-drop functionality built using React and Node.js.  
This project demonstrates secure file handling, RESTful API design, and responsive UI implementation.

Built as part of devChallenges.io (Mid-level project).

---

## 📸 Preview

<!-- Add screenshots or GIF here -->
<!-- Example:
![App Screenshot](./assets/screenshot.png)
-->

---

## ✨ Features

### 📤 Image Upload
- Drag and drop interface
- Browse files to select
- Single image upload at a time
- Support for JPG, PNG, and GIF formats
- Maximum file size: 2MB

### 🖼️ Image Management
- View uploaded images
- Copy image URL (Share button)
- Download images directly
- Upload new images

### 🎨 User Experience
- Loading indicators during upload
- Dark/Light theme toggle
- Fully responsive design
- User-friendly error handling

### 🔧 Technical Features
- File type validation (client & server)
- File size validation (client & server)
- Unique filename generation
- Secure file handling
- RESTful API architecture

---

## 🛠️ Tech Stack

### Frontend
- React 19
- Vite
- React Dropzone
- Axios
- CSS3

### Backend
- Node.js
- Express.js
- Multer
- UUID
- CORS

---

## 📁 Project Structure

```bash
simple-image-uploader/
├── backend/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 📡 API Endpoints

### Upload Image
```
POST /api/upload
```

**Request:**
- Content-Type: multipart/form-data
- Field name: image

**Response:**
```json
{
  "message": "Upload successful",
  "imageUrl": "http://localhost:5000/uploads/unique-file-name.jpg"
}
```

---

### Get All Images
```
GET /api/images
```

**Response:**
```json
[
  {
    "filename": "image1.jpg",
    "url": "http://localhost:5000/uploads/image1.jpg"
  }
]
```

---

### Serve Static Images
```
GET /uploads/:filename
```

Returns the requested image file.

---

## 🔒 Security

- File type validation on client and server
- File size limit enforced (2MB max)
- Unique filenames generated using UUID
- Static file serving restricted to uploads directory
- CORS configuration for controlled access

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18 or higher
- npm or yarn

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/simple-image-uploader.git
cd simple-image-uploader
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Install frontend dependencies

```bash
cd frontend
npm install
```

---

## ⚙️ Environment Variables

Create a `.env` file inside the **backend** directory:

```
PORT=5000
```

Create a `.env` file inside the **frontend** directory:

```
VITE_API_URL=http://localhost:5000
```

---

## ▶️ Running the Application

### Terminal 1 – Start Backend

```bash
cd backend
npm run dev
```

### Terminal 2 – Start Frontend

```bash
cd frontend
npm run dev
```

---

## 🌐 Access the App

Frontend:
```
http://localhost:5173
```

Backend API:
```
http://localhost:5000
```

---

## 🌍 Deployment (Optional)

You can deploy:
- Frontend: Vercel / Netlify
- Backend: Render / Railway

Make sure to update:
```
VITE_API_URL
```
to your deployed backend URL.

---

## 📌 Future Improvements

- Multiple image uploads
- Image deletion functionality
- Cloud storage integration (AWS S3 / Cloudinary)
- User authentication
- Image compression before upload

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🙌 Acknowledgements

Project inspired by devChallenges.io mid-level challenge.
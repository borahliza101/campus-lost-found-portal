# Campus Lost & Found Portal

A full-stack web application that helps students report, browse, and recover lost items within a campus environment.

## Features

* User Registration and Login
* Secure Password Hashing using Bcrypt
* Report Lost or Found Items
* Upload Item Images
* Browse All Reported Items
* View Detailed Item Information
* Manage Personal Reports through "My Items"
* MongoDB Database Integration
* RESTful Backend API using Express.js

## Tech Stack

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

### Additional Libraries

* Multer (Image Uploads)
* Bcrypt (Password Security)
* Dotenv (Environment Variables)
* Cors

## Project Structure

```text
campus-lost-found-portal
│
├── backend
│   ├── models
│   ├── server.js
│   ├── package.json
│   └── ...
│
├── images
│
├── index.html
├── browse.html
├── report.html
├── my-items.html
├── login.html
├── signup.html
└── ...
```

## Installation

### Clone the Repository

```bash
git clone https://github.com/borahliza101/campus-lost-found-portal.git
```

### Navigate to Backend

```bash
cd campus-lost-found-portal/backend
```

### Install Dependencies

```bash
npm install
```

### Create Environment Variables

Create a `.env` file inside the backend folder:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

### Run the Application

```bash
npm run dev
```

Server runs on:

```text
http://localhost:5000
```

## Future Enhancements

* Advanced Search and Filters
* Claim Verification System
* Admin Dashboard
* Email Notifications
* Real-Time Updates

## Author

Liza Borah

B.Tech Computer Science Student

# The Modern Barber - Full Stack Application

This repository contains the full stack application for "The Modern Barber," a web-based platform for booking and managing barbershop appointments. The project is structured as a monorepo with a React client and a Node.js/Express server.

## Key Features

- **User Authentication**: Secure user registration and login with JWT.
- **Appointment Booking**: An intuitive form for booking new appointments, with real-time availability checks.
- **Appointment Management**: A dedicated page for users to view their past and upcoming appointments.
- **Dynamic Content**: Browse through a list of available services and barbers.
- **Responsive Design**: A fully responsive layout that works on all devices, from mobile phones to desktops.
- **RESTful API**: A well-structured backend API to handle all business logic and data persistence.

## Technologies Used

### Frontend (Client)

- **React**: A JavaScript library for building user interfaces.
- **Vite**: A modern frontend build tool for a fast development experience.
- **React Router**: For handling client-side routing.
- **Axios**: For making HTTP requests to the backend API.
- **CSS**: For styling the application, with a focus on modern, responsive design.

### Backend (Server)

- **Node.js**: A JavaScript runtime for building the server-side application.
- **Express**: A web framework for Node.js to build the RESTful API.
- **MongoDB**: A NoSQL database for storing all application data.
- **Mongoose**: An ODM library for modeling and interacting with MongoDB.
- **JSON Web Tokens (JWT)**: For securing the API and managing user sessions.
- **bcrypt.js**: For hashing user passwords before storing them in the database.

## Getting Started

To get the full application running locally, you will need to set up and run both the server and the client.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 14 or later recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running on your local machine.

### 1. Server Setup

First, let's get the backend server running.

1.  **Navigate to the server directory:**

    ```bash
    cd barber-appointment-app/server
    ```

2.  **Install the dependencies:**

    ```bash
    npm install
    ```

3.  **Set up the environment variables:**

    - Create a new file named `.env` in the `server` directory.
    - Add the following content to this file:
      ```env
      PORT=5000
      MONGODB_URI=mongodb://localhost:27017/modern-barber
      JWT_SECRET=your_very_strong_and_secret_key_here
      JWT_EXPIRE=30d
      ```
    - **Important**: Replace `your_very_strong_and_secret_key_here` with a long, random, and secret string.

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The server should now be running on `http://localhost:5000`.

### 2. Client Setup

Now, let's get the frontend client running in a separate terminal.

1.  **Navigate to the client directory:**

    ```bash
    cd barber-appointment-app/client/barberappointment
    ```

2.  **Install the dependencies:**

    ```bash
    npm install
    ```

3.  **Set up the environment variables:**

    - Create a new file named `.env` in the `client/barberappointment` directory.
    - Add the following line to this file:
      ```env
      VITE_API_URL=http://localhost:5000/api
      ```
      This variable tells the client application where to find the backend API.

4.  **Run the development server:**
    `bash
npm run dev
`
    The client application should now be running on `http://localhost:5173`. You can now open this URL in your browser to use the application.

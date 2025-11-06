# Mini WhatsApp

Mini WhatsApp is a simple chat application built using Node.js, Express, MongoDB, and EJS. It allows users to create, view, edit, and manage chat messages.

## Features
- Create new chat messages
- View all chat messages
- Edit existing chat messages
- Update the timestamp when a message is edited
- Responsive design with basic styling

## Prerequisites
Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- [MongoDB](https://www.mongodb.com/)

## Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Mongo.3
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the MongoDB server:
   ```bash
   mongod
   ```

4. Start the application:
   ```bash
   nodemon index.js
   ```

5. Open your browser and navigate to:
   ```
   http://localhost:8080
   ```

## Project Structure
- `index.js`: Main server file
- `models/chat.js`: Mongoose schema and model for chat messages
- `views/`: Contains EJS templates for rendering pages
  - `index.ejs`: Displays all chats
  - `new.ejs`: Form to create a new chat
  - `edit.ejs`: Form to edit an existing chat
- `public/style.css`: Contains basic styling for the application

## Routes
- `GET /`: Root route
- `GET /chats`: View all chats
- `GET /chats/new`: Form to create a new chat
- `POST /chats`: Create a new chat
- `GET /chats/:id/edit`: Form to edit a chat
- `PUT /chats/:id`: Update a chat

## License
This project is licensed under the MIT License. Feel free to use and modify it as needed.

---

Happy coding! 🎉
# React Chat UI

A simple chat application built with React that demonstrates state management using React Hooks. Users can send messages, receive an automatic reply after a short delay, and the chat automatically scrolls to the latest message.

## Features

* Send messages instantly
* Automatic bot reply ("Hello") after 1 second
* Auto-scroll to the latest message
* Separate styling for sent and received messages
* Responsive and clean chat interface
* Built using React functional components and Hooks

## Technologies Used

* React
* JavaScript (ES6+)
* CSS
* React Hooks

  * `useState`
  * `useEffect`
  * `useRef`

## Project Structure

```
src/
│── App.jsx
│── App.css
│── main.jsx
```

## Installation

1. Clone the repository.

```bash
git clone <repository-url>
```

2. Navigate to the project directory.

```bash
cd react-chat-ui
```

3. Install dependencies.

```bash
npm install
```

4. Start the development server.

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

## How It Works

1. Type a message into the input field.
2. Click the **Send** button.
3. Your message is displayed on the right side.
4. After one second, an automatic reply ("Hello") appears on the left side.
5. The chat window automatically scrolls to display the newest message.

## React Concepts Used

* State management with `useState`
* Side effects using `useEffect`
* DOM manipulation using `useRef`
* Rendering lists with `map()`
* Conditional styling based on message sender

## Future Improvements

* Connect to a real-time backend using Socket.IO
* User authentication
* Message timestamps
* Typing indicators
* Read receipts
* Emoji support
* Image and file sharing
* Store chat history in a database

## License

This project is created for learning and practice purposes.

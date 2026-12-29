# ChatsApp: Real-Time Chat

A chat app where everyone on the page can talk in real time. I built it at Sheryians Coding School to learn WebSockets.

![ChatsApp: Real-Time Chat screenshot](screenshot.png)

## Features

- Messages appear for everyone instantly, with no page refresh
- Each user picks a name when they join
- Enter sends the message, Shift + Enter adds a new line
- Messages are added as plain text, so HTML typed by a user cannot run

## Tech stack

Node.js, Express, Socket.io, HTML, CSS, JavaScript

## Run it

```bash
npm install
npm start
```

Then open `http://localhost:8000` in two browser tabs.

## How it works

The browser sends a `message` event to the server. The server passes it to every other connected user with `socket.broadcast.emit`, and each browser adds it to the page. Messages are not saved, so they disappear on refresh.

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');
const moodRoutes = require('./routes/mood');
const professionalRoutes = require('./routes/professionals');
const adminRoutes = require('./routes/admin');
const notificationRoutes = require('./routes/notifications');
const chatRoutes = require('./routes/chat');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: 'http://localhost:5173', methods: ['GET','POST'] } });

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Make io accessible in routes
app.set('io', io);

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/mood', moodRoutes);
app.use('/api/professionals', professionalRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/chat', chatRoutes);

// Socket.IO
io.on('connection', (socket) => {
  console.log('New client connected');
  socket.on('join', (userId) => socket.join(`user_${userId}`));
  socket.on('join admin', () => socket.join('admin'));

  socket.on('chat message', (data) => {
    io.to(`user_${data.recipientId}`).emit('chat message', data);
  });

  socket.on('new post', (post) => {
    io.emit('post added', post);
  });

  socket.on('crisis alert', (alert) => {
    io.to('admin').emit('crisis alert', alert);
  });

  socket.on('disconnect', () => console.log('Client disconnected'));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
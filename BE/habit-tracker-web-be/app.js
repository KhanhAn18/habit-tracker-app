var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const dotenv = require("dotenv");
dotenv.config();

const { initDB, sequelize } = require('./src/config/db.js');

// Routes
const authRoutes = require('./src/routes/authRoutes.js');         // xử lý login, refresh token
const reminderRoutes = require('./src/routes/remindersRoutes.js'); // CRUD reminder
const errorHandler = require('./src/midlewares/errorHandle.js');
const verifyAccessToken = require('./src/midlewares/authMiddleware.js'); // bảo vệ route

var app = express();

// view engine setup (nếu không dùng jade có thể bỏ)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// routes
app.use('/api/auth', authRoutes);
app.use('/api/reminders', reminderRoutes);

// test route bảo vệ bằng access token
app.get('/api/protected', verifyAccessToken, (req, res) => {
  res.json({ message: "✅ You accessed protected route!", user: req.user });
});

// health check
app.get('/', (req, res) => res.send('Reminder API running'));

// catch 404 and forward to error handler
app.use(errorHandler);

// start server
const PORT = process.env.APP_PORT || 4000;
initDB().then(() => {
  sequelize.sync({ alter: true }); // sync model SQL
  app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
}).catch(err => {
  console.error('❌ Failed to start server:', err.message);
});

module.exports = app;

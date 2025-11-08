require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const connectDB = require('./lib/connectDB');
const cors = require('cors');

const app = express();

const allowedOrigins = [
  process.env.FRONTEND_URL,
  process.env.ADMIN_URL
];

app.use(cors({
  origin: function (origin, callback) {
    // allow requests with no origin (e.g. mobile apps, curl, postman)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST'],
  credentials: true
}));

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
	console.log("Server is running on Port " + PORT);
	connectDB();
});

app.get('/', (req, res) => {
    res.send('this is root');
});

// auth routes
app.use("/auth", require('./routes/auth'));

// admin routes
app.use("/admin", require('./routes/admin'));

// product routes
app.use("/product", require('./routes/product'));

// payment routes
app.use('/payment', require('./routes/payment'));

// cart routes
app.use('/cart', require('./routes/cart'));
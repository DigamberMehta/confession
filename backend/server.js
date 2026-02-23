require("dotenv").config();
const express = require("express");
const session = require("express-session");
const cors = require("cors");
const connectDB = require("./config/db");
const passport = require("./config/passport");
const authRoutes = require("./routes/auth");
const confessionRoutes = require("./routes/confessions");

const app = express();
const PORT = process.env.PORT || 3000;


connectDB();


app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 24 * 60 * 60 * 1000, 
      httpOnly: true,
    },
  }),
);

// Passport
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use("/auth", authRoutes);
app.use("/confessions", confessionRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Confession Wall API is running 🚀" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

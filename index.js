const express = require("express");
const app = express();
const dotenv = require("dotenv").config(); //import library dotenv
const connectDB = require("./config/connectDb"); //mengambil fungsi connectDB dari file commectDb
const path = require("path");
const session = require("express-session");

const authRoutes = require("./routes/authRoutes");
const barangRoutes = require("./routes/barangRoutes");
const keranjangRoutes = require("./routes/keranjangRoutes");
const pembelianRoutes = require("./routes/pembelianRoutes");
const penjualanRoutes = require("./routes/penjualanRoutes");

const port = process.env.PORT; //mengambil PORT dari file .env

connectDB(); //menjalankan fungsi connectDB

//rute dasar
app.get("/", (req, res) => {
    res.render("landing");
});

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true}));
app.use(express.json());

app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.use(session({
  secret: 'rahasia-anda',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}));

app.use((req, res, next) => {
  res.locals.session = req.session;
  next();
});

app.use("/auth", authRoutes);
app.use("/barang", barangRoutes);
app.use("/keranjang", keranjangRoutes);
app.use("/pembelian", pembelianRoutes);
app.use("/penjualan", penjualanRoutes);

//menjalankan server
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
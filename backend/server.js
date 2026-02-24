import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import studentRouter from "./routes/studentRoute.js";

// app config:
const app = express();

const port = 5000;

// middleware:
app.use(express.json());
app.use(cors());

// db connection:
connectDB();

// api end points:
app.use('/',studentRouter)

// api testing:

app.get("/", (req, res) => {
  res.send("API Working");
});

// connection port:
app.listen(port, () => {
  console.log(` server started on http://localhost:${port}`);
});

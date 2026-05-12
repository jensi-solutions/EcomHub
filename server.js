import express from "express";
import colors from "colors";
import cors from "cors";
import dotenv from "dotenv";
import dbConnection from "./config/dbconection.js";
import routes from "./routes/index.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", routes);

dbConnection();

app.get("/", (req, res) => {
  res.send("API Running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on PORT ${PORT}`.green);
});
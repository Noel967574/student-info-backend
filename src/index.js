import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

import { dbConnection } from "./config/dbConnection.js";
import userRoutes from "./routes/users.js";
import eventRoutes from "./routes/eventRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import announcementRoutes from "./routes/announcementRoutes.js";
import analyticsRoutes from "./routes/analytics.js"; // ✅ added

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Logger
if (process.env.ENV === "development") app.use(morgan("dev"));

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.get("/", (req, res) =>
  res.send("Welcome to the Student Information Board API")
);
app.use("/api/user", userRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api", analyticsRoutes); // ✅ added analytics route

// --- SOCKET.IO SETUP ---
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("⚡ Client connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("❌ Client disconnected:", socket.id);
  });
});

// Export io for controllers if needed
export { io };

// DB + Server
dbConnection()
  .then(() => {
    console.log("✅ Database connected");
    server.listen(PORT, () =>
      console.log(`🚀 Server running on port ${PORT}`)
    );
  })
  .catch((err) => console.log("DB connection error:", err));

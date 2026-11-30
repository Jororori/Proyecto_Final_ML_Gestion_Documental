require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const path = require("path");
const { Server } = require("socket.io");
const { inicializarUsuariosBase } = require("./config/db");
const apiRoutes = require("./routes/apiRoutes");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST", "PATCH"],
  },
});

app.set("io", io);

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join("/app/uploads")));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", servicio: "backend-municipalidad-yau" });
});

app.use("/api", apiRoutes);

io.on("connection", (socket) => {
  console.log(`[Socket.io] Cliente conectado: ${socket.id}`);
  socket.on("disconnect", () => {
    console.log(`[Socket.io] Cliente desconectado: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 4000;

server.listen(PORT, async () => {
  console.log(`[Backend Node.js] Servidor activo en puerto ${PORT}`);
  await inicializarUsuariosBase();
});

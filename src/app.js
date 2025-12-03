import express from "express";
import cors from "cors";
import users from "./routes/users.js";
import tasks from "./routes/tasks.js";

const app = express();
const PORT = 3000;

app.use(cors({
  origin: "*", 
}));

app.use(express.json());

app.use("/users", users);
app.use("/tasks", tasks);

app.listen(PORT, () => {
  console.log(`Servidor activo en:`);
  console.log(`http://localhost:${PORT}`);
  console.log(`http://127.0.0.1:${PORT}`);
  console.log(`http://[::1]:${PORT}`);
});

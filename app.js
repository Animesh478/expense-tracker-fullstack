const express = require("express");
const cors = require("cors");

const initModels = require("./models/index");
const router = require("./routes/expenseRoutes");

const app = express();

app.use(
  cors({
    origin: "http://127.0.0.1:5500", // frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"], // allowed methods
  })
);
app.use(express.json());

initModels();

app.use("/expense", router);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

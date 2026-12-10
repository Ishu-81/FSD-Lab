const express = require("express");
const path = require("path");

const app = express();

//app.use(express.static(__dirname));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "login.html"));
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "pwd") {
    res.send("Login successful");
  } else {
    res.status(401).send("Invalid username or password");
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

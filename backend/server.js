const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());

const PORT = 5000;

/* Temporary user database */
const users = [
  { username: "admin", password: "admin" },
  { username: "sravani", password: "1234" },
  { username: "john", password: "pass123" },
  { username: "user", password: "user123" }
];

/* Login API */
app.post("/login", (req, res) => {

  const { username, password } = req.body;

  // check user in array
  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (user) {

    return res.status(200).json({
      message: "Login successful",
      username: user.username
    });

  } else {

    return res.status(401).json({
      message: "Invalid credentials"
    });

  }

});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let registrations = [];
app.post("/register", (req, res) => {
    registrations.push(req.body);
    res.json({
        message: "Registration Successful!",
        registration: req.body
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
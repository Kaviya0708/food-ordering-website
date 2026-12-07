const express = require("express");
const cors = require("cors");
const db = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Foodie Hub Backend Working");
});

app.get("/test", (req, res) => {
    res.send("API Working");
});

app.get("/api/foods", (req, res) => {
    db.query("SELECT * FROM foods", (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(result);
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
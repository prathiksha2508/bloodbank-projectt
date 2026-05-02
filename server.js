const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root', // put your MySQL password if any
  database: 'BloodBank'
});

db.connect(err => {
  if (err) {
    console.log(err);
  } else {
    console.log("Connected to MySQL");
  }
});

// ADD DONOR
app.post('/donate', (req, res) => {
  const { name, age, blood_group, city } = req.body;

  const sql = "INSERT INTO donors (name, age, blood_group, city) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, age, blood_group, city], (err, result) => {
    if (err) return res.send(err);
    res.send("Data inserted successfully");
  });
});

// GET DONORS
app.get('/donors', (req, res) => {
  db.query("SELECT * FROM donors", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

// DELETE DONOR
app.delete('/delete/:id', (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM donors WHERE id = ?", [id], (err, result) => {
    if (err) return res.send(err);
    res.send("Deleted successfully");
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
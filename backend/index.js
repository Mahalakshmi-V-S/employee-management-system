const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/employees", (req, res) => {
  db.query("SELECT * FROM employees", (err, data) => {
    if (err) return res.status(500).send(err);
    res.send(data);
  });
});


app.post("/employees", (req, res) => {
  const { name, email, role, salary } = req.body;

  db.query(
    "INSERT INTO employees (name, email, role, salary) VALUES (?,?,?,?)",
    [name, email, role, salary],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).send(err);
      }
      res.send("Added");
    }
  );
});


app.delete("/employees/:id", (req, res) => {
  const { userRole } = req.body;
  const id = req.params.id;

  if (userRole !== "admin") {
    return res.status(403).send("Access denied");
  }

  db.query(
    "DELETE FROM employees WHERE id = ?",
    [id],
    () => res.send("Deleted")
  );
});


app.put("/employees/:id", (req, res) => {
  const { name, email, role, salary, userRole } = req.body;
  const id = req.params.id;

  if (userRole !== "admin") {
    return res.status(403).send("Access denied");
  }

  db.query(
    "UPDATE employees SET name=?, email=?, role=?, salary=? WHERE id=?",
    [name, email, role, salary, id],
    () => res.send("Updated")
  );
});


app.get("/departments", (req, res) => {
  db.query("SELECT * FROM departments", (err, data) => {
    if (err) return res.send(err);
    res.send(data);
  });
});



// ✅ SIGNUP API
app.post("/signup", (req, res) => {
  const { name, email, password, role } = req.body;

  db.query(
    "INSERT INTO users (name, email, password, role) VALUES (?,?,?,?)",
    [name, email, password, role],
    (err) => {
      if (err) {
        return res.status(400).send("User already exists");
      }
      res.send("Signup success");
    }
  );
});


app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT name, role FROM users WHERE email=? AND password=?",
    [email, password],
    (err, result) => {
      if (err) return res.status(500).send("Server error");

      if (result.length === 0) {
        return res.status(401).send("Invalid credentials");
      }

      res.send({
        name: result[0].name,
        role: result[0].role
      });
    }
  );
});

// ✅ GET USERS (for dashboard)
app.get("/users", (req, res) => {
  db.query(
    "SELECT id, name, email, role FROM users",
    (err, data) => {
      if (err) {
        console.log(err);
        return res.status(500).send(err);
      }
      res.send(data);
    }
  );
});


app.listen(5000, () => {
  console.log("Server running on 5000");
});


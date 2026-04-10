import express from "express";
import cors from "cors";

const app = express();  

app.use(cors());        
app.use(express.json());

// fake database
let user = {
  id: 1,
  name: "Prerna",
  age: 22,
  role: "Developer"
};

// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("Server is working!");
});


// ✅ 1. GET → View Profile
app.get("/user", (req, res) => {
  if (!user) {
    return res.json({ message: "No user found" });
  }
  res.json(user);
});


// ✅ 2. POST → Create Profile
app.post("/user", (req, res) => {
  const { name, age, role } = req.body;

  user = {
    id: Date.now(),
    name,
    age,
    role
  };

  res.json({
    message: "User created successfully",
    user
  });
});


// ✅ 3. PUT → Full Update
app.put("/user", (req, res) => {
  if (!user) {
    return res.json({ message: "No user found to update" });
  }

  const { name, age, role } = req.body;

  user = {
    id: user.id,
    name,
    age,
    role
  };

  res.json({
    message: "User fully updated",
    user
  });
});


// ✅ 4. PATCH → Partial Update
app.patch("/user", (req, res) => {
  if (!user) {
    return res.json({ message: "No user found to update" });
  }

  user = {
    ...user,
    ...req.body
  };

  res.json({
    message: "User partially updated",
    user
  });
});


// ✅ 5. DELETE → Delete Profile
app.delete("/user", (req, res) => {
  if (!user) {
    return res.json({ message: "User already deleted" });
  }

  user = null;

  res.json({
    message: "User deleted successfully"
  });
});


// 🚀 START SERVER
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
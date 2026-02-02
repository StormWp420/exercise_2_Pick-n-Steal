import express from 'express';

const app = express();

// Employees

app.get("/employees", (req,res) => {
    res.json("This is the GET employees path");
})

app.post("/employees", (req, res) => {
    res.json("This is the POST employees path and a new employee was added")
})

app.patch("/employees", (req,res) => {
    res.json("This is the Patch employees path and employee details were updated")
})

app.delete("/employees", (req,res) => {
    res.json("This is the DELETE employees path and an employee was removed")
})

// MANAGERS

app.get("/managers", (req,res) => {
    res.json("This is the GET managers path")
})

app.post("/managers", (req,res) => {
    res.json("This is the POST managers path and a new manager was added")
})

app.patch("/managers", (req,res) => {
    res.json("This is the Patch managers path and manager details were updated")
})

app.delete("/managers", (req,res) => {
    res.json("This is the DELETE managers path and a manager was removed")
})

app.listen(3030, () => {
    console.log('http://localhost:3030');
})
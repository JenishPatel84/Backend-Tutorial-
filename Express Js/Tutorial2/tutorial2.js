import express from "express";
import path from "path";
import { home } from "./home.js";
import { login } from "./login.js";
import { submit } from "./submit.js";
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send(home());
});
app.get("/login", (req, res) => {
    res.send(login());
});
app.get("/submit", (req, res) => {
    res.send(submit());
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
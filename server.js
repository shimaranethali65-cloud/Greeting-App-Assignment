const express = require("express")
const bodyParser = require("body-parser")
const fs = require("fs")

const app = express()

app.use(bodyParser.urlencoded({ extended: true }))

app.use(express.static("views"))

let storedName = ""

// Home page
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/views/index.html")
})

// POST request
app.post("/submit", (req, res) => {
    storedName = req.body.username
    res.redirect("/greeting")
})

// GET request
app.get("/greeting", (req, res) => {
    let html = fs.readFileSync("./views/greeting.html", "utf8")
    html = html.replace("{{name}}", storedName)
    res.send(html)
})

app.listen(3000, () => {
    console.log("Server running on port 3000")
})
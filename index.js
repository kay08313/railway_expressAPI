const express = require("express")
const path = require("path")
const cor = require("cors")
const app = express()

const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
    res.send("Welcome to the Express API!")

})

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})
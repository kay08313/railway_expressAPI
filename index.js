const express = require("express")
const path = require("path")
const cor = require("cors")
const app = express()

require("dotenv").config(); // Add this line

const PORT = process.env.PORT || 3000

app.use(cor())
app.use(express.json())



app.get("/", (req, res) => {
    res.send("Welcome to the Express API!")

})

// Add this route
app.get('/secret', (req, res) => {
    const providedKey = req.headers['x-api-key'];
    if (providedKey !== process.env.API_KEY) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    res.json({ message: 'You found the secret data!' });
});


app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})
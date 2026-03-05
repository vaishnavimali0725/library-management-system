const express  = require("express");

const app = express();

const  POST= 8082;

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message:"Home page"
    })
})

// app.all('*',(req,res) => {
//     res.status(500).json({
//         message:"NOt Bulid Yet"
//     })
// })

app.listen(POST, () => {
    console.log(`Server is up running on http://localhost:${POST}`);
    
})
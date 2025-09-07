import express from "express";
import sum from "./sum.js";

const app = express();
const PORT = 8000;

app.listen(PORT, () => {
    console.log(`server is listening on port ${PORT}`);
});

//for testing 

app.get("/home", async (req, res) => {
    res.json({
        msg: "I am root!"
    });
});

app.get("getSum/:a/:b", async (req, res) => { //a , b in string than parseInt connerted into int
    const { a, b } = req.params;

    res.json({
        ans: sum(parseInt(a), parseInt(b))
    });


})
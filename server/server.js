const express = require("express");
const cors = require("cors");
const path = require("path");
const routes = require("./routes/listRoutes");

const app = express();

app.use([express.json(),express.static(path.join(__dirname,"../public/index.html"))]);

app.use(cors({
    origin: "*",
    methods: ["GET","POST","PUT","DELETE"]
}));

app.use("/api/items",routes);

app.listen(4000,()=> console.log("server is running at http://localhost:4000"));
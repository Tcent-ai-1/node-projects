const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();


// Middleware
app.use(express.json());


// Routes
const itemRoutes = require("./routes/itemRoutes");

app.use("/items", itemRoutes);


// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {

    console.log("MongoDB Connected");

    app.listen(process.env.PORT, () => {
        console.log(`Server running on port ${process.env.PORT}`);
    });

})
.catch((error) => {
    console.log(error);
});
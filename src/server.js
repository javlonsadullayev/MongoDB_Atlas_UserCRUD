const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const mongoose = require("mongoose");
const mainRouter = require("./routes/main.routes");
const app = express();
app.use(express.json());
app.use("/api", mainRouter);

async function bootstrap() {
    try {
        await mongoose.connect(process.env.dbUri);
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log(`Server is running on ${PORT} - port`));

    } catch (err) {
        console.log(`DB connection error`, err);
    }
}
bootstrap();
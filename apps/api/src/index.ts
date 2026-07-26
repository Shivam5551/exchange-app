import express, { type Express } from "express";
import cors from "cors";

const app: Express = express();

let count = 0;

app.use(cors({
    origin: ["http://localhost:3000"],
    credentials: true
}));

app.use(express.json());

app.use((req, res, next) => {
    console.log(`Requset from ${req.url}`);
    console.log(`Requset count ${++count}`);

    next();
});

export default app;
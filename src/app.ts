import cookieParser from "cookie-parser";
import type { Application, Request, Response } from "express";
import express from "express";


const app: Application = express();
// app.use(cors({
//     origin: 'http://localhost:3001',
//     credentials: true
// }));

//parser
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
// app.use("/api/v1/payments", PaymentRoutes)

// app.use("/api/v1", router);

app.get('/', (req: Request, res: Response) => {
    res.send({
        message: "Server is running..",
    
        uptime: process.uptime().toFixed(2) + " sec",
        timeStamp: new Date().toISOString()
    })
});

// app.use(globalErrorHandler);

// app.use(notFound);

export default app;
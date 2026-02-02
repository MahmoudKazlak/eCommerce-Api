import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import connectDB from "./DB/connection.js";
import * as indexRouter from "./src/modules/indexRouter.js";

dotenv.config({ path: "./config/.env" });
const app = express();
const port = 3000;

app.use(express.json());
connectDB();
if (process.env.MOOD == "DEV") {
  app.use(morgan("dev"));
}
const baseUrl = process.env.BASEURL;
app.use(`${baseUrl}/auth`, indexRouter.authRouter);
app.use(`${baseUrl}/user`, indexRouter.userRouter);
app.use(`${baseUrl}/category`, indexRouter.categoryRouter);
app.use(`${baseUrl}/brand`, indexRouter.brandRouter);
app.use(`${baseUrl}/product`, indexRouter.productRouter);
app.use(`${baseUrl}/order`, indexRouter.orderRouter);

app.use((err, req, res, next) => {
  if (err) {
    return res
      .status(err.cause)
      .json({ message: err.message, line: err.stack });
  }
});

app.use((req, res) => res.status(404).json({ message: "Page not found" }));

app.get("/", (req, res) => res.send("Hello World!"));

app.listen(port, () => console.log(`Example app listening on port port!`));

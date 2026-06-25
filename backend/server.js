import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import DB from "./config/dbConnect.js";
import AddBooksRoute from "./routes/AddBooksRoute.js";
import SearchBooks from "./routes/SearchBooks.js";
import signupRoute from "./routes/signupRoute.js";
import loginRoute from "./routes/loginRoute.js";
import getMember from './routes/getMember.js'

const app = express();
DB();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Routes
app.use("/signup", signupRoute);
app.use("/login", loginRoute);
app.use("/add-books", AddBooksRoute);
app.use("/get-books", SearchBooks);
app.use("/get-member", getMember);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});

import express from "express";
import cors from "cors";

import { ENV } from "./config/env";
import { clerkMiddleware } from "@clerk/express";

import userRoutes from "./routes/userRoute";
import productRoutes from "./routes/productRoute";
import commentRoutes from "./routes/commentRoute";

const app = express();

app.use(cors({ origin: ENV.FRONTEND_URL, credentials: true })); // credentials: true allows the frontend to send cookies to the backend so that we can authenticate the user
app.use(clerkMiddleware()); // auth obj will be attached to this request
app.use(express.json()); // parses JSON request bodies
app.use(express.urlencoded({ extended: true })); // parse form data (like HTML forms)

app.get("/", (req, res) => {
  res.json({
    message:
      "Welcome to Productify API - Powered by PostgreSQL, Drizzle ORM & Clerk Auth",
    endpoint: {
      users: "/api/users",
      products: "/api/products",
      comments: "/api/comments",
    },
  });
});

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/comments", commentRoutes);

app.listen(ENV.PORT, () =>
  console.log("Server is up and running on PORT: ", ENV.PORT),
);

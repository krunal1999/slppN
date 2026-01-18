import express from "express";

const app = express();

import cors from "cors";
import cookieParser from "cookie-parser";

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);
app.use(
  express.urlencoded({
    extended: true,
    limit: "16kb",
  })
);

app.use(
  express.json({
    limit: "16kb",
  })
);

app.use(express.static("public"));

app.use(cookieParser());

// routes
import { userRoutes } from "./routes/userRoutes.js";
import { slppRoutes } from "./routes/slppRoutes.js";

app.use("/api/v1/users", userRoutes);
app.use("/api/v1/slpp", slppRoutes);
app.use("/slpp", slppRoutes);




app.use((error, req, res, next) => {
  const statusCode = error.statusCode || 500; 
  const message = error.message || 'An unknown error occurred';

  res.status(statusCode).json({ message: message });
});


export default app;

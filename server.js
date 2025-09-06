const express = require("express");
const morgan = require("morgan");
require("dotenv").config();

const customerRoutes = require("./src/routes/customerRoutes");
const addressRoutes  = require("./src/routes/addressRoutes");
const errorHandler   = require("./src/middleware/errorHandler");

const app = express();
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/customers", customerRoutes);
app.use("/api/addresses", addressRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));


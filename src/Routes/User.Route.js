import express from "express";
import { createUser } from "../Controllers/User.Controller.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "User route working" });
});

router.post("/create", createUser);
router.get("/ge")

export default router;
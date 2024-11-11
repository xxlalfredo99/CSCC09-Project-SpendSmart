import express from "express";
import {
  createUser,
  loginUser,
  logoutUser,
  getUser,
} from "../controllers/authController.mjs";
import isAuthenticated from "../middlewares/isAuthenticated.mjs";

const router = express.Router();

router.post("/signup", createUser);
router.post("/signin", loginUser);
router.post("/signout", logoutUser);
router.get("/user", isAuthenticated, getUser);

export default router;

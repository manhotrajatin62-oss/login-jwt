const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const { getUserProfile } = require("../controllers/userController");

const router = express.Router();

router.get("/me", authMiddleware, getUserProfile);

module.exports = router;

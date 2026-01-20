const router = require("express").Router();
const authenticateJWT = require("../middleware/authMiddleware");
const {
  getDailyLogsByUser,
  createDailyLog
} = require("../controllers/logController");

router.get("/user/:userId", authenticateJWT, getDailyLogsByUser);
router.post("/create", authenticateJWT, createDailyLog);

module.exports = router;

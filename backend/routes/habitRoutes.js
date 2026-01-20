const router = require("express").Router();
const authenticateJWT = require("../middleware/authMiddleware");
const HabitController = require("../controllers/habitController");

router.post("/create", authenticateJWT, HabitController.createHabit);
router.get("/", authenticateJWT, HabitController.getHabitsByUser);
router.put("/update/:habitId", authenticateJWT, HabitController.updateHabit);
router.delete("/delete/:habitId", authenticateJWT, HabitController.deleteHabit);

module.exports = router;

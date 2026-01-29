const router = require("express").Router();
const { protect, roleCheck } = require("../middleware/authMiddleware");
const {
  createAssignment,
  getAssignments,
  getAssignmentById,
} = require("../controllers/assignmentController");

router.get("/", protect, getAssignments);
router.get("/:id", protect, getAssignmentById);

router.post("/", protect, roleCheck("teacher", "admin"), createAssignment);

module.exports = router;

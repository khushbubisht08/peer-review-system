const router = require("express").Router();
const { protect, roleCheck } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const {
  submitAssignment,
  getSubmissionsByAssignment,
  getMySubmissions,
} = require("../controllers/submissionController");
const { updateFinalGrade } = require("../controllers/submissionController");
// Student submits file
router.post(
  "/:assignmentId",
  protect,
  roleCheck("student"),
  upload.single("file"),
  submitAssignment
);

// Teacher views submissions
router.get(
  "/assignment/:assignmentId",
  protect,
  roleCheck("teacher", "admin"),
  getSubmissionsByAssignment
);

// Student views my submissions
router.get("/my", protect, roleCheck("student"), getMySubmissions);

router.put(
  "/grade/:submissionId",
  protect,
  roleCheck("teacher", "admin"),
  updateFinalGrade
);

module.exports = router;

const router = require("express").Router();
const { protect, roleCheck } = require("../middleware/authMiddleware");

const {
  assignPeerReviews,
  getMyAllocatedReviews,
  submitReview,
  getReviewsByAssignment,
} = require("../controllers/reviewController");

// Teacher assigns reviews
router.post(
  "/assign/:assignmentId",
  protect,
  roleCheck("teacher", "admin"),
  assignPeerReviews
);

// Student sees allocated reviews
router.get("/my", protect, roleCheck("student"), getMyAllocatedReviews);

// Student submits review
router.put("/:reviewId", protect, roleCheck("student"), submitReview);

// Teacher views reviews
router.get(
  "/assignment/:assignmentId",
  protect,
  roleCheck("teacher", "admin"),
  getReviewsByAssignment
);

module.exports = router;

const Review = require("../models/Review");
const Submission = require("../models/Submission");
const Assignment = require("../models/Assignment");

// Teacher assigns peer reviewers (rotation allocation)
exports.assignPeerReviews = async (req, res) => {
  try {
    const assignmentId = req.params.assignmentId;

    // Check assignment exists
    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    // Fetch submissions
    const submissions = await Submission.find({ assignmentId });

    if (!submissions || submissions.length < 2) {
      return res
        .status(400)
        .json({ message: "Not enough submissions for peer review" });
    }

    const reviewsCreated = [];

    // Rotation allocation: each student reviews next student's submission
    for (let i = 0; i < submissions.length; i++) {
      const reviewerId = submissions[i].studentId;
      const nextIndex = (i + 1) % submissions.length;

      const revieweeId = submissions[nextIndex].studentId;
      const submissionId = submissions[nextIndex]._id;

      // Prevent self review (important)
      if (String(reviewerId) === String(revieweeId)) continue;

      // Prevent duplicate assignment
      const exists = await Review.findOne({
        assignmentId,
        reviewerId,
        submissionId,
      });

      if (exists) continue;

      const review = await Review.create({
        assignmentId,
        submissionId,
        reviewerId,
        revieweeId,
        scores: [],
        comment: "",
        finalScore: 0,
      });

      reviewsCreated.push(review);
    }

    return res.json({
      message: "Peer reviews assigned",
      count: reviewsCreated.length,
    });
  } catch (err) {
    console.log("assignPeerReviews error:", err);
    return res.status(500).json({ message: err.message });
  }
};

// Student: see reviews allocated to me (what I must review)
exports.getMyAllocatedReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ reviewerId: req.user._id })
      .populate("assignmentId", "title rubric dueDate")
      .populate({
        path: "submissionId",
        select: "fileUrl notes studentId",
        populate: { path: "studentId", select: "name email" },
      });

    return res.json(reviews);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// Student submits review (rubric scores + comment)
exports.submitReview = async (req, res) => {
  try {
    const { scores, comment } = req.body;

    const review = await Review.findById(req.params.reviewId);
    if (!review) return res.status(404).json({ message: "Review not found" });

    // Only assigned reviewer can submit
    if (String(review.reviewerId) !== String(req.user._id)) {
      return res.status(403).json({ message: "Not allowed" });
    }

    review.scores = scores || [];
    review.comment = comment || "";

    // calculate total score
    const total = (scores || []).reduce(
      (sum, s) => sum + Number(s.score || 0),
      0
    );
    review.finalScore = total;

    await review.save();

    return res.json({ message: "Review submitted successfully", review });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// Teacher: view reviews for an assignment
exports.getReviewsByAssignment = async (req, res) => {
  try {
    const assignmentId = req.params.assignmentId;

    const reviews = await Review.find({ assignmentId })
      .populate("reviewerId", "name email")
      .populate("revieweeId", "name email")
      .populate("submissionId", "fileUrl notes");

    return res.json(reviews);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    assignmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Assignment" },
    submissionId: { type: mongoose.Schema.Types.ObjectId, ref: "Submission" },

    reviewerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    revieweeId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    rubricScores: { type: Array, default: [] },
    scores: [
      {
        criteria: String,
        score: Number,
      },
    ],

    comment: { type: String },
    finalScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Review", reviewSchema);

const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
  {
    assignmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Assignment" },
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    fileUrl: { type: String, required: true },
    notes: { type: String },

    peerScore: { type: Number, default: 0 },   // average of peer review scores
    finalGrade: { type: Number, default: 0 },  // teacher moderation grade
  },
  { timestamps: true }
);

module.exports = mongoose.model("Submission", submissionSchema);

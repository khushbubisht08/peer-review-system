const Submission = require("../models/Submission");

// Student submits assignment file
exports.submitAssignment = async (req, res) => {
  try {
    const { notes } = req.body;
    const assignmentId = req.params.assignmentId;

    if (!req.file) return res.status(400).json({ message: "File required" });

    const submission = await Submission.create({
      assignmentId,
      studentId: req.user._id,
      fileUrl: `/uploads/${req.file.filename}`,
      notes,
    });

    res.status(201).json(submission);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Teacher: view submissions for an assignment
exports.getSubmissionsByAssignment = async (req, res) => {
  try {
    const submissions = await Submission.find({
      assignmentId: req.params.assignmentId,
    }).populate("studentId", "name email");

    res.json(submissions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Student: view my submissions
exports.getMySubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({ studentId: req.user._id })
      .populate("assignmentId", "title dueDate");

    res.json(submissions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateFinalGrade = async (req, res) => {
  try {
    const { finalGrade } = req.body;

    const updated = await Submission.findByIdAndUpdate(
      req.params.submissionId,
      { finalGrade },
      { new: true }
    );

    res.json({ message: "Final grade updated", updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const Assignment = require("../models/Assignment");

// Teacher creates assignment with rubric
exports.createAssignment = async (req, res) => {
  try {
    const { title, description, dueDate, rubric } = req.body;

    const assignment = await Assignment.create({
      title,
      description,
      dueDate,
      rubric,
      createdBy: req.user._id,
    });

    res.status(201).json(assignment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Student/Teacher view all assignments
exports.getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find().sort({ createdAt: -1 });
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get assignment by id
exports.getAssignmentById = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) return res.status(404).json({ message: "Not found" });
    res.json(assignment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

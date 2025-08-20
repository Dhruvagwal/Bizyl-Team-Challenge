const express = require("express");
const router = express.Router();

// Mock DB Layer
let jobs = [
  { id: 1, title: "Frontend Developer", type: "full-time", salary: 80000, postedDate: "2024-08-01" },
  { id: 2, title: "Backend Developer", type: "part-time", salary: 40000, postedDate: "2024-08-02" },
  { id: 3, title: "Full Stack Dev", type: "remote", salary: 90000, postedDate: "2024-08-03" },
];

// Utils 
const sortJobsByDate = (list) =>
  [...list].sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate));

// Validation Middleware 
function validateJob(req, res, next) {
  const { title, salary } = req.body;
  if (!title || typeof title !== "string") {
    return res.status(400).json({ error: "Job title is required and must be a string." });
  }
  if (isNaN(salary)) {
    return res.status(400).json({ error: "Salary must be a valid number." });
  }
  next();
}

// Routes 
router.get("/jobs", (req, res) => {
  return res.json(sortJobsByDate(jobs));
});

router.post("/jobs", validateJob, (req, res) => {
  const { title, type, salary, postedDate } = req.body;
  const newJob = {
    id: jobs.length + 1,
    title,
    type: type || "full-time",
    salary: Number(salary),
    postedDate: postedDate || new Date().toISOString().split("T")[0],
  };
  jobs.push(newJob);
  return res.status(201).json(newJob);
});

module.exports = router;

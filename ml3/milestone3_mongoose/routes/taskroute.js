const express = require("express");

const {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    viewTaskSummary
} = require('../controllers/taskcontroller');

const router = express.Router();

router.get("/", getTasks);
router.get("/stats",viewTaskSummary); // Keep before /:id
router.get("/:id", getTaskById);
router.post("/", createTask);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
const express = require("express");

const {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    getTaskStats
} = require("../controllers/taskcontroller");

const router = express.Router();

router.get("/", getTasks);
router.get("/stats", getTaskStats); // Keep before /:id
router.get("/:id", getTaskById);
router.post("/", createTask);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
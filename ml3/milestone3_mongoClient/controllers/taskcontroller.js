const { MongoClient, ObjectId } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);


// GET all tasks with filtering and sorting
let getTasks = async (req, res, next) => {
    try {
        await client.connect();

        const db = client.db("taskdb");
        const tasks = db.collection("tasks");

        let query = {};
        let sort = {};

        let priority = req.query.priority;
        let status = req.query.status;
        let search = req.query.search;
        let sortBy = req.query.sortBy;

        if (priority) {
            query.priority = priority;
        }

        if (status) {
            query.status = status;
        }

        if (search) {
            query.title = {
                $regex: search,
                $options: "i"
            };
        }

        if (sortBy === "dueDate") {
            sort.dueDate = 1;
        } else {
            sort.createdAt = -1;
        }

        let tasklist = await tasks.find(query).sort(sort).toArray();

        res.status(200).json(tasklist);
    } catch (err) {
        next(err);
    }
};


// GET one task by ID
let getTaskById = async (req, res, next) => {
    try {
        let id = req.params.id;

        if (!ObjectId.isValid(id)) {
            let err = new Error("Invalid task ID");
            err.statusCode = 400;
            throw err;
        }

        await client.connect();

        const db = client.db("taskdb");
        const tasks = db.collection("tasks");

        let task = await tasks.findOne({
            _id: new ObjectId(id)
        });

        if (!task) {
            let err = new Error("Task not found");
            err.statusCode = 404;
            throw err;
        }

        res.status(200).json(task);
    } catch (err) {
        next(err);
    }
};


// CREATE a task
let createTask = async (req, res, next) => {
    try {
        let { title, description, priority, status, dueDate } = req.body;

        validateRequired(title, "title");

        priority = priority || "medium";
        status = status || "pending";

        validatePriority(priority);
        validateStatus(status);

        await client.connect();

        const db = client.db("taskdb");
        const tasks = db.collection("tasks");

        let task = {
            title: title.trim(),
            description: description || "",
            priority: priority,
            status: status,
            dueDate: dueDate || null,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        let result = await tasks.insertOne(task);

        res.status(201).json({
            message: "Task created successfully",
            taskId: result.insertedId
        });
    } catch (err) {
        next(err);
    }
};


// UPDATE a task
let updateTask = async (req, res, next) => {
    try {
        let id = req.params.id;
        let updateData = req.body;

        if (!ObjectId.isValid(id)) {
            let err = new Error("Invalid task ID");
            err.statusCode = 400;
            throw err;
        }

        if (!updateData || Object.keys(updateData).length === 0) {
            let err = new Error("Please provide fields to update");
            err.statusCode = 400;
            throw err;
        }

        // Validate fields when they are included in the update
        if (updateData.title !== undefined) {
            validateRequired(updateData.title, "title");
            updateData.title = updateData.title.trim();
        }

        if (updateData.priority !== undefined) {
            validatePriority(updateData.priority);
        }

        if (updateData.status !== undefined) {
            validateStatus(updateData.status);
        }

        // Prevent changes to MongoDB's ID and creation date
        delete updateData._id;
        delete updateData.createdAt;

        updateData.updatedAt = new Date();

        await client.connect();

        const db = client.db("taskdb");
        const tasks = db.collection("tasks");

        let result = await tasks.updateOne(
            { _id: new ObjectId(id) },
            { $set: updateData }
        );

        if (result.matchedCount === 0) {
            let err = new Error("Task not found");
            err.statusCode = 404;
            throw err;
        }

        res.status(200).json({
            message: "Task updated successfully"
        });
    } catch (err) {
        next(err);
    }
};


// DELETE a task
let deleteTask = async (req, res, next) => {
    try {
        let id = req.params.id;

        if (!ObjectId.isValid(id)) {
            let err = new Error("Invalid task ID");
            err.statusCode = 400;
            throw err;
        }

        await client.connect();

        const db = client.db("taskdb");
        const tasks = db.collection("tasks");

        let result = await tasks.deleteOne({
            _id: new ObjectId(id)
        });

        if (result.deletedCount === 0) {
            let err = new Error("Task not found");
            err.statusCode = 404;
            throw err;
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (err) {
        next(err);
    }
};


// GET task statistics
let getTaskStats = async (req, res, next) => {
    try {
        await client.connect();

        const db = client.db("taskdb");
        const tasks = db.collection("tasks");

        let totalTasks = await tasks.countDocuments();

        let pendingTasks = await tasks.countDocuments({
            status: "pending"
        });

        let inProgressTasks = await tasks.countDocuments({
            status: "progress"
        });

        let completedTasks = await tasks.countDocuments({
            status: "completed"
        });

        let lowPriorityTasks = await tasks.countDocuments({
            priority: "low"
        });

        let mediumPriorityTasks = await tasks.countDocuments({
            priority: "medium"
        });

        let highPriorityTasks = await tasks.countDocuments({
            priority: "high"
        });

        res.status(200).json({
            totalTasks: totalTasks,
            statusSummary: {
                pending: pendingTasks,
                inProgress: inProgressTasks,
                completed: completedTasks
            },
            prioritySummary: {
                low: lowPriorityTasks,
                medium: mediumPriorityTasks,
                high: highPriorityTasks
            }
        });
    } catch (err) {
        next(err);
    }
};


// Validate required fields
let validateRequired = (str, key) => {
    if (!str || typeof str !== "string" || str.trim().length === 0) {
        let err = new Error(`${key} is required`);
        err.statusCode = 400;
        throw err;
    }
};


// Validate priority
let validatePriority = (str) => {
    let arr = ["low", "medium", "high"];

    if (!arr.includes(str)) {
        let err = new Error(
            `Priority should be one of: ${arr.join(", ")}`
        );
        err.statusCode = 400;
        throw err;
    }
};


// Validate status
let validateStatus = (str) => {
    let arr = ["pending", "progress", "completed"];

    if (!arr.includes(str)) {
        let err = new Error(
            `Status should be one of: ${arr.join(", ")}`
        );
        err.statusCode = 400;
        throw err;
    }
};


module.exports = {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    getTaskStats
};
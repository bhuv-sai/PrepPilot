
import express from "express";
import cors from "cors";

const app = express();

const PORT = 5000;

// Middleware
app.use(express.json());
app.use(cors({
    orgin:"http://localhost:5173"
}));

// Temporary in-memory data
let problems = [
    {
        id: 1,
        name: "Two Sum",
        topic: "Arrays",
        difficulty: "Easy",
        solved: true
    },
    {
        id: 2,
        name: "Longest Substring Without Repeating Characters",
        topic: "Sliding Window",
        difficulty: "Medium",
        solved: false
    }
];

// 1. GET - Retrieve all problems
app.get("/api/problems", (req, res) => {

    const { topic } = req.query;

    let result = problems;

    if (topic) {
        result = problems.filter(
            problem => problem.topic.toLowerCase() === topic.toLowerCase()
        );
    }

    res.status(200).json({
        success: true,
        count: result.length,
        problems: result
    });
});

// 2. GET - Retrieve one problem
app.get("/api/problems/:id", (req, res) => {

    const id = Number(req.params.id);

    const problem = problems.find(p => p.id === id);

    if (!problem) {
        return res.status(404).json({
            success: false,
            message: "Problem not found"
        });
    }

    res.status(200).json({
        success: true,
        problem
    });
});

// 3. POST - Add a new problem
app.post("/api/problems", (req, res) => {

    const { name, topic, difficulty } = req.body;

    if (!name || !topic || !difficulty) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const newProblem = {
        id: problems.length
            ? Math.max(...problems.map(p => p.id)) + 1
            : 1,
        name,
        topic,
        difficulty,
        solved: false
    };

    problems.push(newProblem);

    res.status(201).json({
        success: true,
        message: "Problem added successfully",
        problem: newProblem
    });
});

// 4. PUT - Replace a problem
app.put("/api/problems/:id", (req, res) => {

    const id = Number(req.params.id);

    const { name, topic, difficulty, solved } = req.body;

    const index = problems.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Problem not found"
        });
    }

    if (
        !name ||
        !topic ||
        !difficulty ||
        typeof solved !== "boolean"
    ) {
        return res.status(400).json({
            success: false,
            message: "Complete problem details are required"
        });
    }

    problems[index] = {
        id,
        name,
        topic,
        difficulty,
        solved
    };

    res.status(200).json({
        success: true,
        message: "Problem replaced successfully",
        problem: problems[index]
    });
});

// 5. PATCH - Partially update a problem
app.patch("/api/problems/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = problems.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Problem not found"
        });
    }

    const allowedFields = ["name", "topic", "difficulty", "solved"];

    const updates = req.body;
    const fields = Object.keys(updates);

    if (
        fields.length === 0 ||
        fields.some(field => !allowedFields.includes(field))
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid update fields"
        });
    }

    if (
        ("solved" in updates && typeof updates.solved !== "boolean") ||
        ["name", "topic", "difficulty"].some(
            field => field in updates &&
            (typeof updates[field] !== "string" || !updates[field].trim())
        )
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid field values"
        });
    }

    problems[index] = {
        ...problems[index],
        ...updates
    };

    res.status(200).json({
        success: true,
        message: "Problem updated successfully",
        problem: problems[index]
    });
});

// 6. DELETE - Remove a problem
app.delete("/api/problems/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = problems.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Problem not found"
        });
    }

    problems.splice(index, 1);

    res.status(200).json({
        success: true,
        message: "Problem deleted successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./connectDB.js";
import Employee from "./model/Employee.js";

dotenv.config();
connectDB();

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());


app.get("/api/employees", async (req, res) => {
    try {
        const { search = "", department = "", status = "" } = req.query;
        const filter = {};

        if (department && department !== "All") {
            filter.department = department;
        }

        if (status && status !== "All") {
            filter.status = status;
        }

        if (search.trim()) {
            const regex = new RegExp(search.trim(), "i");
            filter.$or = [
                { employeeId: regex },
                { name: regex },
                { email: regex },
                { designation: regex },
            ];
        }

        const employees = await Employee.find(filter).sort({ createdAt: -1 });
        res.json(employees);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/api/employees/:id", async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) {
            return res.status(404).json({ error: "Employee not found" });
        }
        res.json(employee);
    } catch (err) {
        res.status(400).json({ error: "Invalid employee ID" });
    }
});


app.post("/api/employees", async (req, res) => {
    try {
        const created = await Employee.create(req.body);
        res.status(201).json(created);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.put("/api/employees/:id", async (req, res) => {
    try {
        const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!updated) {
            return res.status(404).json({ error: "Employee not found" });
        }
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


app.delete("/api/employees/:id", async (req, res) => {
    try {
        const deleted = await Employee.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ error: "Employee not found" });
        }
        res.json({ message: "Employee deleted" });
    } catch (err) {
        res.status(400).json({ error: "Invalid employee ID" });
    }
});

app.listen(port, () => {
    console.log(`Server is running on ${port}...`);
});
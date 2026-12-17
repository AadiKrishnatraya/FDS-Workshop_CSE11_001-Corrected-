import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./connectDB.js";
import Employee from "./model/Employee.js";
import Department from "./model/Department.js";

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

app.get("/api/departments", async (req, res) => {
    try {
        const departments = await Department.find()
            .populate("manager", "employeeId name designation email")
            .sort({ name: 1 });

        const employees = await Employee.find({}, "department");
        const countByDept = {};
        for (const emp of employees) {
            if (emp.department) {
                countByDept[emp.department] = (countByDept[emp.department] || 0) + 1;
            }
        }

        const enriched = departments.map((dept) => ({
            _id: dept._id,
            name: dept.name,
            description: dept.description,
            manager: dept.manager,
            employeeCount: countByDept[dept.name] || 0,
            createdAt: dept.createdAt,
            updatedAt: dept.updatedAt,
        }));

        res.json(enriched);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/api/departments", async (req, res) => {
    try {
        const payload = {
            name: req.body.name?.trim(),
            description: req.body.description?.trim() || "",
            manager: req.body.manager || null,
        };

        const created = await Department.create(payload);
        const populated = await created.populate("manager", "employeeId name designation email");
        res.status(201).json(populated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.put("/api/departments/:id", async (req, res) => {
    try {
        const payload = {
            name: req.body.name?.trim(),
            description: req.body.description?.trim() || "",
            manager: req.body.manager || null,
        };

        const updated = await Department.findByIdAndUpdate(req.params.id, payload, {
            new: true,
            runValidators: true,
        }).populate("manager", "employeeId name designation email");

        if (!updated) {
            return res.status(404).json({ error: "Department not found" });
        }

        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.get("/api/departments/:id/employees", async (req, res) => {
    try {
        const dept = await Department.findById(req.params.id);
        if (!dept) {
            return res.status(404).json({ error: "Department not found" });
        }

        const employees = await Employee.find({
            department: new RegExp(`^${dept.name}$`, "i"),
        }).sort({ name: 1 });

        res.json({ department: dept.name, employees });
    } catch (err) {
        res.status(400).json({ error: "Invalid department ID" });
    }
});


app.listen(port, () => {
    console.log(`Server is running on ${port}...`);
});
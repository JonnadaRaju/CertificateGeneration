import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

interface Student {
  student_id: string;
  student_name: string;
  rollno: string;
  password?: string;
}

// Health check endpoint
app.get("/make-server-e0238e01/health", (c) => {
  return c.json({ status: "ok" });
});

app.post("/make-server-e0238e01/login", async (c) => {
  try {
    const { rollNo, fullName, password } = await c.req.json();
    
    if (!rollNo || !fullName || !password) {
      return c.json({ error: "Missing credentials" }, 400);
    }

    const cleanRollNo = String(rollNo).trim();
    const cleanFullName = String(fullName).trim();
    const cleanPassword = String(password).trim();

    console.log(`Login attempt for roll: ${cleanRollNo}`);

    const studentData = await kv.get(`student:${cleanRollNo}`);
    
    if (!studentData) {
       console.log(`Student not found for key: student:${cleanRollNo}`);
       return c.json({ error: "Student not found. Please ensure the database has been synced with the latest student data." }, 404);
    }

    let student: Student;
    if (typeof studentData === 'string') {
        try {
            student = JSON.parse(studentData);
        } catch (e) {
            console.error("Error parsing student data:", e);
            return c.json({ error: "Data corruption in database" }, 500);
        }
    } else {
        student = studentData;
    }

    // Case insensitive name check
    if (student.student_name.toLowerCase() !== cleanFullName.toLowerCase()) {
       console.log(`Name mismatch: DB=${student.student_name}, Input=${cleanFullName}`);
       return c.json({ error: "Invalid credentials (Name mismatch)" }, 401);
    }

    if (student.password !== cleanPassword) {
       console.log(`Password mismatch for roll: ${cleanRollNo}`);
       return c.json({ error: "Invalid credentials (Password mismatch)" }, 401);
    }

    return c.json({ student });
  } catch (error) {
    console.error("Login error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

app.post("/make-server-e0238e01/seed", async (c) => {
  try {
    const students: Student[] = await c.req.json();
    
    // Write in chunks
    const BATCH_SIZE = 50;
    console.log(`Seeding ${students.length} students...`);
    
    for (let i = 0; i < students.length; i += BATCH_SIZE) {
        const batchStudents = students.slice(i, i + BATCH_SIZE);
        const keys = batchStudents.map(s => `student:${s.rollno}`);
        // We store the whole student object as a stringified JSON value
        const values = batchStudents.map(s => JSON.stringify(s));
        
        await kv.mset(keys, values);
    }

    console.log("Seeding complete.");
    return c.json({ success: true, count: students.length });
  } catch (error) {
    console.error("Seed error:", error);
    return c.json({ error: "Failed to seed data: " + (error as Error).message }, 500);
  }
});

Deno.serve(app.fetch);

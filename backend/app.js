const express = require("express")
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();

//parse json
app.use(express.json())

// backend and front end might be deployed on diff services 
app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    next();
})

//test api
app.get("/test", (req, res) => {
    try {
        res.json({ message: "API is working" })
    } catch (error) {
        res.status(500).json({ error: "Internal Server Error" })
    }
})

//get all users
app.get("/users", async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

//get single user by id
app.get("/users/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const user = await prisma.user.findUnique({
            where: {
                id: parseInt(id)
            }
        });
        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ error: "User not found" })
        }
    } catch (error) {
        res.status(500).json({ error: "Internal Server Error" })
    }
})


//create a new user
app.post("/users", async (req, res) => {
    try {
        const { name, email } = req.body;
        const newUser = await prisma.user.create({
            data: {
                name,
                email
            }
        });
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ error: "Internal Server Error" })
    }
})

// update a user by id
app.put("/users/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;
        const updatedUser = await prisma.user.update({
            where: {
                id: parseInt(id)
            },
            data: {
                name,
                email
            }
        });
        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ error: "Internal Server Error" })
    }
})

// delete a user by id
app.delete("/users/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.user.delete({
            where: {
                id: parseInt(id)
            }
        });
        res.status(204).end();
    } catch (error) {
        res.status(500).json({ error: "Internal Server Error" })
    }
})

//run server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
import { Router } from "express";

const router: Router = Router();

router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        if(!username) {
            return res.status(400).json({ message: "Username is required" });
        }
        if(!password) {
            return res.status(400).json({ message: "Password is required" });
        }
        // will add prisma db logic here to check if user exists and password is correct

    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
});

router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        if(!username) {
            return res.status(400).json({ message: "Username is required" });
        }
        if(!password) {
            return res.status(400).json({ message: "Password is required" });
        }
        // will add prisma db logic here to check if user exists and password is correct

    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
});

export default router;
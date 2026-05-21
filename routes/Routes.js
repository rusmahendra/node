const express = require("express");
const router = express.Router();
const { signup, login } = require("../controllers/authController");
const {
    listUsers,
    createUser,
    updateUser,
    deleteUser,
} = require("../controllers/userController");

router.post("/signup", signup);
router.post("/login", login);
router.get("/userslist", listUsers);
router.post("/users", createUser);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);
module.exports = router;
const express = require("express");

const router = express.Router();
const { addTodo, getTodos, updateTodo, deleteTodo ,updateStatus} = require("../controllers/todo.controller");
const { authenticateToken } = require("../middleware/auth.middleware");

router.use(authenticateToken);

router.post("/addtodo", addTodo);
router.get("/gettodos", getTodos);
router.put("/updatetodo/:id", updateTodo);
router.patch("/updatetodo/:id", updateStatus);
router.delete("/deletetodo/:id", deleteTodo);

module.exports = router;
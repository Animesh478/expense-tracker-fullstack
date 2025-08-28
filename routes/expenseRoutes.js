const express = require("express");
const expenseController = require("../controller/expenseController");
const router = express.Router();

router.get("/", expenseController.getAllExpenses);
router.post("/", expenseController.createExpense);
router.delete("/:id", expenseController.deleteExpense);

module.exports = router;

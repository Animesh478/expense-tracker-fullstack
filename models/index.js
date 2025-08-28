const sequelize = require("../utils/dbConnection");
const Expense = require("./expenseModel");

const initModels = async () => {
  await sequelize.sync();
  console.log("Database synced");
};

module.exports = initModels;

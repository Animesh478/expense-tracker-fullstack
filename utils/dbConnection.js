const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
  }
);

// testing the connection
(async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection to database has been created");
  } catch (error) {
    console.log(error);
  }
})();

module.exports = sequelize;

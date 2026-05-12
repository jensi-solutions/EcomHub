import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import colors from "colors";
dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    logging: false,
  }
);

const dbConnection = async () => {
  try {        
    await sequelize.authenticate();

    console.log("✅ MySQL Database Connected Successfully".green);
    await sequelize.sync();
    console.log("Database Synced");
    
  } catch (error) {
    console.log(`❌ Database Connection Error: ${error}`.red);

    process.exit(1);
  }
};

export { sequelize };
export default dbConnection;


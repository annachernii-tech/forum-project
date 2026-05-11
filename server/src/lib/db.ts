import { Sequelize } from "sequelize";

const sequelize = new Sequelize("postgres://demo26:mypass123@localhost:5432/test");

export default sequelize;
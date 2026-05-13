const { DataTypes} = require("sequelize");
const db = require("../config/db");

const Todo = db.define("Todo", {
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },

    completed: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    }
});

module.exports = Todo;
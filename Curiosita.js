const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Curiosita = sequelize.define('Curiosita', {
    id_curiosita: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    aneddoto: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    opera_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: 'Curiosita',
    timestamps: false
});

module.exports = Curiosita;

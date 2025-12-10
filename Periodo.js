const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Periodo = sequelize.define('Periodo', {
    id_periodo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome_periodo: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    luogo: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    anno_inizio: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    anno_fine: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    stile: {
        type: DataTypes.STRING(200),
        allowNull: true
    }
}, {
    tableName: 'Periodo',
    timestamps: false
});

module.exports = Periodo;

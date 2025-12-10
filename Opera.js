const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Opera = sequelize.define('Opera', {
    id_opera: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    descrizione: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    significato: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    analisi_personaggio: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    palette_cromatica: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    tecniche_materiali_usate: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    anno_creazione: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    periodo_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: 'Opera',
    timestamps: false
});

module.exports = Opera;

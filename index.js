const sequelize = require('../config/database');
const Periodo = require('./Periodo');
const Opera = require('./Opera');
const Curiosita = require('./Curiosita');

// Relazioni
Periodo.hasMany(Opera, { foreignKey: 'periodo_id', as: 'opere' });
Opera.belongsTo(Periodo, { foreignKey: 'periodo_id', as: 'periodo' });

Opera.hasMany(Curiosita, { foreignKey: 'opera_id', as: 'curiosita' });
Curiosita.belongsTo(Opera, { foreignKey: 'opera_id', as: 'opera_ref' });

module.exports = {
    sequelize,
    Periodo,
    Opera,
    Curiosita
};

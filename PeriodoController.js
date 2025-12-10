const { Periodo, Opera } = require('../models');

exports.getAll = async (req, res) => {
    try {
        const periodi = await Periodo.findAll();
        res.json(periodi);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const periodo = await Periodo.findByPk(req.params.id, {
            include: [{ model: Opera, as: 'opere' }]
        });
        if (!periodo) return res.status(404).json({ error: 'Periodo non trovato' });
        res.json(periodo);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.create = async (req, res) => {
    try {
        const periodo = await Periodo.create(req.body);
        res.status(201).json(periodo);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.update = async (req, res) => {
    try {
        const [updated] = await Periodo.update(req.body, { where: { id_periodo: req.params.id } });
        if (!updated) return res.status(404).json({ error: 'Periodo non trovato' });
        const periodo = await Periodo.findByPk(req.params.id);
        res.json(periodo);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

exports.delete = async (req, res) => {
    try {
        const deleted = await Periodo.destroy({ where: { id_periodo: req.params.id } });
        if (!deleted) return res.status(404).json({ error: 'Periodo non trovato' });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

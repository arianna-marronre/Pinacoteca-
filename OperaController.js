const { Opera, Periodo, Curiosita } = require('../models');

exports.getAll = async (req, res) => {
    try {
        const whereClause = {};
        if (req.query.periodo_id) {
            whereClause.periodo_id = req.query.periodo_id;
        }
        const opere = await Opera.findAll({
            where: whereClause,
            include: [{ model: Periodo, as: 'periodo' }]
        });
        res.json(opere);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const opera = await Opera.findByPk(req.params.id, {
            include: [
                { model: Periodo, as: 'periodo' },
                { model: Curiosita, as: 'curiosita' }
            ]
        });
        if (!opera) return res.status(404).json({ error: 'Opera non trovata' });
        res.json(opera);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.create = async (req, res) => {
    try {
        const opera = await Opera.create(req.body);
        res.status(201).json(opera);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

exports.update = async (req, res) => {
    try {
        const [updated] = await Opera.update(req.body, { where: { id_opera: req.params.id } });
        if (!updated) return res.status(404).json({ error: 'Opera non trovata' });
        const opera = await Opera.findByPk(req.params.id);
        res.json(opera);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

exports.delete = async (req, res) => {
    try {
        const deleted = await Opera.destroy({ where: { id_opera: req.params.id } });
        if (!deleted) return res.status(404).json({ error: 'Opera non trovata' });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

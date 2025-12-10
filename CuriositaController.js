const { Curiosita } = require('../models');

exports.getAll = async (req, res) => {
    try {
        const curiosita = await Curiosita.findAll();
        res.json(curiosita);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.create = async (req, res) => {
    try {
        const curiosita = await Curiosita.create(req.body);
        res.status(201).json(curiosita);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

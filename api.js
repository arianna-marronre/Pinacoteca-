const express = require('express');
const router = express.Router();
const PeriodoController = require('../controllers/PeriodoController');
const OperaController = require('../controllers/OperaController');
const CuriositaController = require('../controllers/CuriositaController');
const AnalysisController = require('../controllers/AnalysisController');

// Periodi
router.get('/periodi', PeriodoController.getAll);
router.get('/periodi/:id', PeriodoController.getById);
router.post('/periodi', PeriodoController.create);
router.put('/periodi/:id', PeriodoController.update);
router.delete('/periodi/:id', PeriodoController.delete);

// Opere
router.get('/opere', OperaController.getAll);
router.get('/opere/:id', OperaController.getById);
router.post('/opere', OperaController.create);
router.put('/opere/:id', OperaController.update);
router.delete('/opere/:id', OperaController.delete);

// Curiosita
router.get('/curiosita', CuriositaController.getAll);
router.post('/curiosita', CuriositaController.create);

// Analysis Mock Services
router.get('/analysis/brushwork', AnalysisController.analyzeBrushwork);
router.get('/analysis/palette', AnalysisController.extractPalette);
router.post('/analysis/compare', AnalysisController.compareWorks);

module.exports = router;

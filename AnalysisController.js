exports.analyzeBrushwork = (req, res) => {
    // Mock analysis
    const analysis = {
        density: "High",
        direction: "Turbulent/Swirling",
        pressure: "Variable",
        technique: "Impasto",
        confidence: 0.95
    };
    res.json(analysis);
};

exports.extractPalette = (req, res) => {
    // Mock palette extraction based on typical Van Gogh colors
    const palette = [
        { hex: "#1c2e4a", name: "Midnight Blue", percentage: 40 },
        { hex: "#eeb902", name: "Chrome Yellow", percentage: 25 },
        { hex: "#4b6e28", name: "Olive Green", percentage: 15 },
        { hex: "#000000", name: "Ivory Black", percentage: 10 },
        { hex: "#f0f0f0", name: "Lead White", percentage: 10 }
    ];
    res.json(palette);
};

exports.compareWorks = (req, res) => {
    const { id1, id2 } = req.body;
    // Mock comparison
    res.json({
        similarity_score: 0.76,
        common_elements: ["Strong blue tones", "Expressive brushwork", "Nature theme"],
        differences: ["Lighting conditions", "Perspective depth"]
    });
};

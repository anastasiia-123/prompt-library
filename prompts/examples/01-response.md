```javascript
const express = require('express');
const router = express.Router();
router.post('/', (req, res) => {
    const { title, category } = req.body;
    if (!title || !category) return res.status(400).json({ error: "Missing fields" });
    res.status(201).json({ message: "Created successfully", data: { title, category } });
});
module.exports = router;
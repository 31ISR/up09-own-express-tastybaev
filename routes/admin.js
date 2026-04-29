const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const checkRole = require('../middleware/checkRole');
const db = require('../db/db');

router.use(authenticate);
router.use(checkRole('admin'));

router.get('/users', (req, res) => {
    const users = db.prepare('SELECT id, username, role FROM users').all();
    res.json(users);
});

router.get('/users/:id', (req, res) => {
    const user = db.prepare('SELECT id, username, role FROM users WHERE id = ?').get(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
});

router.delete('/users/:id', (req, res) => {
    const stmt = db.prepare('DELETE FROM users WHERE id = ?');
    const result = stmt.run(req.params.id);
    if (result.changes === 0) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted successfully' });
});

module.exports = router;
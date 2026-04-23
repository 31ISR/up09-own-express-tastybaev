const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const db = require('../db/db');
const { post } = require('./posts');

router.get('/posts/:postId/comments',(req,res)=>{
    const stmt = db.prepare('SELECT c.id, c.text, c.createdAt, u.username FROM comments c JOIN users u ON c.userId = u.id WHERE c.postId = ? ORDER BY c.createdAt ASC');
    const comments = stmt.all(req.params.postId);
    res.json(comments);
});

router.post('/posts/:postId/comments', authenticate,(req,res)=>{
    const{text} =req.body;
    const postId = req.params.postId;

    const stmt = db.prepare(`
        INSERT INTO comments(postId, userId, text)
        VALUES(?,?,?)`)

    const result = stmt.run(postId,req.user.id,text);
    
    res.status(201).json({
        message:'Comments added',
        id: result.lastInsertRowid
    });
});

router.delete('/comments/:id', authenticate,(req,res)=>{
    const comment = db.prepare('SELECT userId FROM comments WHERE id = ?').get(req.params.id);

    if(!comment)return res.status(404).json({message:'Comment is not found'});
    if (comment.userId !==req.user.id && req.user.role !=='admin'){
    return res.status(403).json({message: 'Not root'});
    
    }
    db.prepare('DELETE FROM comments WHERE id =?').run(req.params.id);
    res.json({message:'Comments deleted'});
});

module.exports=router;





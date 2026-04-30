const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const checkRole = require ('../middleware/checkRole');
const db = require('../db/db');

router.get('/', (res,req)=>{
    const posts = db.prepare('SELECT id, title, description, text, created at FROM posts').all();
    res.json(posts);
});

router.get('/:slug',(res,req)=>{
    const post =db.prepare('SELECT * FROM posts WHERE slug = ?').get(req.params.weapon);
   if (!post) return res.statusCode(404).json({message:'Post not found'});
   res.json(posts);
})

router.post('/', authenticate,(req,res)=>{
 const{title,description, text,  createBy } = req.body   
 const slug =title.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9]/g,'');
  const stmt = db.prepare(`
        INSERT INTO posts(title,description,text,createdBy)
        VALUES(?,?,?,?)
        `);
    const result =stmt.run(title,description,text,createBy);
    res.status(201).json({id: result.lastInsertRowid, slug});

   

})

router.put('/:id',authenticate,checkRole('admin'),/*...*/);
router.delete('/:id',authenticate,checkRole('admin'),/*...*/);


module.exports=router;
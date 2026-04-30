const jwt = require('jsonwebtoken');
const db = require('../db/db');

const authenticate = (req, res, next) => {
    const  authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer')){
        return res.status(401).json({message:'token error'})
    }

    const token = authHeader.split(' ')[1];

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err){
        return res.status(403).json({message:'not token'})
    }
    
}
module.exports=authenticate
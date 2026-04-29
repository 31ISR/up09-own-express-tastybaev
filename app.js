const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const doteenv = require('dotenv');

doteenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const admin = require('./routes/admin');
const posts = require('./routes/posts');
const auth = require('./routes/auth');
const commentRoutes = require('./routes/comments');

app.use('/routes/admin', admin);
app.use('/routes/posts', posts);
app.use('/api/comments', commentRoutes);
app.use('/routes/auth', auth);

app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to the Blog API',
        endpoints: {
            seed: 'db/seed',
            auth: '/routes/admin',
            posts: '/routes/posts',
            comments: '/routes/comments'
        }
    });
}
)
    
app.use((req,res)=> {
    res.status(404).json({ error: 'Endpoint not found' });
    tip:'Check the URL and try again.'
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
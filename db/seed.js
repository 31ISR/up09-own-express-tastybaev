const db =require('bettter-sqlite3');
const bcrypt = require('bcrypt');
const db = new db('blog.db');
const hashedAdmin = bcrypt.hashSync('admin123', 10);
const hashedUser = bcrypt.hashSync('user123', 10);

const insertUser = db.prepare(`
        INSERT OR IGNORE INTO users (username, email, password, role) VALUES (?, ?, ?, ?)
    `)

    insertUser.run('admin', 'admin@example.com', hashedAdmin, 'admin');
    insertUser.run('user', 'user@example.com', hashedUser, 'user');
    console.log('Users created successfully');

const getAdminId = db.prepare('SELECT id FROM users WHERE username = admin').get().id;
const getUserId = db.prepare('SELECT id FROM users WHERE username = user').get().id;

const insertPost = db.prepare(`
        INSERT OR IGNORE INTO posts (title, slug, description, text, createdBy) VALUES (?, ?, ?, ?, ?)
    `);

const postsData = [
        {
            title: 'Осада Каира (Siege of Cairo)',
            slug: 'siege-of-cairo',
            description: 'Битва за контроль над Каиром, стратегически важным городом в Египте.',
            text: 'В ходе осады Каира, силы союзников столкнулись с ожесточенным сопротивлением со стороны врага. Город был укреплен и защищен, что сделало его захват сложной задачей. Союзные войска использовали различные тактики, включая артиллерийские обстрелы и воздушные удары, чтобы ослабить оборону города. В конечном итоге, после нескольких недель боев, союзники смогли прорвать оборону и захватить контроль над Каиром, что стало важной победой в кампании.',
            createdBy: getAdminId
        },
        {
            title: 'Долина Мирак (Mirak Valley)',
            slug: 'mirak-valley',
            description: 'Битва в долине Мирак, где союзные силы столкнулись с ожесточенным сопротивлением врага.',
            text: 'В долине Мирак, союзные войска столкнулись с хорошо укрепленной позицией врага. Вражеские силы использовали природные укрытия и укрепления, чтобы затруднить продвижение союзников. Союзные войска применяли различные тактики, включая фланговые атаки и использование артиллерии для подавления вражеских позиций. Битва была напряженной и кровопролитной, но в конечном итоге союзники смогли прорвать оборону врага и захватить контроль над долиной Мирак, что стало важным шагом в кампании.'
        },
        {
            title:'Манхэттенский мост (Manhattan Bridge)',
            slug: 'manhattan-bridge',
            description: 'Битва за контроль над Манхэттенским мостом, стратегически важным объектом в Нью-Йорке.',
            text: 'В битве за Манхэттенский мост, союзные силы столкнулись с ожесточенным сопротивлением со стороны врага, который укрепил мост и использовал его как ключевую позицию для контроля над городом. Союзные войска применяли различные тактики, включая артиллерийские обстрелы и воздушные удары, чтобы ослабить оборону моста. Битва была напряженной и кровопролитной, но в конечном итоге союзники смогли прорвать оборону врага и захватить контроль над Манхэттенским мостом, что стало важной победой в кампании.'
        },
        {
            title: 'Operation Firestorm(battlefield 6)',
            slug: 'operation-firestorm',
            description: 'Битва за контроль над стратегически важным районом, известным как Operation Firestorm.',
            text: 'В битве за Operation Firestorm, союзные силы столкнулись с ожесточенным сопротивлением со стороны врага, который укрепил район и использовал его как ключевую позицию для контроля над территорией. Союзные войска применяли различные тактики, включая артиллерийские обстрелы и воздушные удары, чтобы ослабить оборону врага. Битва была напряженной и кровопролитной, но в конечном итоге союзники смогли прорвать оборону врага и захватить контроль над Operation Firestorm, что стало важной победой в кампании.'
        },
        {
            title: 'Contaminated Zone(battlefield 6)',
            slug: 'contaminated-zone',
            description: 'Битва за контроль над зараженной зоной, которая стала опасной территорией из-за химического загрязнения.',
            text: 'В битве за Contaminated Zone, союзные силы столкнулись с уникальными вызовами из-за химического загрязнения, которое сделало территорию опасной для жизни. Вражеские силы использовали эту зону как укрытие и ключевую позицию для контроля над территорией. Союзные войска применяли специальные тактики и оборудование для борьбы с химическим загрязнением, а также проводили артиллерийские обстрелы и воздушные удары, чтобы ослабить оборону врага. Битва была напряженной и сложной, но в конечном итоге союзники смогли прорвать оборону врага и захватить контроль над Contaminated Zone, что стало важной победой  в кампании.'
        }
    ];

    postsData.forEach(post => {
        insertPost.run(post.title, post.slug, post.description, post.text, post.createdBy);
    });

    console.log('Posts created successfully');

const commentsData = [
        {
            postId: 1,
            userId: getUserId,
            text: 'Отличная статья о битве за Каир! Очень информативно и интересно.'
        },
        {
            postId: 2,
            userId: getUserId,
            text: 'Спасибо за подробный обзор битвы в долине Мирак. Очень познавательно!'
        },
        {
            postId: 3,
            userId: getUserId,
            text: 'Битва за Манхэттенский мост была действительно напряженной. Спасибо за статью!'
        },
        {
            postId: 4,
            userId: getUserId,
            text: 'Очень интересная статья о битве за Operation Firestorm. Спасибо за информацию!'
        },
        {
            postId: 5,
            userId: getUserId,
            text: 'Спасибо за статью о битве за Contaminated Zone. Очень познавательно и интересно!'
        }
    ];

    commentsData.forEach(comment => {
        insertComment.run(comment.postId,comment.userId, comment.text);
    });

    console.log('Comments created successfully');

    console.log('Seed completed successfully');
    console.log('launching server...')

    db.close();

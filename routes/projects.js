const router = require('express').Router();
let Project = require('../models/project.model');

router.route('/').get((req, res) => {
    Project.find()
        .then(projects => res.json(projects))
        .catch(err => {
            // আসল Error টি Backend টার্মINAলে দেখানোর জন্য এই লাইনটি যোগ করা হলো
            console.error("ডেটাবেস থেকে ডেটা খুঁজতে গিয়ে সমস্যা:", err); 
            res.status(400).json('Error: ' + err);
        });
});

module.exports = router;
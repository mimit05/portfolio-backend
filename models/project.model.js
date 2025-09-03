// project.model.js

const mongoose = require('mongoose');

// 1. Schema ভ্যারিয়েবল তৈরি করা হলো
const Schema = mongoose.Schema;

// 2. আমাদের প্রজেক্টের Schema বা কাঠামো তৈরি করা হলো
const projectSchema = new Schema({
    title: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String, 
        required: true 
    },
    imageUrl: { 
        type: String, 
        required: true 
    },
    liveLink: { 
        type: String 
    },
    githubLink: { 
        type: String 
    },
}, {
    timestamps: true, // এটি স্বয়ংক্রিয়ভাবে 'createdAt' এবং 'updatedAt' সময় যোগ করবে
});

// 3. Schema থেকে Model তৈরি করা হলো
const Project = mongoose.model('Project', projectSchema);

// 4. Modelটিকে অন্য ফাইলে ব্যবহারের জন্য Export করা হলো
module.exports = Project;
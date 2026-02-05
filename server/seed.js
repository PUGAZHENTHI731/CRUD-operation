require('dotenv').config();
const mongoose = require('mongoose');
const Item = require('./models/Item');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/crud-app';

mongoose.connect(MONGO_URI)
    .then(async () => {
        console.log('Connected to MongoDB');

        // Clear existing data
        await Item.deleteMany({});
        console.log('Cleared existing items');

        // Create 50 dummy records
        const items = [];
        for (let i = 1; i <= 50; i++) {
            items.push({
                title: `Item ${i}`,
                description: `This is the description for item number ${i}. It is a simple example record.`,
                price: Math.floor(Math.random() * 100) + 1, // Random price 1-100
                imageUrl: ''
            });
        }

        await Item.insertMany(items);
        console.log('✅ Successfully seeded 50 items!');

        mongoose.connection.close();
    })
    .catch(err => {
        console.error(err);
        process.exit(1);
    });

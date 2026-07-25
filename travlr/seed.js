const mongoose = require('mongoose');
const fs = require('fs');

require('./models/trips');

const Trip = mongoose.model('Trip');

const dbURI = 'mongodb://localhost:27017/travlr';

mongoose.connect(dbURI)
.then(() => {
    console.log('MongoDB connected');

    const trips = JSON.parse(
        fs.readFileSync('./data/trips.json', 'utf8')
    );

    Trip.deleteMany({})
        .then(() => {
            return Trip.insertMany(trips);
        })
        .then(() => {
            console.log('Trips added to database');
            mongoose.connection.close();
        })
        .catch(err => {
            console.log(err);
            mongoose.connection.close();
        });

})
.catch(err => {
    console.log('Database connection error:', err);
});
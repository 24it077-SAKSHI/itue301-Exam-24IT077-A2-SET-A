
require('dotenv').config();
const mongoose = require('mongoose');
const Hub = require('./models/Hub');

const hubs = [
  {
    name: 'Bharuch Central Hub',
    city: 'Bharuch',
    pincode: '392001',
    isOperational: true
  },
  {
    name: 'Vadodara Main Hub',
    city: 'Vadodara',
    pincode: '390001',
    isOperational: true
  },
  {
    name: 'Ahmedabad Delivery Hub',
    city: 'Ahmedabad',
    pincode: '380001',
    isOperational: true
  }
];

async function seedHubs() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    for (const hub of hubs) {
      await Hub.findOneAndUpdate(
        { pincode: hub.pincode },
        { $set: hub },
        { upsert: true, new: true }
      );
    }

    console.log('All sample hubs added successfully!');
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedHubs();

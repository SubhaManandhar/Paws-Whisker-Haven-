require('dotenv').config();
const { Service } = require('./models');
const { sequelize } = require('./config/database');

const insertServices = async () => {
  try {
    // Sync the database first
    await sequelize.sync();
    console.log('Database synced');

    // Insert sample services
    const services = await Service.bulkCreate([
      {
        name: 'Dog Walking',
        description: 'Professional dog walking service for 30 minutes',
        price: 25.00,
        duration: 30,
        category: 'walking'
      },
      {
        name: 'Pet Grooming',
        description: 'Complete grooming service including bath, nail trim, and styling',
        price: 65.00,
        duration: 120,
        category: 'grooming'
      },
      {
        name: 'Pet Feeding',
        description: 'Daily feeding and basic care while you\'re away',
        price: 20.00,
        duration: 15,
        category: 'feeding'
      },
      {
        name: 'Vet Visit Companion',
        description: 'Accompany your pet to veterinary appointments',
        price: 45.00,
        duration: 60,
        category: 'vet_visits'
      },
      {
        name: 'Pet Training Session',
        description: 'Basic obedience training for your pet',
        price: 80.00,
        duration: 60,
        category: 'training'
      },
      {
        name: 'Pet Boarding',
        description: 'Overnight care for your pet in our facility',
        price: 50.00,
        duration: 1440, // 24 hours in minutes
        category: 'boarding'
      }
    ], { ignoreDuplicates: true });

    console.log('Sample services inserted successfully!');
    console.log(`Inserted ${services.length} services`);
    process.exit(0);
  } catch (error) {
    console.error('Error inserting services:', error);
    process.exit(1);
  }
};

insertServices();

require('dotenv').config();
const { User, Pet, Service, Booking, Testimonial, FAQ, Contact, Gallery } = require('./models');
const bcrypt = require('bcryptjs');

const insertSampleData = async () => {
  try {
    // Insert sample users
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    const users = await User.bulkCreate([
      {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '555-0123',
        password: hashedPassword,
        address: '123 Main St, City, State'
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '555-0124',
        password: hashedPassword,
        address: '456 Oak Ave, City, State'
      }
    ], { ignoreDuplicates: true });

    console.log('Sample users inserted');

    // Insert sample pets
    const pets = await Pet.bulkCreate([
      {
        name: 'Buddy',
        type: 'dog',
        breed: 'Golden Retriever',
        age: 3,
        weight: 30.5,
        ownerId: 1
      },
      {
        name: 'Whiskers',
        type: 'cat',
        breed: 'Persian',
        age: 2,
        weight: 8.2,
        ownerId: 2
      }
    ], { ignoreDuplicates: true });

    console.log('Sample pets inserted');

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
      }
    ], { ignoreDuplicates: true });

    console.log('Sample services inserted');

    // Insert sample bookings
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const bookings = await Booking.bulkCreate([
      {
        serviceId: 1,
        petId: 1,
        userId: 1,
        bookingDate: tomorrow.toISOString().split('T')[0],
        bookingTime: '10:00:00',
        status: 'pending',
        notes: 'Buddy is very friendly and loves treats',
        totalPrice: 25.00
      },
      {
        serviceId: 2,
        petId: 2,
        userId: 2,
        bookingDate: tomorrow.toISOString().split('T')[0],
        bookingTime: '14:00:00',
        status: 'confirmed',
        notes: 'Whiskers needs gentle handling',
        totalPrice: 65.00
      }
    ], { ignoreDuplicates: true });

    console.log('Sample bookings inserted');

    // Insert sample testimonials
    const testimonials = await Testimonial.bulkCreate([
      {
        authorName: 'Sarah Johnson',
        authorEmail: 'sarah@example.com',
        message: 'Amazing service! My dog Buddy absolutely loves the walks. The staff is professional and caring.',
        rating: 5,
        petName: 'Buddy',
        serviceUsed: 'Dog Walking',
        isApproved: true
      },
      {
        authorName: 'Mike Wilson',
        authorEmail: 'mike@example.com',
        message: 'Great grooming service. My cat came back looking beautiful and well-cared for.',
        rating: 5,
        petName: 'Fluffy',
        serviceUsed: 'Pet Grooming',
        isApproved: true
      }
    ], { ignoreDuplicates: true });

    console.log('Sample testimonials inserted');

    // Insert sample FAQs
    const faqs = await FAQ.bulkCreate([
      {
        question: 'What are your operating hours?',
        answer: 'We operate Monday to Friday from 8 AM to 6 PM, and weekends from 9 AM to 5 PM.',
        category: 'general',
        order: 1
      },
      {
        question: 'Do you provide emergency services?',
        answer: 'Yes, we offer emergency pet care services 24/7. Additional charges may apply for emergency calls.',
        category: 'services',
        order: 2
      }
    ], { ignoreDuplicates: true });

    console.log('Sample FAQs inserted');

    console.log('All sample data inserted successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error inserting sample data:', error);
    process.exit(1);
  }
};

insertSampleData();

const { sequelize } = require('./config/database');
const { User, Pet, Service, Booking, Testimonial, FAQ, Contact, Gallery } = require('./models');

const seedData = async () => {
  try {
    // Sync database
    await sequelize.sync({ force: true });
    console.log('Database synchronized');

    // Seed Services
    const services = await Service.bulkCreate([
      {
        name: 'Dog Walking',
        description: 'Professional dog walking service for busy pet owners. Our experienced walkers ensure your dog gets the exercise and attention they need.',
        price: 25.00,
        duration: 30,
        category: 'walking'
      },
      {
        name: 'Pet Feeding',
        description: 'Reliable pet feeding service for when you\'re away. We follow your pet\'s specific dietary requirements and schedule.',
        price: 15.00,
        duration: 15,
        category: 'feeding'
      },
      {
        name: 'Pet Grooming',
        description: 'Complete grooming service including bathing, brushing, nail trimming, and styling for dogs and cats.',
        price: 60.00,
        duration: 120,
        category: 'grooming'
      },
      {
        name: 'Vet Visit Companion',
        description: 'We accompany your pet to veterinary appointments and provide transportation if needed.',
        price: 40.00,
        duration: 90,
        category: 'vet_visits'
      },
      {
        name: 'Basic Training',
        description: 'Basic obedience training for puppies and adult dogs. Includes sit, stay, come, and leash training.',
        price: 80.00,
        duration: 60,
        category: 'training'
      },
      {
        name: 'Pet Boarding',
        description: 'Overnight pet boarding in a safe, comfortable environment when you\'re traveling.',
        price: 50.00,
        duration: 1440, // 24 hours
        category: 'boarding'
      }
    ]);

    // Seed Users
    const users = await User.bulkCreate([
      {
        name: 'Sarah Johnson',
        email: 'sarah.johnson@email.com',
        phone: '555-0101',
        address: '123 Oak Street, Anytown, ST 12345'
      },
      {
        name: 'Mike Chen',
        email: 'mike.chen@email.com',
        phone: '555-0102',
        address: '456 Pine Avenue, Anytown, ST 12345'
      },
      {
        name: 'Emily Davis',
        email: 'emily.davis@email.com',
        phone: '555-0103',
        address: '789 Maple Drive, Anytown, ST 12345'
      }
    ]);

    // Seed Pets
    const pets = await Pet.bulkCreate([
      {
        name: 'Buddy',
        type: 'dog',
        breed: 'Golden Retriever',
        age: 3,
        weight: 65.5,
        ownerId: users[0].id
      },
      {
        name: 'Whiskers',
        type: 'cat',
        breed: 'Persian',
        age: 2,
        weight: 8.2,
        ownerId: users[1].id
      },
      {
        name: 'Rocky',
        type: 'dog',
        breed: 'German Shepherd',
        age: 5,
        weight: 75.0,
        ownerId: users[2].id
      },
      {
        name: 'Luna',
        type: 'cat',
        breed: 'Siamese',
        age: 1,
        weight: 6.8,
        ownerId: users[0].id
      }
    ]);

    // Seed Bookings
    const bookings = await Booking.bulkCreate([
      {
        serviceId: services[0].id, // Dog Walking
        petId: pets[0].id, // Buddy
        userId: users[0].id,
        bookingDate: '2025-07-25',
        bookingTime: '10:00:00',
        status: 'confirmed',
        totalPrice: services[0].price,
        notes: 'Buddy loves to play fetch in the park'
      },
      {
        serviceId: services[2].id, // Pet Grooming
        petId: pets[1].id, // Whiskers
        userId: users[1].id,
        bookingDate: '2025-07-26',
        bookingTime: '14:00:00',
        status: 'pending',
        totalPrice: services[2].price,
        notes: 'Please be gentle, Whiskers is nervous around strangers'
      },
      {
        serviceId: services[1].id, // Pet Feeding
        petId: pets[2].id, // Rocky
        userId: users[2].id,
        bookingDate: '2025-07-27',
        bookingTime: '08:00:00',
        status: 'confirmed',
        totalPrice: services[1].price,
        notes: 'Rocky eats twice a day - morning and evening'
      }
    ]);

    // Seed Testimonials
    const testimonials = await Testimonial.bulkCreate([
      {
        authorName: 'Sarah Johnson',
        authorEmail: 'sarah.johnson@email.com',
        message: 'Amazing service! The team took such great care of Buddy during our vacation. He came back happy and well-exercised. Highly recommend!',
        rating: 5,
        petName: 'Buddy',
        serviceUsed: 'Dog Walking & Boarding',
        isApproved: true
      },
      {
        authorName: 'Mike Chen',
        authorEmail: 'mike.chen@email.com',
        message: 'Professional grooming service. Whiskers looked absolutely beautiful after the grooming session. The staff was gentle and caring.',
        rating: 5,
        petName: 'Whiskers',
        serviceUsed: 'Pet Grooming',
        isApproved: true
      },
      {
        authorName: 'Emily Davis',
        authorEmail: 'emily.davis@email.com',
        message: 'Reliable and trustworthy pet care. I never worry about Rocky when I leave him with Paws & Whisker Haven. They send updates throughout the day!',
        rating: 5,
        petName: 'Rocky',
        serviceUsed: 'Pet Feeding',
        isApproved: true
      },
      {
        authorName: 'David Wilson',
        authorEmail: 'david.wilson@email.com',
        message: 'Great value for money. The pet walking service is exactly what my busy schedule needed. My dog is always excited to see the walker!',
        rating: 4,
        petName: 'Max',
        serviceUsed: 'Dog Walking',
        isApproved: true
      }
    ]);

    // Seed FAQs
    const faqs = await FAQ.bulkCreate([
      {
        question: 'What services do you offer?',
        answer: 'We offer a comprehensive range of pet care services including dog walking, pet feeding, grooming, vet visit companionship, basic training, and pet boarding.',
        category: 'services',
        order: 1
      },
      {
        question: 'How do I book a service?',
        answer: 'You can book our services through our website by filling out the booking form, or you can call us directly. We\'ll confirm your appointment within 24 hours.',
        category: 'booking',
        order: 2
      },
      {
        question: 'Are your staff members trained and insured?',
        answer: 'Yes, all our staff members are professionally trained in pet care and animal behavior. We are fully insured and bonded for your peace of mind.',
        category: 'safety',
        order: 3
      },
      {
        question: 'What if my pet has special needs or medical requirements?',
        answer: 'We can accommodate pets with special needs. Please inform us of any medical requirements, dietary restrictions, or behavioral concerns when booking our services.',
        category: 'special_needs',
        order: 4
      },
      {
        question: 'Do you offer emergency pet care services?',
        answer: 'While we don\'t provide emergency veterinary services, we can accompany your pet to emergency vet visits and provide immediate care coordination.',
        category: 'emergency',
        order: 5
      },
      {
        question: 'How much do your services cost?',
        answer: 'Our pricing varies by service type and duration. Dog walking starts at $25, pet feeding at $15, and grooming at $60. Contact us for a detailed quote.',
        category: 'pricing',
        order: 6
      }
    ]);

    // Seed Gallery
    const gallery = await Gallery.bulkCreate([
      {
        title: 'Happy Golden Retriever',
        description: 'Buddy enjoying his daily walk in the park',
        imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400',
        altText: 'Golden Retriever playing in park',
        category: 'dogs',
        order: 1
      },
      {
        title: 'Grooming Session',
        description: 'Professional grooming service in action',
        imageUrl: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400',
        altText: 'Pet grooming session',
        category: 'services',
        order: 2
      },
      {
        title: 'Persian Cat',
        description: 'Beautiful Persian cat after grooming',
        imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400',
        altText: 'Persian cat portrait',
        category: 'cats',
        order: 3
      },
      {
        title: 'German Shepherd',
        description: 'Rocky during his training session',
        imageUrl: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=400',
        altText: 'German Shepherd in training',
        category: 'dogs',
        order: 4
      },
      {
        title: 'Siamese Cat',
        description: 'Luna relaxing after feeding time',
        imageUrl: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400',
        altText: 'Siamese cat relaxing',
        category: 'cats',
        order: 5
      },
      {
        title: 'Pet Boarding Facility',
        description: 'Safe and comfortable boarding environment',
        imageUrl: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400',
        altText: 'Pet boarding facility',
        category: 'services',
        order: 6
      }
    ]);

    console.log('Seed data created successfully!');
    console.log(`Created ${services.length} services`);
    console.log(`Created ${users.length} users`);
    console.log(`Created ${pets.length} pets`);
    console.log(`Created ${bookings.length} bookings`);
    console.log(`Created ${testimonials.length} testimonials`);
    console.log(`Created ${faqs.length} FAQs`);
    console.log(`Created ${gallery.length} gallery items`);

  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    await sequelize.close();
  }
};

// Run the seed function if this file is executed directly
if (require.main === module) {
  seedData();
}

module.exports = seedData;

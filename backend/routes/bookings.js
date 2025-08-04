const express = require('express');
const { Booking, User, Pet, Service } = require('../models');

const router = express.Router();

// Get all bookings
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone'] },
        { model: Pet, as: 'pet', attributes: ['id', 'name', 'type', 'breed'] },
        { model: Service, as: 'service', attributes: ['id', 'name', 'description', 'price'] }
      ],
      order: [['bookingDate', 'DESC'], ['bookingTime', 'DESC']]
    });
    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get bookings by user
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const bookings = await Booking.findAll({
      where: { userId },
      include: [
        { model: Pet, as: 'pet', attributes: ['id', 'name', 'type', 'breed'] },
        { model: Service, as: 'service', attributes: ['id', 'name', 'description', 'price'] }
      ],
      order: [['bookingDate', 'DESC'], ['bookingTime', 'DESC']]
    });
    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new booking
router.post('/', async (req, res) => {
  try {
    const { serviceId, petId, userId, bookingDate, bookingTime, notes, ownerName, ownerEmail, ownerPhone, petName, petType } = req.body;
    
    console.log('Received booking request:', {
      serviceId, petId, userId, bookingDate, bookingTime, notes,
      ownerName, ownerEmail, ownerPhone, petName, petType
    });

    // Get service to calculate price
    const service = await Service.findByPk(serviceId);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    let finalUserId = userId || 1;
    let finalPetId = petId || 1;

    // If owner information is provided, create or find user
    if (ownerName && ownerEmail) {
      console.log('Creating/finding user with:', { ownerName, ownerEmail });
      let user = await User.findOne({ where: { email: ownerEmail } });
      if (!user) {
        user = await User.create({
          name: ownerName,
          email: ownerEmail,
          phone: ownerPhone || '',
          address: 'Address not provided'
        });
        console.log('Created new user:', user.id);
      } else {
        console.log('Found existing user:', user.id);
      }
      finalUserId = user.id;

      // If pet information is provided, create pet for this user
      if (petName && petType) {
        console.log('Creating pet with:', { petName, petType, ownerId: finalUserId });
        const pet = await Pet.create({
          name: petName,
          type: petType,
          breed: 'Not specified',
          age: 1, // Default age
          weight: 10.0, // Default weight
          ownerId: finalUserId
        });
        console.log('Created new pet:', pet.id);
        finalPetId = pet.id;
      }
    }

    console.log('Final IDs - User:', finalUserId, 'Pet:', finalPetId);

    // Create booking with actual user/pet IDs
    const booking = await Booking.create({
      serviceId,
      petId: finalPetId,
      userId: finalUserId,
      bookingDate,
      bookingTime,
      notes,
      totalPrice: service.price
    });

    // Return simple booking confirmation
    res.status(201).json({
      id: booking.id,
      serviceId: booking.serviceId,
      serviceName: service.name,
      servicePrice: service.price,
      bookingDate: booking.bookingDate,
      bookingTime: booking.bookingTime,
      status: booking.status,
      totalPrice: booking.totalPrice,
      notes: booking.notes,
      message: 'Booking created successfully!'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update booking status
router.patch('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const booking = await Booking.findByPk(id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    await booking.update({ status });

    const updatedBooking = await Booking.findByPk(id, {
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone'] },
        { model: Pet, as: 'pet', attributes: ['id', 'name', 'type', 'breed'] },
        { model: Service, as: 'service', attributes: ['id', 'name', 'description', 'price'] }
      ]
    });

    res.json(updatedBooking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update booking status
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const booking = await Booking.findByPk(id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    await booking.update({ status, notes });

    const updatedBooking = await Booking.findByPk(id, {
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone'] },
        { model: Pet, as: 'pet', attributes: ['id', 'name', 'type', 'breed'] },
        { model: Service, as: 'service', attributes: ['id', 'name', 'description', 'price'] }
      ]
    });

    res.json(updatedBooking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete booking
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findByPk(id);
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    await booking.destroy();
    res.json({ message: 'Booking deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

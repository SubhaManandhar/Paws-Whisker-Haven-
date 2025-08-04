const User = require('./User');
const Pet = require('./Pet');
const Service = require('./Service');
const Booking = require('./Booking');
const Testimonial = require('./Testimonial');
const FAQ = require('./FAQ');
const Contact = require('./Contact');
const Gallery = require('./Gallery');

// Define associations
User.hasMany(Pet, { foreignKey: 'ownerId', as: 'pets' });
Pet.belongsTo(User, { foreignKey: 'ownerId', as: 'owner' });

User.hasMany(Booking, { foreignKey: 'userId', as: 'bookings' });
Booking.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Pet.hasMany(Booking, { foreignKey: 'petId', as: 'bookings' });
Booking.belongsTo(Pet, { foreignKey: 'petId', as: 'pet' });

Service.hasMany(Booking, { foreignKey: 'serviceId', as: 'bookings' });
Booking.belongsTo(Service, { foreignKey: 'serviceId', as: 'service' });

module.exports = {
  User,
  Pet,
  Service,
  Booking,
  Testimonial,
  FAQ,
  Contact,
  Gallery
};

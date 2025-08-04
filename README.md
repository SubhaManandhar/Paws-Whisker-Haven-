# 🐾 Paws & Whisker Haven - Pet Care Booking Platform

A comprehensive full-stack pet care booking platform that connects pet owners with professional pet care services. Built with modern web technologies to provide a seamless experience for both pet owners and service providers.

## ✨ Features

### Frontend Features
- **Homepage** with welcome message and brand logo
- **Pet Care Services** listing (feeding, walking, grooming, vet visits, training, boarding)
- **Contact Form** with validation (Name, Email, Phone, Message)
- **About Us** section with team information
- **Image Gallery** with category filtering
- **Booking System** for scheduling pet care services
- **Testimonials** section with customer reviews
- **FAQ** section with search functionality
- **Responsive Navigation** bar and footer
- **Mobile-friendly** responsive design

### Backend Features
- **RESTful API** for all data operations
- **Booking Management** system
- **Contact Form** submission handling
- **Service Management** with categories
- **Testimonials CRUD** operations
- **Gallery Management** with image handling
- **FAQ Management** system
- **User Authentication** with JWT

## 🛠️ Tech Stack

### Frontend
- **Vite** - Fast build tool and development server
- **React 18** - Modern React with hooks
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **CSS3** - Modern styling with Grid and Flexbox

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **Sequelize** - ORM for database operations
- **MySQL** - Relational database
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

## 📁 Project Structure

```
paws-whisker-haven/
├── src/                          # Frontend source code
│   ├── components/               # Reusable React components
│   │   ├── Navbar.jsx           # Navigation component
│   │   ├── Footer.jsx           # Footer component
│   │   └── *.css                # Component styles
│   ├── pages/                    # Page components
│   │   ├── Home.jsx             # Homepage
│   │   ├── Services.jsx         # Services listing
│   │   ├── Gallery.jsx          # Image gallery
│   │   ├── About.jsx            # About us page
│   │   ├── Contact.jsx          # Contact form
│   │   ├── Booking.jsx          # Booking form
│   │   ├── Testimonials.jsx     # Customer reviews
│   │   ├── FAQ.jsx              # Frequently asked questions
│   │   └── *.css                # Page styles
│   ├── services/                 # API service functions
│   │   └── api.js               # Centralized API calls
│   ├── App.jsx                  # Main application component
│   └── main.jsx                 # Application entry point
├── backend/                      # Backend source code
│   ├── config/                   # Configuration files
│   │   └── database.js          # Database connection
│   ├── models/                   # Sequelize models
│   │   ├── User.js              # User model
│   │   ├── Pet.js               # Pet model
│   │   ├── Service.js           # Service model
│   │   ├── Booking.js           # Booking model
│   │   ├── Testimonial.js       # Testimonial model
│   │   ├── FAQ.js               # FAQ model
│   │   ├── Contact.js           # Contact model
│   │   ├── Gallery.js           # Gallery model
│   │   └── index.js             # Model associations
│   ├── routes/                   # API routes
│   │   ├── auth.js              # Authentication routes
│   │   ├── bookings.js          # Booking management
│   │   ├── services.js          # Service management
│   │   ├── testimonials.js      # Testimonial CRUD
│   │   ├── faqs.js              # FAQ management
│   │   ├── contact.js           # Contact form handling
│   │   └── gallery.js           # Gallery management
│   ├── server.js                # Express server setup
│   ├── seedData.js              # Database seed script
│   └── .env                     # Environment variables
└── public/                       # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd paws-whisker-haven
```

2. **Install frontend dependencies**
```bash
npm install
```

3. **Install backend dependencies**
```bash
cd backend
npm install
```

4. **Set up environment variables**
Create a `.env` file in the backend directory:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=paws_whisker_haven
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

5. **Set up the database**
- Create a MySQL database named `paws_whisker_haven`
- The application will automatically create tables when you start the server

6. **Seed the database (optional)**
```bash
cd backend
node seedData.js
```

### Running the Application

1. **Start the backend server**
```bash
cd backend
npm run dev
```
Backend will run on http://localhost:3000

2. **Start the frontend development server**
```bash
# In the root directory
npm run dev
```
Frontend will run on http://localhost:5173

## 📊 Database Schema

### Core Models
- **Users**: Pet owner information
- **Pets**: Pet details linked to owners
- **Services**: Available pet care services
- **Bookings**: Service appointments
- **Testimonials**: Customer reviews
- **FAQs**: Frequently asked questions
- **Contacts**: Contact form submissions
- **Gallery**: Pet and service images

### Relationships
- Users → Pets (One-to-Many)
- Users → Bookings (One-to-Many)
- Pets → Bookings (One-to-Many)
- Services → Bookings (One-to-Many)

## 🎨 Design Features

- **Modern Gradient Design** with blue/purple color scheme
- **Responsive Layout** that works on all devices
- **Interactive Components** with hover effects and animations
- **Clean Typography** with good readability
- **Accessible Design** following web accessibility guidelines

## 🔧 API Endpoints

### Services
- `GET /api/services` - Get all services
- `GET /api/services/category/:category` - Get services by category
- `POST /api/services` - Create new service

### Bookings
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/user/:userId` - Get user bookings
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Delete booking

### Testimonials
- `GET /api/testimonials` - Get approved testimonials
- `POST /api/testimonials` - Submit new testimonial
- `PUT /api/testimonials/:id` - Update testimonial
- `DELETE /api/testimonials/:id` - Delete testimonial

### Contact
- `GET /api/contact` - Get contact submissions
- `POST /api/contact` - Submit contact form

### FAQs
- `GET /api/faqs` - Get all FAQs
- `GET /api/faqs/category/:category` - Get FAQs by category
- `POST /api/faqs` - Create new FAQ

### Gallery
- `GET /api/gallery` - Get gallery items
- `GET /api/gallery/category/:category` - Get gallery by category

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (320px - 767px)

## 🔒 Security Features

- **Password Hashing** using bcryptjs
- **JWT Authentication** for secure API access
- **Input Validation** on all forms
- **CORS Configuration** for secure cross-origin requests
- **Environment Variables** for sensitive data

## 🚀 Deployment

### Frontend Deployment (Netlify/Vercel)
```bash
npm run build
# Upload dist/ folder to your hosting provider
```

### Backend Deployment (Heroku/Railway)
- Set up environment variables on your hosting platform
- Configure MySQL database connection
- Deploy using your platform's deployment process

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- **Development Team** - Full-stack implementation
- **Design Team** - UI/UX design

## 🙏 Acknowledgments

- Pet care industry best practices
- Modern web development patterns
- User experience design principles
- Accessibility guidelines

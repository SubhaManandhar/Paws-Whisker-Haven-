<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Paws & Whisker Haven - Pet Care Booking Platform

This is a full-stack pet care booking platform built with:

## Frontend
- **Framework**: Vite + React (JSX)
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: CSS with CSS Grid and Flexbox

## Backend
- **Framework**: Node.js with Express
- **Database**: MySQL with Sequelize ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing

## Project Structure
- `/src/components/` - Reusable React components (Navbar, Footer)
- `/src/pages/` - Page components (Home, Services, Gallery, etc.)
- `/src/services/` - API service functions
- `/backend/` - Express server code
- `/backend/models/` - Sequelize database models
- `/backend/routes/` - API route handlers
- `/backend/config/` - Database configuration

## Key Features
- Pet care service listings (walking, feeding, grooming, vet visits)
- Online booking system
- Contact form
- Image gallery
- Testimonials section
- FAQ system
- Responsive design

## Database Models
- Users (pet owners)
- Pets (associated with users)
- Services (care services offered)
- Bookings (service appointments)
- Testimonials (customer reviews)
- FAQs (frequently asked questions)
- Contact (contact form submissions)
- Gallery (pet and service images)

## Development Guidelines
- Use functional components with React hooks
- Follow REST API conventions
- Implement proper error handling
- Use CSS classes following BEM-like naming
- Ensure responsive design for mobile devices
- Maintain consistent styling across components

## Environment Setup
- Frontend runs on port 5173 (Vite default)
- Backend runs on port 5000
- MySQL database connection required
- Environment variables in `.env` file

When contributing to this project, ensure that:
1. All new components follow the existing file structure
2. API calls use the centralized service functions
3. Styling maintains the gradient color scheme (blues/purples)
4. Forms include proper validation and error handling
5. Components are responsive and accessible

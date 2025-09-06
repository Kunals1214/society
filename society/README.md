# Society Management System

A comprehensive Django REST API backend for managing residential societies with features for apartment management, maintenance requests, visitor management, and more.

## Features

- **User Management**: Multi-role authentication (Admin, Resident, Security, Maintenance)
- **Apartment Management**: Buildings, apartments, and occupancy tracking
- **Maintenance System**: Request tracking and billing
- **Complaint Management**: Issue reporting and resolution
- **Visitor Management**: QR code-based visitor tracking
- **Amenities Booking**: Clubhouse, gym, and facility reservations
- **Notifications**: Real-time notifications system

## Tech Stack

- Django 4.2
- Django REST Framework
- PostgreSQL
- Redis (for Celery)
- JWT Authentication
- Celery for background tasks

## Quick Start

1. **Clone and Setup**
   \`\`\`bash
   git clone <repository-url>
   cd society-management
   cp .env.example .env
   # Edit .env with your configuration
   \`\`\`

2. **Install Dependencies**
   \`\`\`bash
   pip install -r requirements.txt
   \`\`\`

3. **Database Setup**
   \`\`\`bash
   python manage.py makemigrations
   python manage.py migrate
   python manage.py createsuperuser
   \`\`\`

4. **Run Development Server**
   \`\`\`bash
   python manage.py runserver
   \`\`\`

## Docker Setup

\`\`\`bash
# Build and run with Docker
docker-compose up --build

# Run migrations in Docker
docker-compose exec web python manage.py migrate
\`\`\`

## API Endpoints

- `/api/auth/` - Authentication endpoints
- `/api/apartments/` - Apartment management
- `/api/maintenance/` - Maintenance requests
- `/api/complaints/` - Complaint system
- `/api/visitors/` - Visitor management
- `/api/amenities/` - Amenity bookings
- `/api/notifications/` - Notifications

## Project Structure

\`\`\`
society_management/
├── accounts/           # User management
├── apartments/         # Building & apartment management
├── maintenance/        # Maintenance requests & billing
├── complaints/         # Complaint system
├── visitors/          # Visitor management
├── amenities/         # Amenity booking system
├── notifications/     # Notification system
└── society_management/ # Main project settings
\`\`\`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

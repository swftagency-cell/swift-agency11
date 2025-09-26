# Swift Agency Website

A modern digital marketing agency website with separated backend and frontend architecture.

## Project Structure

```
swift-agency/
├── backend/                 # Server-side code
│   ├── admin/              # Admin panel PHP files
│   ├── api/                # API endpoints
│   ├── config/             # Configuration files
│   ├── database/           # Database setup and models
│   ├── includes/           # PHP includes (email functionality)
│   ├── routes/             # Express.js routes
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   └── vercel.json         # Backend deployment config
├── frontend/               # Client-side code
│   ├── css/                # Stylesheets
│   ├── js/                 # JavaScript files
│   ├── images/             # Static images
│   ├── *.html              # HTML pages
│   └── ...
├── .env.example            # Environment variables template
├── .gitignore              # Git ignore rules
├── package.json            # Root package.json
├── vercel.json             # Main deployment config
└── README.md               # This file
```

## Features

- **Appointment Booking System**: Schedule consultations and meetings
- **AI Chatbot**: Interactive customer support
- **Contact Forms**: Multiple contact and enquiry forms
- **Newsletter Signup**: Email subscription management
- **Admin Panel**: Backend management interface
- **Responsive Design**: Mobile-friendly interface

## Technology Stack

### Backend
- **Node.js** with Express.js
- **SQLite** database
- **PHP** for admin functionality
- **Nodemailer** for email services
- **OpenAI API** for chatbot functionality

### Frontend
- **HTML5** semantic markup
- **CSS3** with modern animations
- **Vanilla JavaScript** for interactivity
- **Responsive design** principles

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm (v8 or higher)
- PHP (for admin panel)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/swftagency-cell/swift-agency.git
   cd swift-agency
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development server**
   ```bash
   # From the backend directory
   npm run dev
   
   # Or from the root directory
   npm start
   ```

### Environment Variables

Create a `.env` file in the root directory with:

```env
NODE_ENV=development
PORT=3000
OPENAI_API_KEY=your_openai_api_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

## Deployment

### Vercel Deployment

The project is configured for Vercel deployment:

```bash
# Deploy to Vercel
vercel --prod
```

### Local Development

```bash
# Start backend server
cd backend
npm run dev

# Server runs on http://localhost:3000
```

## API Endpoints

- `GET /` - Main website
- `GET /booking` - Booking page
- `POST /api/appointments` - Create appointment
- `POST /api/enquiry` - Submit enquiry
- `POST /api/chatbot` - Chatbot interaction
- `POST /api/newsletter` - Newsletter signup
- `GET /api/health` - Health check

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Contact

- Website: [swftagency.com](https://swftagency.com)
- Email: swftagency.cell@gmail.com
- GitHub: [@swftagency-cell](https://github.com/swftagency-cell)
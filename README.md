# Swift Agency - Node.js Backend

This project has been successfully converted from PHP to Node.js, providing a modern, scalable backend solution.

## 🚀 Features

- **Node.js & Express**: Fast and lightweight web framework
- **SQLite Database**: File-based database for easy deployment
- **Email Integration**: Automated email notifications using Nodemailer
- **Security**: Helmet for security headers, rate limiting, CORS support
- **API Endpoints**: RESTful APIs for appointments, enquiries, and newsletter
- **Modern Architecture**: Clean separation of concerns with routes and database modules

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (version 14.0.0 or higher)
- **npm** (Node Package Manager)

### Installing Node.js

1. **Download Node.js** from [https://nodejs.org/](https://nodejs.org/)
2. **Install** the LTS version for your operating system
3. **Verify installation** by opening a terminal/command prompt and running:
   ```bash
   node --version
   npm --version
   ```

## 🛠️ Installation & Setup

1. **Navigate to the project directory**:
   ```bash
   cd "c:\xampp\htdocs\swift agency"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the server**:
   ```bash
   npm start
   ```
   
   Or alternatively:
   ```bash
   node server.js
   ```

4. **Access the application**:
   - Website: http://localhost:3000
   - API Documentation: http://localhost:3000/api
   - Health Check: http://localhost:3000/api/health

## 📡 API Endpoints

### Appointments
- `GET /api/appointments` - Get all appointments
- `POST /api/appointments` - Create new appointment
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Delete appointment

### Enquiries
- `GET /api/enquiry` - Get all enquiries
- `POST /api/enquiry` - Submit new enquiry
- `PUT /api/enquiry/:id` - Update enquiry
- `DELETE /api/enquiry/:id` - Delete enquiry

### Newsletter
- `POST /api/newsletter/subscribe` - Subscribe to newsletter
- `POST /api/newsletter/unsubscribe` - Unsubscribe from newsletter
- `GET /api/newsletter/subscribers` - Get all subscribers
- `GET /api/newsletter/stats` - Get subscription statistics
- `DELETE /api/newsletter/:id` - Delete subscriber

### Chatbot
- `POST /api/chatbot` - Send message to chatbot

## 🗄️ Database

The application uses SQLite databases stored in the `database/` directory:
- `appointments.db` - Appointment bookings
- `enquiries.db` - Contact form enquiries
- `newsletter.db` - Newsletter subscriptions

## 📧 Email Configuration

Update the email configuration in the route files:
- Gmail SMTP is configured by default
- Ethereal Email is used as fallback for testing
- Update credentials in `routes/appointments.js`, `routes/enquiry.js`, and `routes/newsletter.js`

## 🔧 Environment Variables

Create a `.env` file in the root directory for sensitive configuration:
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
PORT=3000
NODE_ENV=production
```

## 🚦 Migration from PHP

This backend was successfully migrated from PHP to Node.js with the following improvements:
- ✅ Better performance and scalability
- ✅ Modern JavaScript ecosystem
- ✅ Improved error handling
- ✅ Enhanced security features
- ✅ Better development experience
- ✅ Consistent API responses

## 🛡️ Security Features

- **Helmet**: Security headers
- **Rate Limiting**: Prevents abuse
- **CORS**: Cross-origin resource sharing
- **Input Validation**: Data sanitization
- **SQL Injection Protection**: Parameterized queries

## 📝 Development

For development with auto-restart:
```bash
npm run dev
```

## 🐛 Troubleshooting

### Node.js Not Found
If you get "node is not recognized" error:
1. Install Node.js from [nodejs.org](https://nodejs.org/)
2. Restart your terminal/command prompt
3. Verify installation with `node --version`

### Port Already in Use
If port 3000 is busy:
1. Change the port in `server.js` (line ~95)
2. Or set PORT environment variable: `set PORT=3001`

### Database Issues
- Database files are created automatically
- Check `database/` directory permissions
- Ensure SQLite3 module is installed: `npm install sqlite3`

## 📞 Support

For issues or questions about the Node.js backend conversion, please check:
1. Console logs for detailed error messages
2. Database file permissions
3. Node.js and npm versions
4. Network connectivity for email features

---

**Migration completed successfully!** 🎉
The backend is now running on modern Node.js technology stack.
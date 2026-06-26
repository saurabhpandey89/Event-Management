# Contact App - MERN Stack

A complete MERN (MongoDB, Express, React, Node.js) stack application for a professional contact form. Built with modern technologies and best practices.

## 📁 Project Structure

```
contact-app-mern/
├── backend/
│   ├── models/
│   │   └── Contact.js          # MongoDB Contact schema
│   ├── routes/
│   │   └── contactRoutes.js    # API endpoints
│   ├── controllers/
│   │   └── contactController.js # Business logic
│   ├── middleware/
│   │   └── errorHandler.js     # Error handling
│   ├── server.js               # Express server setup
│   ├── package.json            # Backend dependencies
│   └── .env.example            # Environment variables template
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js       # Header component
│   │   │   ├── Hero.js         # Hero section
│   │   │   ├── ContactForm.js  # Contact form with validation
│   │   │   ├── ContactInfo.js  # Location & contact details
│   │   │   └── Footer.js       # Footer component
│   │   ├── styles/
│   │   │   ├── index.css       # Global styles
│   │   │   ├── Header.css      # Header styles
│   │   │   ├── Hero.css        # Hero styles
│   │   │   ├── ContactForm.css # Form styles
│   │   │   ├── ContactInfo.css # Info section styles
│   │   │   └── Footer.css      # Footer styles
│   │   ├── App.js              # Main App component
│   │   └── index.js            # React entry point
│   ├── public/
│   │   └── index.html          # HTML template
│   └── package.json            # Frontend dependencies
│
└── README.md                    # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ installed
- MongoDB running locally or MongoDB Atlas account
- npm or yarn package manager

### 1️⃣ Clone/Setup Project
```bash
cd "c:\Users\91955\Desktop\Event Management\contact-app-mern"
```

### 2️⃣ Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create .env file from template
copy .env.example .env

# Edit .env with your MongoDB connection string
# For local MongoDB:
# MONGODB_URI=mongodb://localhost:27017/contact-app

# Start backend server
npm run dev
```

Backend runs on: **http://localhost:5000**

### 3️⃣ Setup Frontend (New Terminal)

```bash
cd frontend

# Install dependencies
npm install

# Start React development server
npm start
```

Frontend runs on: **http://localhost:3000**

## 🎯 Features

✅ **Complete MERN Stack** - MongoDB, Express, React, Node.js  
✅ **Contact Form** - Client & server-side validation  
✅ **MongoDB Integration** - Store all submissions  
✅ **Responsive Design** - Works on all devices  
✅ **Real-time Validation** - Immediate error feedback  
✅ **Error Handling** - Comprehensive error middleware  
✅ **Rate Limiting** - Prevent spam submissions  
✅ **Modern UI** - Beautiful gradient design  
✅ **API Documentation** - Complete endpoints  
✅ **Security** - Input validation & sanitization  

## 📡 API Endpoints

### Public Routes

**POST** `/api/contact` - Submit a contact form
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+65 1234 5678",
  "subject": "Inquiry",
  "message": "I would like to know more..."
}
```

**GET** `/api/health` - Health check
```json
{
  "message": "Backend is running"
}
```

### Admin Routes (Protected)

**GET** `/api/contact` - Get all submissions  
**GET** `/api/contact/:id` - Get single submission  
**PUT** `/api/contact/:id` - Update submission status  
**DELETE** `/api/contact/:id` - Delete submission  
**GET** `/api/contact/stats/overview` - Get statistics  

## 🔧 Configuration

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/contact-app
FRONTEND_URL=http://localhost:3000
```

### MongoDB Connection
- **Local:** `mongodb://localhost:27017/contact-app`
- **Atlas Cloud:** `mongodb+srv://user:password@cluster.mongodb.net/contact-app`

## 📝 Form Validation

### Client-Side (React)
- Name: 2-50 characters, required
- Email: Valid email format, required
- Phone: Valid format (7+ chars), optional
- Subject: 5-100 characters, required
- Message: 10-2000 characters, required

### Server-Side (MongoDB)
- Same validations + MongoDB schema validation
- Rate limiting: 5 submissions per IP per 15 minutes
- Input sanitization & XSS protection

## 🎨 Customization

### Change Colors
Edit gradient colors in CSS files:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

Change to your brand colors throughout:
- `Header.css`
- `Hero.css`
- `ContactForm.css`

### Update Company Info
Edit in `ContactInfo.js`:
- Address
- Phone number
- Email
- Business hours
- Google Maps location

### Add/Remove Form Fields
Edit `ContactForm.js`:
```javascript
const [formData, setFormData] = useState({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  // Add new fields here
});
```

Update validation in `validateForm()` function

## 🗄️ MongoDB Schema

```javascript
{
  name: String (required, 2-50 chars),
  email: String (required, valid email),
  phone: String (optional, valid format),
  subject: String (required, 5-100 chars),
  message: String (required, 10-2000 chars),
  status: String (default: 'new', enum: ['new', 'read', 'responded']),
  ipAddress: String,
  userAgent: String,
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## 🔐 Security Features

✅ **Rate Limiting** - 5 submissions per IP per 15 minutes  
✅ **Input Validation** - Both client & server  
✅ **Email Validation** - Using validator.js  
✅ **CORS Protection** - Configured for frontend URL  
✅ **Error Handling** - No sensitive info exposed  
✅ **XSS Protection** - React escapes by default  

### Future Security Enhancements
- Add JWT authentication
- Implement reCAPTCHA
- Add helmet.js for security headers
- Input sanitization with sanitize-html
- CSRF token protection

## 🚀 Deployment

### Backend Deployment (Heroku, Railway, etc.)
1. Set environment variables in platform
2. Connect MongoDB Atlas for cloud database
3. Deploy repository

### Frontend Deployment (Vercel, Netlify, etc.)
1. Update `proxy` in `package.json` to production API URL
2. Run `npm run build`
3. Deploy `build/` folder

### Environment Variables

**Backend:**
```
PORT=5000
MONGODB_URI=your-mongodb-url
FRONTEND_URL=your-frontend-url
```

**Frontend:**
Update API base URL if needed

## 📦 Dependencies

### Backend
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `cors` - Cross-Origin Resource Sharing
- `dotenv` - Environment variables
- `validator` - Input validation
- `express-rate-limit` - Rate limiting
- `nodemon` - Development auto-reload

### Frontend
- `react` - UI library
- `react-dom` - React DOM rendering
- `axios` - HTTP client
- `react-scripts` - Create React App scripts

## 🧪 Testing

### Test Backend Health
```bash
curl http://localhost:5000/api/health
```

### Test Form Submission
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "subject": "Test Subject",
    "message": "This is a test message"
  }'
```

## 📱 Responsive Breakpoints

- **Desktop:** 1200px+
- **Tablet:** 769px - 1199px
- **Mobile:** 480px - 768px
- **Small Mobile:** < 480px

## 🐛 Troubleshooting

### Backend won't start
- Check MongoDB is running
- Verify `.env` file exists
- Check PORT 5000 is not in use

### Frontend won't connect to backend
- Verify backend is running on port 5000
- Check `proxy` in `frontend/package.json`
- Check CORS is enabled in `server.js`

### MongoDB connection error
- Verify connection string in `.env`
- Check MongoDB is running locally
- Test with MongoDB Compass

## 📚 Resources

- [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [React](https://react.dev/)
- [Mongoose](https://mongoosejs.com/)
- [Axios](https://axios-http.com/)

## 📄 License

MIT License - Feel free to use for personal and commercial projects

## ✨ Future Enhancements

- [ ] User authentication
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] File upload support
- [ ] Multi-language support
- [ ] SMS notifications
- [ ] Ticket tracking system
- [ ] Analytics dashboard
- [ ] Real-time notifications with Socket.io
- [ ] Image optimization

---

**Created:** June 2026  
**Stack:** MERN (MongoDB, Express, React, Node.js)

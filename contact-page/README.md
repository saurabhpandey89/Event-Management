# Contact Page UI - Project Structure

A professional, responsive contact page inspired by Lumina Singapore's contact UI. Built with HTML, CSS, and vanilla JavaScript.

## 📁 Project Structure

```
contact-page/
├── index.html          # Main contact page HTML
├── css/
│   └── styles.css      # All styling (responsive design included)
├── js/
│   └── script.js       # Form validation & interactivity
├── assets/             # Folder for images, icons, etc.
└── README.md           # This file
```

## 🎯 Features

✅ **Responsive Design** - Works on desktop, tablet, and mobile  
✅ **Contact Form** - Full validation with real-time error messages  
✅ **Google Maps Embed** - Location display on the page  
✅ **Contact Information** - Address, phone, email, business hours  
✅ **Social Media Links** - Facebook, Instagram, LinkedIn integration  
✅ **Modern UI** - Gradient header, clean card layouts, smooth transitions  
✅ **Form Validation** - Client-side validation for all fields  
✅ **Accessibility** - Proper labels, semantic HTML, keyboard navigation  

## 🚀 Quick Start

### Option 1: Open in Browser Directly
1. Navigate to the project folder
2. Double-click `index.html` to open in your default browser
3. Or use a local server (see Option 2)

### Option 2: Using Live Server (Recommended)
If you have VS Code with Live Server extension:
1. Right-click `index.html`
2. Select "Open with Live Server"
3. Browser opens automatically at `http://localhost:5500`

### Option 3: Using Python HTTP Server
Open PowerShell in the project directory and run:
```powershell
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

## 🎨 Customization

### Colors
Edit the gradient colors in `css/styles.css`:
- Primary gradient: `#667eea` to `#764ba2`
- Change to your brand colors in `.header`, `.hero`, `.btn-submit`, etc.

### Company Information
Edit in `index.html`:
- Replace address in the `Address` detail item
- Update phone number in the phone link
- Change email in the mailto link
- Update business hours

### Google Maps Location
In `index.html`, update the iframe src attribute with your location:
1. Go to [Google Maps](https://www.google.com/maps)
2. Search your location
3. Click "Share" → "Embed a map"
4. Copy the iframe src URL
5. Replace it in the HTML

### Form Fields
Add or remove fields in `index.html` inside `.contact-form`:
- Add new `<div class="form-group">` block
- Add validation in `js/script.js` if needed

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 769px - 1199px  
- **Mobile**: 480px - 768px
- **Small Mobile**: Below 480px

## 🔧 Form Submission

The form currently handles:
1. **Client-side validation** - Email format, required fields, phone format
2. **Error messages** - Real-time feedback for invalid fields
3. **Success message** - Confirmation after submission

To connect to a real backend:
1. Replace `/api/contact` in `js/script.js` with your API endpoint
2. Ensure your API accepts POST requests with JSON body
3. Return `{ ok: true, message: "..." }` on success

## 📋 File Breakdown

| File | Purpose |
|------|---------|
| `index.html` | Semantic HTML structure with form, map, contact details |
| `css/styles.css` | Responsive styles, animations, grid layout |
| `js/script.js` | Form validation, error handling, submission logic |
| `assets/` | Store images, icons, or additional resources |

## 🎬 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📞 Form Fields

- **Full Name** - Text input (required)
- **Email Address** - Email input with validation (required)
- **Phone Number** - Tel input with format validation (optional)
- **Subject** - Text input (required)
- **Message** - Textarea (required)

## 🔐 Security Notes

- Add CSRF token if connecting to a real backend
- Validate & sanitize all inputs on the server side
- Never expose API keys in frontend code
- Use HTTPS when submitting form data

## 📚 Resources Used

- [Font Awesome Icons](https://fontawesome.com/) - Social media & detail icons
- [Google Maps Embed API](https://developers.google.com/maps/documentation/embed/get-started)
- Modern CSS Grid & Flexbox
- Vanilla JavaScript (no dependencies)

## 💡 Future Enhancements

- Add reCAPTCHA for spam prevention
- Implement email notifications
- Add loading animation/spinner
- Store submissions in database
- Add contact history/ticket system
- Multi-language support

---

**Created**: June 2026  
**License**: MIT  
**Author**: Your Name

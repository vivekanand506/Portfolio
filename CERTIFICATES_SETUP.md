# Certificate Setup Instructions

Your portfolio now includes a professional certificates section! To complete the setup, save your certificate images to the `public/assets/` folder with these names:

## Certificate Images to Save

1. **FreeCodeCamp Certificate**
   - Save as: `freecodecamp-certificate.png`
   - Course: Legacy Responsive Web Design V8
   - Date: October 25, 2023

2. **CSE Pathshala Certificate**
   - Save as: `cse-pathshala-certificate.png`
   - Course: C++ Programming: OOPs and DSA
   - Date: August 9, 2025

3. **Lovely Professional University Certificate**
   - Save as: `lpu-dsa-certificate.png`
   - Course: Data Structures and Algorithm
   - Date: December 2, 2024

## How to Add the Images

1. Convert your certificate images to PNG format (if not already)
2. Save them to: `public/assets/`
3. Use the exact filenames listed above
4. The portfolio will automatically display them in the Certificates section

## Features Implemented

✅ **Certificate Gallery**
- Professional image grid display
- Hover animations and effects
- Download functionality for each certificate
- Responsive design (1 column mobile, 3 columns desktop)

✅ **Contact Form**
- Name, Email, Message fields
- Form validation
- Ready for EmailJS integration
- Beautiful Tailwind CSS styling
- Success message feedback

✅ **Improved Styling**
- Enhanced header with gradient text and hover effects
- Better card designs with hover animations
- Improved buttons and interactive elements
- Gradient backgrounds and shadows
- Smooth transitions throughout

## EmailJS Integration (Next Step)

To enable the contact form to send emails:

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. In `src/App.jsx`, import EmailJS:
   ```jsx
   import emailjs from '@emailjs/browser';
   ```
3. Initialize EmailJS (add to component):
   ```jsx
   emailjs.init('YOUR_PUBLIC_KEY');
   ```
4. Replace the placeholder in the `handleSubmit` function with:
   ```jsx
   emailjs.send('SERVICE_ID', 'TEMPLATE_ID', {
     from_name: formData.name,
     from_email: formData.email,
     message: formData.message,
     to_email: 'vivekanandkumar506@gmail.com'
   })
   ```

## Customization

You can edit the certificate data in `src/App.jsx`:

```javascript
const certificatesData = [
  {
    id: 1,
    name: 'Certificate Name',
    issuer: 'Organization Name',
    date: 'Date',
    image: '/assets/image-name.png',
    downloadName: 'download-name.png',
    hours: 'XX'
  },
  // ...
];
```

---

Your portfolio is now ready to showcase your achievements! 🎉

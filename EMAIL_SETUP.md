# Email Service Setup for Luxury BDSM Hotel

## Overview
The booking system now includes automatic email notifications for both customers and hotel staff. Currently, it uses a mock implementation for development purposes.

## Features
- ✅ Customer confirmation emails with booking details
- ✅ Owner notification emails with customer information
- ✅ Professional HTML email templates
- ✅ Fallback text-only templates
- ✅ Unique booking IDs for tracking

## Current Implementation (Development)
The system currently uses a mock email service that:
- Logs email attempts to the console
- Simulates API delays
- Generates realistic email templates
- Works without external dependencies

## Production Setup

### Option 1: EmailJS (Recommended for small projects)
1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create an email template
3. Update `src/services/emailService.js`:

```javascript
// Replace mock implementation with EmailJS
import emailjs from 'emailjs-com'

export class EmailService {
  constructor() {
    this.userId = 'YOUR_EMAILJS_USER_ID'
    this.templateId = 'YOUR_TEMPLATE_ID'
    this.serviceId = 'YOUR_SERVICE_ID'
  }

  async sendCustomerConfirmation(bookingData) {
    const templateParams = {
      to_email: bookingData.email,
      customer_name: bookingData.customerName,
      room_name: bookingData.roomName,
      // ... other parameters
    }

    return emailjs.send(
      this.serviceId,
      this.templateId,
      templateParams,
      this.userId
    )
  }
}
```

### Option 2: SendGrid (Professional solution)
1. Sign up at [SendGrid](https://sendgrid.com/)
2. Get API key
3. Install: `npm install @sendgrid/mail`
4. Update service:

```javascript
import sgMail from '@sendgrid/mail'

export class EmailService {
  constructor() {
    sgMail.setApiKey(process.env.VUE_APP_SENDGRID_API_KEY)
  }

  async sendCustomerConfirmation(bookingData) {
    const msg = {
      to: bookingData.email,
      from: 'noreply@luxurybdsm.com',
      subject: 'Booking Confirmation - Luxury BDSM Hotel',
      html: this.getCustomerEmailTemplate(),
      text: this.getCustomerEmailTextTemplate()
    }

    return sgMail.send(msg)
  }
}
```

### Option 3: Nodemailer (Backend solution)
1. Create a backend API endpoint
2. Use Nodemailer to send emails
3. Call the API from the frontend

## Environment Variables
Add to your `.env` file:

```env
# EmailJS
VUE_APP_EMAILJS_USER_ID=your_user_id
VUE_APP_EMAILJS_TEMPLATE_ID=your_template_id
VUE_APP_EMAILJS_SERVICE_ID=your_service_id

# SendGrid
VUE_APP_SENDGRID_API_KEY=your_api_key

# Custom SMTP
VUE_APP_SMTP_HOST=smtp.gmail.com
VUE_APP_SMTP_PORT=587
VUE_APP_SMTP_USER=your_email@gmail.com
VUE_APP_SMTP_PASS=your_app_password
```

## Email Templates
The system includes professional HTML and text email templates for:
- Customer booking confirmations
- Owner notifications
- Responsive design
- Branded styling

## Testing
1. Fill out the booking form
2. Check browser console for email logs
3. Verify email data structure
4. Test with different room selections and equipment options

## Troubleshooting
- **Emails not sending**: Check console for errors
- **Template issues**: Verify email service configuration
- **Missing data**: Ensure all booking fields are filled
- **API errors**: Check email service credentials

## Security Notes
- Never expose API keys in client-side code
- Use environment variables for sensitive data
- Implement rate limiting for email sending
- Validate email addresses before sending
- Consider implementing email verification

## Next Steps
1. Choose an email service provider
2. Set up email templates
3. Configure environment variables
4. Test email delivery
5. Monitor email performance
6. Set up email analytics 
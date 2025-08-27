// Email service for sending booking confirmations
// This is a mock implementation - in production you would integrate with a real email service

export class EmailService {
  constructor() {
    // Owner email address
    this.ownerEmail = 'owner@luxurybdsm.com'

    // Email service configuration (mock)
    this.config = {
      apiKey: import.meta.env.VITE_EMAIL_API_KEY || 'mock-key',
      fromEmail: 'noreply@luxurybdsm.com',
      fromName: 'Luxury BDSM Hotel',
    }
  }

  // Send booking confirmation to customer
  async sendCustomerConfirmation(bookingData) {
    try {
      console.log('Sending customer confirmation email to:', bookingData.email)

      // Mock email sending - in production this would call your email service
      // const emailData = {
      //   to: bookingData.email,
      //   subject: 'Booking Confirmation - Luxury BDSM Hotel',
      //   template: 'customer-booking-confirmation',
      //   data: {
      //     customerName: `${bookingData.firstName} ${bookingData.lastName}`,
      //     roomName: bookingData.roomName,
      //     checkInDate: bookingData.checkIn,
      //     duration: bookingData.duration,
      //     totalAmount: bookingData.totalAmount,
      //     additionalEquipment: bookingData.additionalEquipment,
      //     specialRequests: bookingData.specialRequests,
      //     bookingId: this.generateBookingId(),
      //   },
      // }

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      console.log('Customer confirmation email sent successfully')
      return { success: true, messageId: this.generateMessageId() }
    } catch (error) {
      console.error('Error sending customer confirmation email:', error)
      throw new Error('Failed to send customer confirmation email')
    }
  }

  // Send booking notification to owner
  async sendOwnerNotification(_bookingData) {
    try {
      console.log('Sending owner notification email to:', this.ownerEmail)

      // Mock email sending - in production this would call your email service
      // const emailData = {
      //   to: this.ownerEmail,
      //   subject: 'New Booking Received - Luxury BDSM Hotel',
      //   template: 'owner-booking-notification',
      //   data: {
      //     customerName: `${bookingData.firstName} ${bookingData.lastName}`,
      //     customerEmail: bookingData.email,
      //     customerPhone: bookingData.phone,
      //     roomName: bookingData.roomName,
      //     checkInDate: bookingData.checkIn,
      //     duration: bookingData.duration,
      //     totalAmount: bookingData.totalAmount,
      //     additionalEquipment: bookingData.additionalEquipment,
      //     specialRequests: bookingData.specialRequests,
      //     bookingId: this.generateBookingId(),
      //   },
      // }

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      console.log('Owner notification email sent successfully')
      return { success: true, messageId: this.generateMessageId() }
    } catch (error) {
      console.error('Error sending owner notification email:', error)
      throw new Error('Failed to send owner notification email')
    }
  }

  // Generate unique booking ID
  generateBookingId() {
    const timestamp = Date.now().toString(36)
    const random = Math.random().toString(36).substr(2, 5)
    return `BDSM-${timestamp}-${random}`.toUpperCase()
  }

  // Generate unique message ID
  generateMessageId() {
    return `<${Date.now()}.${Math.random().toString(36).substr(2, 9)}@luxurybdsm.com>`
  }

  // Get email templates (mock)
  getEmailTemplates() {
    return {
      'customer-booking-confirmation': {
        subject: 'Booking Confirmation - Luxury BDSM Hotel',
        html: this.getCustomerEmailTemplate(),
        text: this.getCustomerEmailTextTemplate(),
      },
      'owner-booking-notification': {
        subject: 'New Booking Received - Luxury BDSM Hotel',
        html: this.getOwnerEmailTemplate(),
        text: this.getOwnerEmailTextTemplate(),
      },
    }
  }

  // Customer email HTML template
  getCustomerEmailTemplate() {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Booking Confirmation</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .header { background: #1a1a1a; color: #f59e0b; padding: 20px; text-align: center; }
          .content { padding: 20px; max-width: 600px; margin: 0 auto; }
          .booking-details { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .total { font-size: 24px; font-weight: bold; color: #f59e0b; }
          .footer { background: #1a1a1a; color: #fff; padding: 20px; text-align: center; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Luxury BDSM Hotel</h1>
          <p>Your Fantasy Awaits</p>
        </div>
        <div class="content">
          <h2>Booking Confirmation</h2>
          <p>Dear {{customerName}},</p>
          <p>Thank you for choosing Luxury BDSM Hotel. Your booking has been confirmed!</p>
          
          <div class="booking-details">
            <h3>Booking Details</h3>
            <p><strong>Room:</strong> {{roomName}}</p>
            <p><strong>Check-in Date:</strong> {{checkInDate}}</p>
            <p><strong>Duration:</strong> {{duration}}</p>
            <p><strong>Additional Equipment:</strong> {{additionalEquipment ? 'Yes (+€50)' : 'No'}}</p>
            <p><strong>Special Requests:</strong> {{specialRequests || 'None'}}</p>
            <p><strong>Total Amount:</strong> <span class="total">€{{totalAmount}}</span></p>
            <p><strong>Booking ID:</strong> {{bookingId}}</p>
          </div>
          
          <p>Please arrive 15 minutes before your scheduled time. Our staff will ensure complete discretion and privacy.</p>
          <p>If you have any questions, please contact us via WhatsApp or email.</p>
        </div>
        <div class="footer">
          <p>Luxury BDSM Hotel - Where Fantasies Become Reality</p>
          <p>18 Rue Visconti, 75006 Paris, France</p>
        </div>
      </body>
      </html>
    `
  }

  // Customer email text template
  getCustomerEmailTextTemplate() {
    return `
      Luxury BDSM Hotel - Booking Confirmation
      
      Dear {{customerName}},
      
      Thank you for choosing Luxury BDSM Hotel. Your booking has been confirmed!
      
      Booking Details:
      - Room: {{roomName}}
      - Check-in Date: {{checkInDate}}
      - Duration: {{duration}}
      - Additional Equipment: {{additionalEquipment ? 'Yes (+€50)' : 'No'}}
      - Special Requests: {{specialRequests || 'None'}}
      - Total Amount: €{{totalAmount}}
      - Booking ID: {{bookingId}}
      
      Please arrive 15 minutes before your scheduled time. Our staff will ensure complete discretion and privacy.
      
      If you have any questions, please contact us via WhatsApp or email.
      
      Luxury BDSM Hotel - Where Fantasies Become Reality
      18 Rue Visconti, 75006 Paris, France
    `
  }

  // Owner email HTML template
  getOwnerEmailTemplate() {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>New Booking Notification</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .header { background: #1a1a1a; color: #f59e0b; padding: 20px; text-align: center; }
          .content { padding: 20px; max-width: 600px; margin: 0 auto; }
          .booking-details { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .customer-info { background: #e3f2fd; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .total { font-size: 24px; font-weight: bold; color: #f59e0b; }
          .footer { background: #1a1a1a; color: #fff; padding: 20px; text-align: center; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>New Booking Notification</h1>
          <p>Luxury BDSM Hotel</p>
        </div>
        <div class="content">
          <h2>New Booking Received</h2>
          <p>A new booking has been made for Luxury BDSM Hotel.</p>
          
          <div class="customer-info">
            <h3>Customer Information</h3>
            <p><strong>Name:</strong> {{customerName}}</p>
            <p><strong>Email:</strong> {{customerEmail}}</p>
            <p><strong>Phone:</strong> {{customerPhone}}</p>
          </div>
          
          <div class="booking-details">
            <h3>Booking Details</h3>
            <p><strong>Room:</strong> {{roomName}}</p>
            <p><strong>Check-in Date:</strong> {{checkInDate}}</p>
            <p><strong>Duration:</strong> {{duration}}</p>
            <p><strong>Additional Equipment:</strong> {{additionalEquipment ? 'Yes (+€50)' : 'No'}}</p>
            <p><strong>Special Requests:</strong> {{specialRequests || 'None'}}</p>
            <p><strong>Total Amount:</strong> <span class="total">€{{totalAmount}}</span></p>
            <p><strong>Booking ID:</strong> {{bookingId}}</p>
          </div>
          
          <p>Please prepare the room and any additional equipment as requested.</p>
        </div>
        <div class="footer">
          <p>Luxury BDSM Hotel Management System</p>
        </div>
      </body>
      </html>
    `
  }

  // Owner email text template
  getOwnerEmailTextTemplate() {
    return `
      New Booking Notification - Luxury BDSM Hotel
      
      A new booking has been made for Luxury BDSM Hotel.
      
      Customer Information:
      - Name: {{customerName}}
      - Email: {{customerEmail}}
      - Phone: {{customerPhone}}
      
      Booking Details:
      - Room: {{roomName}}
      - Check-in Date: {{checkInDate}}
      - Duration: {{duration}}
      - Additional Equipment: {{additionalEquipment ? 'Yes (+€50)' : 'No'}}
      - Special Requests: {{specialRequests || 'None'}}
      - Total Amount: €{{totalAmount}}
      - Booking ID: {{bookingId}}
      
      Please prepare the room and any additional equipment as requested.
      
      Luxury BDSM Hotel Management System
    `
  }
}

// Export singleton instance
export const emailService = new EmailService()

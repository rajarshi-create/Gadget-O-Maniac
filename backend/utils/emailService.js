const nodemailer = require('nodemailer');
const PDFDocument = require('pdfkit');

// We cache the ethereal account so we don't recreate it on every registration if testing locally
let etherealAccount = null;

const createTransporter = async () => {
  // If production/real credentials exist, use them
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    return nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || 'gmail', // Typically gmail or smtp host
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  // Fallback to Ethereal Mail for local testing
  if (!etherealAccount) {
    etherealAccount = await nodemailer.createTestAccount();
    console.log('✅ Created Ethereal Test Email Account');
  }

  return nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: etherealAccount.user, // generated ethereal user
      pass: etherealAccount.pass, // generated ethereal password
    },
  });
};

const generateConfirmationPDF = (registration, event) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 50 });
      const buffers = [];

      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => resolve(Buffer.concat(buffers)));

      // Styling and Content
      doc.fontSize(24).fillColor('#0A0E27').text('Gadget-O-Maniacs 2K26', { align: 'center' });
      doc.moveDown();
      doc.fontSize(18).fillColor('#4F46E5').text('Event Registration Details', { align: 'center' });
      doc.moveDown(2);

      // Registration Info
      doc.fontSize(12).fillColor('black')
         .font('Helvetica-Bold').text('Reference ID: ', { continued: true })
         .font('Helvetica').text(registration.registrationCode);
      
      doc.font('Helvetica-Bold').text('Team Leader: ', { continued: true })
         .font('Helvetica').text(registration.teamLeader.name);

      if (registration.teamName) {
        doc.font('Helvetica-Bold').text('Team Name: ', { continued: true })
           .font('Helvetica').text(registration.teamName);
      }
      doc.moveDown();

      // Event Info
      doc.fontSize(16).fillColor('#EC4899').text('Event Information');
      doc.moveDown(0.5);
      
      doc.fontSize(12).fillColor('black')
         .font('Helvetica-Bold').text('Event Name: ', { continued: true })
         .font('Helvetica').text(event.title);

      doc.font('Helvetica-Bold').text('Category: ', { continued: true })
         .font('Helvetica').text(event.category);
         
      doc.font('Helvetica-Bold').text('Date & Time: ', { continued: true })
         .font('Helvetica').text(event.date);

      doc.font('Helvetica-Bold').text('Venue: ', { continued: true })
         .font('Helvetica').text('Shree Ramkrishna Institute of Science and Technology');

      doc.moveDown();

      // Rules Section
      doc.fontSize(16).fillColor('#10B981').text('Rules & Guidelines');
      doc.moveDown(0.5);
      
      doc.fontSize(11).fillColor('black');
      event.rules.forEach((rule, index) => {
        doc.text(`${index + 1}. ${rule}`, { align: 'justify' });
      });

      doc.moveDown(3);
      doc.fontSize(10).fillColor('gray').text('Looking forward to seeing you at the Tech Fest!', { align: 'center' });
      doc.text('For any queries, please contact the support desk.', { align: 'center' });

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
};

const sendConfirmationEmail = async (registration, event) => {
  try {
    const transporter = await createTransporter();
    const pdfBuffer = await generateConfirmationPDF(registration, event);

    const mailOptions = {
      from: '"Gadget-O-Maniacs 2K26" <noreply@techfest.com>',
      to: registration.teamLeader.email,
      subject: `Registration Confirmed: ${event.title} [${registration.registrationCode}]`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4F46E5;">Registration Successful!</h2>
          <p>Dear <strong>${registration.teamLeader.name}</strong>,</p>
          <p>Thank you for registering for <strong>${event.title}</strong> at Gadget-O-Maniacs 2K26.</p>
          <p>Your unique Registration ID is: <strong style="color: #EC4899;">${registration.registrationCode}</strong></p>
          <p>We have successfully received your details. Please find the attached PDF document containing a detailed breakdown of the event rules, the date & time, and the venue location at <em>Shree Ramkrishna Institute of Science and Technology</em>.</p>
          <br/>
          <p>Best Regards,</p>
          <p><strong>Gadget-O-Maniacs 2K26 Core Team</strong></p>
        </div>
      `,
      attachments: [
        {
          filename: `${event.title.replace(/\s+/g, '_')}_Guidelines.pdf`,
          content: pdfBuffer,
          contentType: 'application/pdf'
        }
      ]
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Confirmation email dispatched to ${registration.teamLeader.email}`);
    
    // If it's the testing service, log the preview URL out!
    if (nodemailer.getTestMessageUrl(info)) {
      console.log(`📧 Preview Confirmation Email: ${nodemailer.getTestMessageUrl(info)}`);
    }

    return true;
  } catch (error) {
    console.error('❌ Error sending confirmation email:', error);
    return false;
  }
};

module.exports = {
  sendConfirmationEmail
};

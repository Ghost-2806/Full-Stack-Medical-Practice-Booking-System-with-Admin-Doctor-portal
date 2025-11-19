import nodemailer from 'nodemailer';

// Create transporter with your email service
const transporter = nodemailer.createTransport({
    service: 'gmail', // You can use gmail, outlook, or any other service
    auth: {
        user: process.env.EMAIL_USER, // Your email address
        pass: process.env.EMAIL_PASS  // Your email password or app-specific password
    }
});

// Verify transporter configuration
transporter.verify(function (error, success) {
    if (error) {
        console.error('Email transporter verification failed:', error);
    } else {
        console.log('Email server is ready to send messages');
    }
});

// Send verification email
export const sendVerificationEmail = async (email, name, verificationToken) => {
    const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}`;
    
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Verify Your Email - Phele Private Practices',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #10B981;">Welcome to Phele Private Practices, ${name}!</h2>
                <p>Thank you for registering with us. Please verify your email address to complete your registration.</p>
                <p>Click the button below to verify your email:</p>
                <a href="${verificationUrl}" style="display: inline-block; padding: 12px 24px; background-color: #10B981; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0;">Verify Email</a>
                <p>Or copy and paste this link in your browser:</p>
                <p style="color: #666; word-break: break-all;">${verificationUrl}</p>
                <p style="color: #999; font-size: 12px; margin-top: 30px;">This verification link will expire in 24 hours.</p>
                <p style="color: #999; font-size: 12px;">If you didn't create an account, please ignore this email.</p>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Verification email sent successfully to ${email}`);
        return { success: true };
    } catch (error) {
        console.error('Email sending error:', error);
        console.error('Error details:', error.message);
        return { success: false, error: error.message };
    }
};

// Send welcome email after verification
export const sendWelcomeEmail = async (email, name) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Welcome to Phele Private Practices!',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #10B981;">Welcome ${name}!</h2>
                <p>Your email has been successfully verified.</p>
                <p>You can now access all features of Phele Private Practices including:</p>
                <ul>
                    <li>Book appointments with our doctors</li>
                    <li>View and manage your appointments</li>
                    <li>Update your profile information</li>
                </ul>
                <a href="${process.env.FRONTEND_URL}/login" style="display: inline-block; padding: 12px 24px; background-color: #10B981; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0;">Login Now</a>
                <p>Thank you for choosing Phele Private Practices!</p>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Welcome email sent successfully to ${email}`);
        return { success: true };
    } catch (error) {
        console.error('Email sending error:', error);
        console.error('Error details:', error.message);
        return { success: false, error: error.message };
    }
};

// Send appointment cancellation email
export const sendCancellationEmail = async (email, name, appointmentDetails) => {
    const { doctorName, slotDate, slotTime } = appointmentDetails;
    
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Appointment Cancelled - Phele Private Practices',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #EF4444;">Appointment Cancelled</h2>
                <p>Dear ${name},</p>
                <p>We regret to inform you that your appointment has been cancelled.</p>
                <div style="background-color: #FEE2E2; padding: 15px; border-radius: 5px; margin: 20px 0;">
                    <p style="margin: 5px 0;"><strong>Doctor:</strong> ${doctorName}</p>
                    <p style="margin: 5px 0;"><strong>Date:</strong> ${slotDate}</p>
                    <p style="margin: 5px 0;"><strong>Time:</strong> ${slotTime}</p>
                </div>
                <p>If you would like to reschedule, please visit our website and book a new appointment.</p>
                <a href="${process.env.FRONTEND_URL}/doctors" style="display: inline-block; padding: 12px 24px; background-color: #10B981; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0;">Book New Appointment</a>
                <p>If you have any questions or concerns, please contact us.</p>
                <p style="color: #999; font-size: 12px; margin-top: 30px;">Thank you for choosing Phele Private Practices.</p>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Cancellation email sent successfully to ${email}`);
        return { success: true };
    } catch (error) {
        console.error('Email sending error:', error);
        console.error('Error details:', error.message);
        return { success: false, error: error.message };
    }
};

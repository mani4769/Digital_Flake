import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import User from '../models/User';

const router = express.Router();

// Configure nodemailer transporter only if credentials are provided
const createTransporter = () => {
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;
  
  if (emailUser && emailPass) {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });
  }
  return null;
};

// Login - Auto-register user if they don't exist
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    
    // If user doesn't exist, create new user
    if (!user) {
      const hashedPassword = await bcrypt.hash(password, 10);
      user = new User({ email, password: hashedPassword });
      await user.save();
      const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || '', { expiresIn: '1d' });
      return res.json({ token, message: 'Account created and logged in successfully' });
    }
    
    // If user exists, verify password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
    
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || '', { expiresIn: '1d' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Forgot Password - Generate reset token and send email
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    
    // If email not registered, return error
    if (!user) {
      return res.status(404).json({ message: 'Email ID not registered' });
    }
    
    // Generate reset token (valid for 1 hour)
    const resetToken = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || '', { expiresIn: '1h' });
    
    // Frontend URL for reset password page
    const resetUrl = `http://localhost:3000/reset-password/${resetToken}`;
    
    // Email template
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Digitalflake - Password Reset Request',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
            .header { background: linear-gradient(135deg, #5B0888 0%, #7B2CBF 100%); padding: 30px; text-align: center; }
            .header h1 { color: #ffffff; margin: 0; font-size: 28px; }
            .header .logo { font-size: 32px; font-weight: bold; color: white; }
            .header .logo span { font-weight: normal; }
            .content { padding: 40px 30px; text-align: center; }
            .content h2 { color: #333; margin-bottom: 20px; }
            .content p { color: #666; line-height: 1.6; margin-bottom: 30px; }
            .btn { display: inline-block; background: linear-gradient(135deg, #5B0888 0%, #7B2CBF 100%); color: #ffffff !important; text-decoration: none; padding: 15px 40px; border-radius: 30px; font-size: 16px; font-weight: bold; }
            .btn:hover { background: linear-gradient(135deg, #7B2CBF 0%, #5B0888 100%); }
            .footer { background: #f9f9f9; padding: 20px; text-align: center; color: #999; font-size: 12px; }
            .warning { background: #fff3cd; border: 1px solid #ffc107; border-radius: 5px; padding: 15px; margin-top: 20px; color: #856404; font-size: 13px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="logo">digital<span>flake</span></div>
              <h1>Password Reset Request</h1>
            </div>
            <div class="content">
              <h2>Hello!</h2>
              <p>We received a request to reset your password for your Digitalflake account associated with <strong>${email}</strong>.</p>
              <p>Click the button below to reset your password:</p>
              <a href="${resetUrl}" class="btn">Reset Password</a>
              <div class="warning">
                <strong>⚠️ Important:</strong> This link will expire in 1 hour. If you didn't request a password reset, please ignore this email or contact support if you have concerns.
              </div>
            </div>
            <div class="footer">
              <p>© 2026 Digitalflake. All rights reserved.</p>
              <p>This is an automated email. Please do not reply.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };
    
    // Send email
    const transporter = createTransporter();
    
    if (transporter) {
      try {
        // Try to send actual email
        await transporter.sendMail(mailOptions);
        res.json({ message: 'Password reset link sent to your email' });
      } catch (emailError) {
        // If email fails, fall back to dev mode
        console.error('Email sending failed:', emailError);
        console.log('===========================================');
        console.log('PASSWORD RESET LINK (Email failed - Dev Mode):');
        console.log(resetUrl);
        console.log('===========================================');
        res.json({ 
          message: 'Password reset link generated (email failed - check server console)',
          devResetUrl: resetUrl
        });
      }
    } else {
      // Development mode - log the reset URL and return it in response
      console.log('===========================================');
      console.log('PASSWORD RESET LINK (Dev Mode):');
      console.log(resetUrl);
      console.log('===========================================');
      res.json({ 
        message: 'Password reset link generated (check console for link in dev mode)',
        devResetUrl: resetUrl // Only for development - remove in production
      });
    }
  } catch (err) {
    console.error('Forgot password error:', err);
    res.status(500).json({ message: 'Failed to send reset email. Please try again.' });
  }
});

// Verify Reset Token - Check if token is valid
router.get('/verify-reset-token/:token', async (req, res) => {
  const { token } = req.params;
  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || '');
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(400).json({ valid: false, message: 'Invalid token' });
    }
    
    res.json({ valid: true, email: user.email });
  } catch (err) {
    res.status(400).json({ valid: false, message: 'Invalid or expired reset token' });
  }
});

// Reset Password - Update password with reset token
router.post('/reset-password', async (req, res) => {
  const { token, newPassword } = req.body;
  try {
    // Verify reset token
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || '');
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired reset token' });
    }
    
    // Hash new password and update
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();
    
    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    res.status(400).json({ message: 'Invalid or expired reset token' });
  }
});

export default router;

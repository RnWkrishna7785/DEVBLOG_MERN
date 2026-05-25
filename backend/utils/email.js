const nodemailer = require('nodemailer');

const sendWelcomeEmail = async (userEmail, userName) => {
    try {
        if (!process.env.ADMIN_EMAIL || !process.env.APP_PASSWORD) {
            console.error('Admin email or app password not configured in environment variables.');
            return { success: false, error: 'Email service not configured.' };
        }

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.ADMIN_EMAIL,
                pass: process.env.APP_PASSWORD
            }
        });

        const mailOptions = {
            from: `"DevBlog Admin" <${process.env.ADMIN_EMAIL}>`,
            to: userEmail,
            subject: 'Welcome to DevBlog! 🚀',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 12px; background-color: #ffffff; color: #1f2937;">
                    <div style="text-align: center; margin-bottom: 24px;">
                        <h1 style="color: #2563eb; margin: 0; font-size: 28px; font-weight: bold;">DevBlog</h1>
                        <p style="color: #6b7280; margin: 4px 0 0 0; font-size: 14px;">Where developers share ideas</p>
                    </div>
                    
                    <h2 style="color: #111827; font-size: 20px; margin-top: 0;">Welcome aboard, ${userName}! 🎉</h2>
                    
                    <p style="line-height: 1.6; color: #4b5563;">
                        We are absolutely thrilled to welcome you to the DevBlog community.
                    </p>
                    
                    <p style="line-height: 1.6; color: #4b5563;">
                        Here is what you can do next:
                    </p>
                    
                    <ul style="padding-left: 20px; line-height: 1.6; color: #4b5563;">
                        <li>📖 Read latest articles and tutorials about tech.</li>
                        <li>✍️ Create and publish your own blogs to share with others.</li>
                        <li>💬 Leave feedback, comments, and likes on interesting posts.</li>
                    </ul>

                    <div style="text-align: center; margin: 32px 0 24px 0;">
                        <a href="http://localhost:5173/login" style="background-color: #2563eb; color: #ffffff; padding: 12px 28px; text-decoration: none; border-radius: 8px; font-weight: 600; display: inline-block; box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.2);">
                            Get Started
                        </a>
                    </div>
                    
                    <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 24px 0;">
                    
                    <p style="font-size: 12px; color: #9ca3af; text-align: center; margin: 0;">
                        This email was sent to you from DevBlog Admin (${process.env.ADMIN_EMAIL}). If you did not sign up for this account, please contact us.
                    </p>
                </div>
            `
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Welcome email sent: ' + info.response);
        return { success: true, response: info.response };
    } catch (error) {
        console.error('Error sending welcome email:', error);
        return { success: false, error: error.message };
    }
};

module.exports = { sendWelcomeEmail };

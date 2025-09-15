// SendGrid email service integration
import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    await mailService.send({
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text,
      html: params.html || '',
    });
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

export function generatePasswordResetEmail(resetUrl: string, userEmail: string) {
  const subject = 'Reset Your EventFlow Password';
  
  const text = `
Hello,

You requested to reset your password for your EventFlow account.

Click the following link to reset your password:
${resetUrl}

This link will expire in 1 hour.

If you didn't request this password reset, please ignore this email.

Best regards,
The EventFlow Team
  `.trim();

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
      <div style="background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #7c3aed; margin: 0;">EventFlow</h1>
        </div>
        
        <h2 style="color: #333; margin-bottom: 20px;">Reset Your Password</h2>
        
        <p style="color: #666; line-height: 1.6; margin-bottom: 25px;">
          Hello,<br><br>
          You requested to reset your password for your EventFlow account.
        </p>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="${resetUrl}" 
             style="display: inline-block; background-color: #7c3aed; color: white; text-decoration: none; padding: 12px 30px; border-radius: 6px; font-weight: bold;">
            Reset Your Password
          </a>
        </div>
        
        <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
          This link will expire in 1 hour.
        </p>
        
        <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
          If you didn't request this password reset, please ignore this email.
        </p>
        
        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
        
        <p style="color: #999; font-size: 14px; text-align: center;">
          Best regards,<br>
          The EventFlow Team
        </p>
      </div>
    </div>
  `;

  return {
    to: userEmail,
    from: 'noreply@eventflow.com', // You can customize this
    subject,
    text,
    html
  };
}
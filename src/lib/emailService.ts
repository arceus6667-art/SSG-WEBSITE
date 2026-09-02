// Clean email utility/service abstraction for SKILL SET GO
// Supports graceful fallback when email provider env vars (e.g. SENDGRID_API_KEY, RESEND_API_KEY) are not set.

export interface EmailMessage {
  to: string;
  subject: string;
  template: 
    | 'application_received'
    | 'payment_submitted'
    | 'payment_verified'
    | 'enrollment_activated'
    | 'onboarding_activated'
    | 'email_verification'
    | 'password_reset'
    | 'task_available'
    | 'submission_received'
    | 'credential_issued';
  data: {
    studentName: string;
    candidateId?: string;
    batchName?: string;
    domain?: string;
    internshipTitle?: string;
    enrollmentId?: string;
    track?: string;
    amount?: number;
    transactionRef?: string;
    taskTitle?: string;
    credentialId?: string;
    grade?: string;
    verificationLink?: string;
    resetLink?: string;
    supportEmail?: string;
    [key: string]: any;
  };
}

export interface EmailResult {
  success: boolean;
  messageId?: string;
  provider: string;
  simulated: boolean;
  error?: string;
}

/**
 * Send an email using the configured email provider (Resend, SendGrid, or Console fallback)
 */
export async function sendEmail(message: EmailMessage): Promise<EmailResult> {
  const { to, subject, template, data } = message;

  // Build HTML body based on template
  const htmlBody = renderEmailTemplate(template, data);

  // Check for environment variables for external email providers
  const resendApiKey = typeof process !== 'undefined' ? process.env.RESEND_API_KEY : undefined;
  const sendgridApiKey = typeof process !== 'undefined' ? process.env.SENDGRID_API_KEY : undefined;

  try {
    if (resendApiKey) {
      // Integration with Resend API
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${resendApiKey}`
        },
        body: JSON.stringify({
          from: 'SKILL SET GO <noreply@skillsetgo.com>',
          to: [to],
          subject: subject,
          html: htmlBody
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || `Resend API error: ${response.statusText}`);
      }

      const resJson = await response.json();
      return { success: true, messageId: resJson.id || 'resend-msg-id', provider: 'Resend', simulated: false };
    } 
    else if (sendgridApiKey) {
      // Integration with SendGrid API
      const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sendgridApiKey}`
        },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: to }] }],
          from: { email: 'noreply@skillsetgo.com', name: 'SKILL SET GO' },
          subject: subject,
          content: [{ type: 'text/html', value: htmlBody }]
        })
      });

      if (!response.ok && response.status !== 202) {
        throw new Error(`SendGrid API error: ${response.statusText}`);
      }

      return { success: true, messageId: 'sendgrid-msg-id', provider: 'SendGrid', simulated: false };
    }
    else {
      // Simulated / Fallback Mode (No secrets required, robust for MVP & preview)
      console.log(`[EmailService] Simulated Email sent to ${to}:`, {
        subject,
        template,
        data
      });
      return {
        success: true,
        messageId: `simulated-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        provider: 'ConsoleLogger (No Provider API Key configured)',
        simulated: true
      };
    }
  } catch (error: any) {
    console.error('[EmailService] Failed to send email:', error);
    return {
      success: false,
      provider: resendApiKey ? 'Resend' : sendgridApiKey ? 'SendGrid' : 'ConsoleLogger',
      simulated: !resendApiKey && !sendgridApiKey,
      error: error.message || 'Unknown email transmission error'
    };
  }
}

function renderEmailTemplate(template: EmailMessage['template'], data: EmailMessage['data']): string {
  const {
    studentName,
    candidateId = '',
    batchName = 'Batch 2026-A1',
    domain = 'Web Development',
    internshipTitle = 'Professional Internship Program',
    enrollmentId = 'SSG-ENR-001',
    track = 'Verified',
    amount = 1499,
    transactionRef = '',
    taskTitle = '',
    credentialId = '',
    grade = 'Distinction',
    verificationLink = 'https://skillsetgo.com/verify-email',
    resetLink = 'https://skillsetgo.com/reset-password',
    supportEmail = 'support@skillsetgo.com'
  } = data;

  const baseWrapper = (content: string) => `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; color: #0f172a; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
        .header { background: #0f172a; padding: 32px; text-align: center; color: #ffffff; }
        .logo { font-size: 20px; font-weight: 800; letter-spacing: -0.5px; color: #818cf8; }
        .content { padding: 32px; }
        .footer { background: #f1f5f9; padding: 20px 32px; text-align: center; font-size: 12px; color: #64748b; }
        .btn { display: inline-block; background: #4f46e5; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: 600; margin-top: 16px; }
        .badge { display: inline-block; background: #e0e7ff; color: #4338ca; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 600; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">SKILL SET GO</div>
          <p style="margin: 8px 0 0 0; font-size: 14px; color: #94a3b8;">Career Acceleration & Verified Internships</p>
        </div>
        <div class="content">
          ${content}
        </div>
        <div class="footer">
          <p style="margin: 0;">&copy; ${new Date().getFullYear()} SKILL SET GO. All rights reserved.</p>
          <p style="margin: 4px 0 0 0;">Need help? Contact <a href="mailto:${supportEmail}" style="color: #4f46e5;">${supportEmail}</a></p>
        </div>
      </div>
    </body>
    </html>
  `;

  switch (template) {
    case 'application_received':
      return baseWrapper(`
        <h2 style="color: #0f172a; margin-top: 0;">Application Received! 🎉</h2>
        <p>Hello <strong>${studentName}</strong>,</p>
        <p>We have successfully received your application for the <strong>${internshipTitle}</strong> (${track} Track).</p>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; margin: 20px 0;">
          <p style="margin: 0 0 8px 0; font-size: 13px; color: #64748b;">APPLICATION REFERENCE</p>
          <p style="margin: 0; font-family: monospace; font-size: 16px; font-weight: 700; color: #4f46e5;">${enrollmentId}</p>
        </div>
        ${track === 'Verified' ? `
          <p>Since you selected the <strong>Verified Track</strong>, please complete your secure payment transaction (₹${amount}) and submit your transaction reference on your dashboard to unlock mentor assignments and official tasks.</p>
        ` : `
          <p>Your Free Experience track application has been registered. You can now access your dashboard and begin exploring tasks.</p>
        `}
        <a href="https://skillsetgo.com/dashboard" class="btn">Go to Student Dashboard</a>
      `);

    case 'payment_submitted':
      return baseWrapper(`
        <h2 style="color: #0f172a; margin-top: 0;">Payment Proof Submitted 💳</h2>
        <p>Hello <strong>${studentName}</strong>,</p>
        <p>We have received your payment reference for <strong>${internshipTitle}</strong>.</p>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; margin: 20px 0;">
          <p style="margin: 0 0 4px 0; font-size: 13px; color: #64748b;">Transaction Reference / UTR</p>
          <p style="margin: 0; font-family: monospace; font-weight: 700;">${transactionRef}</p>
          <p style="margin: 8px 0 4px 0; font-size: 13px; color: #64748b;">Amount</p>
          <p style="margin: 0; font-weight: 700; color: #16a34a;">₹${amount}</p>
        </div>
        <p>Our finance team will verify your transaction within 2 to 4 hours. Once verified, your enrollment will be fully activated and your official internship onboarding will commence.</p>
        <a href="https://skillsetgo.com/dashboard" class="btn">View Onboarding Status</a>
      `);

    case 'payment_verified':
      return baseWrapper(`
        <h2 style="color: #16a34a; margin-top: 0;">Payment Verified Successfully! ✅</h2>
        <p>Hello <strong>${studentName}</strong>,</p>
        <p>Great news! Your payment for <strong>${internshipTitle}</strong> has been verified by our finance team.</p>
        <div style="background: #ecfdf5; border: 1px solid #10b981/30; border-radius: 12px; padding: 16px; margin: 20px 0;">
          <p style="margin: 0; color: #065f46; font-weight: 600;">Status: Verified & Activated</p>
        </div>
        <p>You now have full access to all weekly mentor-guided tasks, live project repositories, and verified certificate credentials upon successful completion.</p>
        <a href="https://skillsetgo.com/dashboard" class="btn">Start Your Internship</a>
      `);

    case 'onboarding_activated':
      return baseWrapper(`
        <h2 style="color: #0f172a; margin-top: 0;">Welcome to Skillset Go! 🚀</h2>
        <p>Hello <strong>${studentName}</strong>,</p>
        <p>Congratulations! You have been selected and officially onboarded for the <strong>${internshipTitle}</strong> (${track} Track).</p>
        
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; margin: 20px 0;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-weight: 600;">Candidate ID:</td>
              <td style="padding: 6px 0; font-family: monospace; font-weight: 800; color: #4f46e5; text-align: right;">${candidateId || 'SG26-0001'}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-weight: 600;">Assigned Batch:</td>
              <td style="padding: 6px 0; font-weight: 700; color: #0f172a; text-align: right;">${batchName}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-weight: 600;">Domain:</td>
              <td style="padding: 6px 0; font-weight: 700; color: #0f172a; text-align: right;">${domain}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-weight: 600;">Track:</td>
              <td style="padding: 6px 0; font-weight: 700; color: #16a34a; text-align: right;">${track}</td>
            </tr>
          </table>
        </div>

        <p>Your weekly roadmap and tasks have been populated in your student dashboard. Complete your profile and satisfy enrollment requirements to access all practical materials.</p>
        <a href="https://skillsetgo.com/dashboard" class="btn">Access Student Workspace</a>
      `);

    case 'email_verification':
      return baseWrapper(`
        <h2 style="color: #0f172a; margin-top: 0;">Verify Your Email Address ✉️</h2>
        <p>Hello <strong>${studentName}</strong>,</p>
        <p>Thank you for signing up with Skillset Go EduTech. Please confirm your email address to secure your account and receive critical cohort announcements.</p>
        <div style="text-align: center; margin: 28px 0;">
          <a href="${verificationLink}" class="btn">Verify My Email</a>
        </div>
        <p style="font-size: 13px; color: #64748b;">If you did not sign up for an account, please ignore this email.</p>
      `);

    case 'password_reset':
      return baseWrapper(`
        <h2 style="color: #0f172a; margin-top: 0;">Reset Your Password 🔒</h2>
        <p>Hello <strong>${studentName}</strong>,</p>
        <p>We received a request to reset the password for your Skillset Go EduTech account. Click the button below to choose a new password:</p>
        <div style="text-align: center; margin: 28px 0;">
          <a href="${resetLink}" class="btn">Set New Password</a>
        </div>
        <p style="font-size: 13px; color: #64748b;">This link will expire in 60 minutes. If you did not request a password reset, you can safely ignore this email.</p>
      `);

    case 'enrollment_activated':
      return baseWrapper(`
        <h2 style="color: #0f172a; margin-top: 0;">Internship Enrollment Activated 🚀</h2>
        <p>Hello <strong>${studentName}</strong>,</p>
        <p>Welcome aboard! Your enrollment for <strong>${internshipTitle}</strong> is now fully active.</p>
        <p>Prepare to build production-grade modules, receive code reviews from senior industry mentors, and earn a tamper-proof credential.</p>
        <a href="https://skillsetgo.com/dashboard" class="btn">Access Dashboard</a>
      `);

    case 'task_available':
      return baseWrapper(`
        <h2 style="color: #0f172a; margin-top: 0;">New Task Available 📋</h2>
        <p>Hello <strong>${studentName}</strong>,</p>
        <p>A new weekly task has been published for your <strong>${internshipTitle}</strong> internship:</p>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; margin: 20px 0;">
          <p style="margin: 0; font-weight: 700; font-size: 16px; color: #4f46e5;">${taskTitle}</p>
        </div>
        <p>Review the task requirements, build your solution, and submit your GitHub repository link through your student dashboard for mentor evaluation.</p>
        <a href="https://skillsetgo.com/dashboard" class="btn">View Task & Submit</a>
      `);

    case 'submission_received':
      return baseWrapper(`
        <h2 style="color: #0f172a; margin-top: 0;">Task Submission Received 📥</h2>
        <p>Hello <strong>${studentName}</strong>,</p>
        <p>We have successfully received your submission for <strong>${taskTitle}</strong>.</p>
        <p>Our engineering mentors will review your code and provide detailed feedback within 24 hours.</p>
        <a href="https://skillsetgo.com/dashboard" class="btn">Check Submission Status</a>
      `);

    case 'credential_issued':
      return baseWrapper(`
        <h2 style="color: #4f46e5; margin-top: 0;">Verified Credential Issued! 🏆</h2>
        <p>Hello <strong>${studentName}</strong>,</p>
        <p>Congratulations! You have successfully completed the <strong>${internshipTitle}</strong> internship with grade <strong>${grade}</strong>.</p>
        <div style="background: #eef2ff; border: 1px solid #c7d2fe; border-radius: 12px; padding: 16px; margin: 20px 0;">
          <p style="margin: 0 0 4px 0; font-size: 13px; color: #4338ca;">VERIFIED CREDENTIAL ID</p>
          <p style="margin: 0; font-family: monospace; font-size: 16px; font-weight: 800; color: #312e81;">${credentialId}</p>
        </div>
        <p>Your tamper-proof digital badge and verifiable certificate are now live on our verification portal.</p>
        <a href="https://skillsetgo.com/verify" class="btn">View Verified Certificate</a>
      `);

    default:
      return baseWrapper(`
        <h2 style="color: #0f172a; margin-top: 0;">Notification from SKILL SET GO</h2>
        <p>Hello ${studentName},</p>
        <p>Thank you for participating in SKILL SET GO.</p>
        <a href="https://skillsetgo.com/dashboard" class="btn">Go to Dashboard</a>
      `);
  }
}

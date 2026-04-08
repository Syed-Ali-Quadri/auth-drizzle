import { createTransport } from "nodemailer";
import ApiError from "../utilities/api-error";

class EmailService {
    static async #sendEmail(to: string, subject: string, text: string, html?: string) {
        const transport = createTransport({
            service: "gmail",
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        })

        try {
            await transport.verify();
            const informationEmailSend = await transport.sendMail({
                from: process.env.SMTP_USER,
                to,
                subject,
                text,
                html
            })

            return informationEmailSend;
        } catch (error) {
            throw new ApiError(500, "Failed to send email")
        }
    }
    public static async sendEmailForVerificationAccount(to: string, addtionalInformation: any) {
        const subject = "Verify your account";
        const text = `Hi,\n\nThank you for registering. Please verify your account by clicking the link below:\n\n${addtionalInformation.verificationUrl}\n\nThis link will expire in 24 hours.\n\nIf you did not create an account, please ignore this email.`;
        const html = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2>Verify Your Account</h2>
                <p>Hi,</p>
                <p>Thank you for registering. Please verify your account by clicking the button below:</p>
                <a href="${addtionalInformation.verificationUrl}" style="display: inline-block; padding: 12px 24px; background-color: #4F46E5; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold;">Verify Account</a>
                <p style="margin-top: 16px;">This link will expire in <strong>24 hours</strong>.</p>
                <p>If you did not create an account, please ignore this email.</p>
            </div>
        `;

        try {
            await this.#sendEmail(to, subject, text, html);
            return true;
        } catch (error) {
            return false;
        }

    }

    public static async sendEmailForResetPassword(to: string, addtionalInformation: any) {
        const subject = "Reset your password";
        const text = `Hi,\n\nWe received a request to reset your password. Click the link below to set a new password:\n\n${addtionalInformation.resetUrl}\n\nThis link will expire in 1 hour.\n\nIf you did not request a password reset, please ignore this email.`;
        const html = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2>Reset Your Password</h2>
                <p>Hi,</p>
                <p>We received a request to reset your password. Click the button below to set a new password:</p>
                <a href="${addtionalInformation.resetUrl}" style="display: inline-block; padding: 12px 24px; background-color: #DC2626; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold;">Reset Password</a>
                <p style="margin-top: 16px;">This link will expire in <strong>1 hour</strong>.</p>
                <p>If you did not request a password reset, please ignore this email.</p>
            </div>
        `;

        try {
            await this.#sendEmail(to, subject, text, html);
            return true;
        } catch (error) {
            return false;
        }
    }

    public static async sendEmailForMagicLink(to: string, addtionalInformation: any) {
        const subject = "Your magic link to sign in";
        const text = `Hi,\n\nUse the link below to sign in instantly — no password required:\n\n${addtionalInformation.magicLinkUrl}\n\nThis link will expire in 15 minutes and can only be used once.\n\nIf you did not request this link, please ignore this email.`;
        const html = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2>Your Magic Sign-In Link</h2>
                <p>Hi,</p>
                <p>Use the button below to sign in instantly — no password required:</p>
                <a href="${addtionalInformation.magicLinkUrl}" style="display: inline-block; padding: 12px 24px; background-color: #059669; color: #fff; text-decoration: none; border-radius: 6px; font-weight: bold;">Sign In</a>
                <p style="margin-top: 16px;">This link will expire in <strong>15 minutes</strong> and can only be used once.</p>
                <p>If you did not request this link, please ignore this email.</p>
            </div>
        `;

        try {
            await this.#sendEmail(to, subject, text, html);
            return true;
        } catch (error) {
            return false;
        }
    }


}

export default EmailService;
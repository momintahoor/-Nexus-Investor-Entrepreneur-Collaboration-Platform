import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

let transporter;

const getTransporter = () => {
  if (transporter) return transporter;

  if (env.smtp.host && env.smtp.user) {
    transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      auth: { user: env.smtp.user, pass: env.smtp.pass },
    });
  } else {
    transporter = {
      sendMail: async (options) => {
        console.log('[Mock Email]', options.to, options.subject, options.text);
        return { messageId: `mock-${Date.now()}` };
      },
    };
  }

  return transporter;
};

export const sendOtpEmail = async (email, otp) => {
  await getTransporter().sendMail({
    from: env.smtp.user || 'noreply@businessnexus.com',
    to: email,
    subject: 'Your Nexus verification code',
    text: `Your verification code is: ${otp}. It expires in ${env.otpExpiryMinutes} minutes.`,
  });
};

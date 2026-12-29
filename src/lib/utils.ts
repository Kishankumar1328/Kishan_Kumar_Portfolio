import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function buildGmailInquiryUrl(params: {
  name: string;
  email: string;
  services: string[];
  otherService?: string;
  message: string;
}): string {
  const recipient = 'krss132005@gmail.com';
  const servicesText = params.services
    .map((service) =>
      service === 'Other'
        ? params.otherService?.trim()
          ? `Other: ${params.otherService.trim()}`
          : 'Other'
        : service
    )
    .join(', ');

  const body = `*NEW PROJECT INQUIRY*
--------------------
*NAME:* ${params.name.trim()}
*CONTACT:* ${params.email.trim()}
*SERVICES:* ${servicesText || 'General Inquiry'}
*MESSAGE:* ${params.message.trim()}`;

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    recipient
  )}&su=Portfolio%20inquiry&body=${encodeURIComponent(body)}`;
}

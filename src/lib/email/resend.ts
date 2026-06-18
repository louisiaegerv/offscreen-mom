import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY || "");

export async function sendWelcomeEmail(to: string) {
  if (!process.env.RESEND_API_KEY) return;
  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL || "hello@offscreenmom.com",
    to,
    subject: "Your free screen-free activity ideas are here!",
    html: `<p>Welcome to OffscreenMom! Here is your free download.</p>
<p><a href="${process.env.NEXT_PUBLIC_APP_URL}/freebie.pdf">Download 30 Screen-Free Activity Ideas</a></p>`,
  });
}

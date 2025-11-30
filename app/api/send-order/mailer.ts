import nodemailer from "nodemailer";
export async function sendMail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) {
  const { SMTP_Email, SMTP_Password } = process.env;

  const transport = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: SMTP_Email as string,
      pass: SMTP_Password as string,
    },
  });
  try {
    const testResults = await transport.verify();
    console.log(testResults);
  } catch (error) {
    console.log("Error sending email: ", error);
    throw error;
  }
  try {
    const sendResult = await transport.sendMail({
      from: SMTP_Email as string,
      to: to,
      subject: subject,
      html: html,
    });
    console.log(sendResult);
  } catch (error) {
    console.log("Error sending email: ", error);
    throw error;
  }
}

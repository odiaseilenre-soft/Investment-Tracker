
import nodemailer from "nodemailer";

// Create the SMTP transporter
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: process.env.EMAIL_SECURE === "true",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

// Send verification email
export const sendVerificationEmail = async (email, verificationUrl) => {

    const mailOptions = {
        from: process.env.EMAIL_FROM,
        to: email,
        subject: "Verify your Investment Tracker account",

        text: `
            Welcome to Investment Tracker.

            Please verify your email address by clicking the link below:

            ${verificationUrl}

            If you did not create this account, you can ignore this email.
        `,

        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6;">
                <h2>Welcome to Investment Tracker</h2>

                <p>
                    Thank you for registering.
                    Please verify your email address by clicking the button below.
                </p>

                <p>
                    <a
                        href="${verificationUrl}"
                        style="
                            display: inline-block;
                            padding: 12px 20px;
                            background-color: #2563eb;
                            color: white;
                            text-decoration: none;
                            border-radius: 5px;
                        "
                    >
                        Verify Email
                    </a>
                </p>

                <p>
                    If the button does not work, copy this link into your browser:
                </p>

                <p>${verificationUrl}</p>

                <p>
                    If you did not create this account, you can ignore this email.
                </p>
            </div>
        `
    };

    const result = await transporter.sendMail(mailOptions);

    return result;
};

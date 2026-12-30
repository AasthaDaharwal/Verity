
const nodemailer = require("nodemailer");

let transporterPromise;

const getTransporter = async () => {
    if (!transporterPromise) {
        transporterPromise = nodemailer.createTestAccount()
            .then((account) => {
                console.log("Ethereal test email account ready.");

                return nodemailer.createTransport({
                    host: account.smtp.host,
                    port: account.smtp.port,
                    secure: account.smtp.secure,
                    auth: {
                        user: account.user,
                        pass: account.pass
                    }
                });
            })
            .catch((error) => {
                transporterPromise = null;
                throw error;
            });
    }

    return transporterPromise;
};

const sendInvitationEmail = async ({
    name,
    email,
    role,
    organizationName,
    inviteUrl
}) => {
    const transporter = await getTransporter();

    const info = await transporter.sendMail({
        from: '"Verity" <no-reply@verity.test>',
        to: email,
        subject: `Invitation to join ${organizationName} on Verity`,
        text: `
Hello ${name},

You have been invited to join ${organizationName} on Verity.

Assigned role: ${role.replaceAll("_", " ")}

Accept your invitation:
${inviteUrl}

This invitation expires in 24 hours.
        `,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 560px; margin: auto; padding: 28px; color: #1f2937;">
                <h2 style="color: #10b981;">Welcome to Verity</h2>
                <p>Hello ${name},</p>
                <p>You have been invited to join <strong>${organizationName}</strong> on Verity.</p>
                <p>Assigned role: <strong>${role.replaceAll("_", " ")}</strong></p>
                <a href="${inviteUrl}" style="display:inline-block;padding:12px 22px;background:#10b981;color:white;text-decoration:none;border-radius:8px;">
                    Accept Invitation
                </a>
                <p>This invitation expires in 24 hours.</p>
            </div>
        `
    });

    const previewUrl = nodemailer.getTestMessageUrl(info);

    console.log("Invitation email preview:", previewUrl);

    return {
        messageId: info.messageId,
        previewUrl
    };
};

module.exports = { sendInvitationEmail };

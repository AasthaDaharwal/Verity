
const mongoose = require("mongoose");
require("dotenv").config();

const DocumentType = require("./models/DocumentType");
const Organization = require("./models/Organization");

const defaultTypes = [
    {
        name: "Marksheet",
        description: "Academic marksheets and examination results."
    },
    {
        name: "Degree Certificate",
        description: "University and college degree certificates."
    },
    {
        name: "Resume",
        description: "Resume and curriculum vitae documents."
    },
    {
        name: "Experience Letter",
        description: "Employment and work experience certificates."
    },
    {
        name: "Invoice",
        description: "Business invoices and billing documents."
    },
    {
        name: "Identity Proof",
        description: "Government-issued identity documents."
    }
];

const seedDocumentTypes = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const organizations = await Organization.find();

        if (!organizations.length) {
            console.log("No organizations found.");
            process.exit(0);
        }

        for (const organization of organizations) {
            for (const type of defaultTypes) {
                await DocumentType.findOneAndUpdate(
                    {
                        organizationId: organization._id,
                        name: type.name
                    },
                    {
                        $setOnInsert: {
                            ...type,
                            organizationId: organization._id
                        }
                    },
                    {
                        upsert: true,
                        new: true
                    }
                );
            }

            console.log(`Document types added for: ${organization._id}`);
        }

        console.log("Document type seeding completed!");
        process.exit(0);

    } catch (error) {
        console.error("Seeding error:", error);
        process.exit(1);
    }
};

seedDocumentTypes();


const FormData = require("form-data");
const axios = require("axios");

const runFraudAnalysis = async (fileBuffer, mimeType) => {
  const aiServiceUrl = process.env.AI_SERVICE_URL;

  if (!aiServiceUrl) {
    throw new Error("AI_SERVICE_URL is not configured.");
  }

  const form = new FormData();

  form.append("file", fileBuffer, {
    filename: "document",
    contentType: mimeType,
  });

  const response = await axios.post(
    `${aiServiceUrl}/api/analyze-fraud`,
    form,
    {
      headers: form.getHeaders(),
      maxBodyLength: 10 * 1024 * 1024,
      timeout: 120000,
    }
  );

  return response.data;
};

module.exports = runFraudAnalysis;


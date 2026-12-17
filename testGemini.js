
require("dotenv").config();

async function testGemini() {
    try {
        const apiKey = process.env.GOOGLE_GENAI_API_KEY;

        if (!apiKey) {
            throw new Error("Gemini API key is missing from .env");
        }

        console.log("API key loaded successfully.");
        console.log("Sending direct request to Google...");

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${apiKey}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                { text: "Reply with only Hello" }
                            ]
                        }
                    ]
                }),
                signal: AbortSignal.timeout(60000)
            }
        );

        const data = await response.json();

        console.log("HTTP Status:", response.status);
        console.log("API Response:", JSON.stringify(data, null, 2));

    } catch (error) {
        console.error("Test failed:", error.message);
    }
}

testGemini();

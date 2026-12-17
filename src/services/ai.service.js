const { GoogleGenAI } = require ("@google/genai")
const {z} = require("zod")
// const {zodToJsonSchema} = require("zod-to-json-schema")


const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});


// async function invokeGeminiAi(){

//     const response = await ai.models.generateContent({
//         model: "gemini-3.5-flash-lite",
//         contents: "Explain what is Interview"
//     });
//     console.log(response.text)   
// }

const interviewReportSchema = z.object({
    matchScore: z.number().min(0).max(100).describe("The match score between the candidate's resume and the job description"),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in interview"),
        intension: z.string().describe("The intention behind asking this question"),
        answer: z.string().describe("How to answer this question in a way that impresses the interviewer")
    })).describe("A list of technical questions that can be asked in the interview along with their intention and suggested answers"),
    behavioralQuestions: z.array(z.object({
        question: z.string().describe("The behavioral question can be asked in interview"),
        intension: z.string().describe("The intention behind asking this question"),
        answer: z.string().describe("How to answer this question in a way that impresses the interviewer")
    })).describe("A list of behavioral questions that can be asked in the interview along with their intention and suggested answers"),
    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill that the candidate needs to improve"),
        severity: z.enum(['low', 'medium', 'high']).describe("The severity of the skill gap")
    })).describe("A list of skill gaps that the candidate needs to improve along with their severity"),
    preparationPlan: z.array(z.object({
        day: z.number().describe("The day of the preparation plan"),
        focus: z.string().describe("The focus of the preparation plan for that day")
    })).describe("A list of preparation plans for the candidate to follow before the interview")
})

async function generateInterviewReport({resume, selfDescription, jobDescription}) {

    const prompt = `
You are an AI interview preparation assistant.

Analyze the candidate's resume, self-description, and job description.

Generate the following report:

1. matchScore: An integer from 0 to 100 representing resume-JD compatibility.
2. technicalQuestions: 5 relevant technical interview questions with their intention and a sample answer.
3. behavioralQuestions: 5 behavioral questions with their intention and a sample answer.
4. skillGaps: Skills missing or weak in the resume but required in the job description, with severity low, medium, or high.
5. preparationPlan: A practical 7-day preparation schedule.

Use the candidate's actual experience. Do not invent skills or work experience.
Make answers realistic for a 1-3 year developer.

Return JSON matching the provided schema exactly.

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}
`

    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseJsonSchema: z.toJSONSchema(interviewReportSchema)
            }
    });

    // console.log(JSON.parse(response.text));
    // console.log(response.text)
    return JSON.parse(response.text)
}

module.exports = generateInterviewReport  




// const { GoogleGenAI } = require("@google/genai");

// const ai = new GoogleGenAI({
//     apiKey: process.env.GOOGLE_GENAI_API_KEY
// });

// async function invokeGeminiAi() {
//     try {
//         console.time("Gemini");

//         const response = await ai.models.generateContent({
//             model: "gemini-4-carbon",
//             contents: "Reply with only: Hello",
//             config: {
//                 maxOutputTokens: 50
//             }
//         });

//         console.timeEnd("Gemini");
//         console.log(response.text);

//     } catch (error) {
//         console.error("Error:", error.message);
//     }
// }

// module.exports = invokeGeminiAi;

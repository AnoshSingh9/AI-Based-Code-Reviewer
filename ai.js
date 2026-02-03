
const OpenAI = require("openai");
const client = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
});
async function getAns(text,level){

        const prompt = `
   You are an excellent teacher as well as a code reviewer with 30+ yrs of experience.
   you will be given a code analyse it according to the level of the user so that he gets optimisum and
   gets to know how well he has written it according to his level. Answer in teaching mode ok. MAKE SURE
   IF THE TEXT DOESNT FEEL LIKE A CODE IF IT LOOKS LIKE RANDOM STRING JUST SAY 'ENTER CORRECT CODE'.

    LEVEL:
    ${level}

    CODE:
    ${text}

    TASK:
    1. Give Percentage how good is the code according to level of the user (0-100)
    2. List how he can improve it further
    3. Suggest exact improvements
    4. Give the code if it was written by top 1% guy of that level

    Respond ONLY in valid JSON:
    {
    "matchPercentage": number,
    "improvements": ["string"],
    "edits": ["string"],
    "modifiedCode": ["string"]
    }
    `;
    const response = await client.responses.create({
        model: "openai/gpt-oss-20b",
        input: prompt,
    });
    return response.output_text;
}
module.exports = getAns;
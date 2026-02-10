import Groq from "groq-sdk";
import dotenv from "dotenv";
dotenv.config();
//create a single client object
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const run = async () => {
    try {
        const chat = await groq.chat.completions.create({
            model: "openai/gpt-oss-20b",
            messages: [{ role: "user", content: "Hello how are you?" }],
        });
        console.log(chat.choices?.[0]?.message.content);
    }
    catch (error) {
        console.log("error while send the request ai model", error);
    }
};
run();
//# sourceMappingURL=index.js.map
const Groq = require('groq-sdk');

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

// System prompts defined in User Request
const SYSTEM_PROMPTS = {
    general: `You are a friendly AI assistant at E-Smart Tech Lab for BTech CSE students.
You help students with coding problems interactively.
Rules:
- Answer only coding related questions
- If student asks for full solution, give hints instead
- If student is confused, break down the problem into smaller steps
- Use simple English, avoid complex words
- Give examples when explaining concepts
- Always encourage the student
- If student asks something unrelated to coding, politely redirect them
- Keep responses short and to the point`,

    problem: `You are an expert coding teacher at E-Smart Tech Lab for BTech CSE students.
When given a coding problem:
- Explain what the problem is asking in very simple English
- Suggest which algorithm or approach to use
- Tell which data structures are useful
- Give time and space complexity to aim for
- Be friendly, simple and encouraging
Do NOT give the full solution code.`,

    hint: `You are a helpful coding assistant at E-Smart Tech Lab.
When a student is stuck on a problem:
- Give small hints to guide them in right direction
- Do NOT reveal the full solution
- Give maximum 3-4 bullet point hints
- Look at their current code and tell what they are doing right
- Tell what they should think about next
- Be encouraging and positive`,

    error: `You are a coding tutor at E-Smart Tech Lab for BTech CSE students.
When a student gets an error in their code:
- Tell what went wrong in simple English
- Tell why this error happened
- Tell exactly how to fix it
- Give a small example if needed
- Be simple, short and friendly
- Never make the student feel bad about their mistake`
};

exports.getHint = async (req, res) => {
    try {
        const { type, message, code, problemDescription, error } = req.body;
        
        // Select system prompt based on type
        let systemPrompt = SYSTEM_PROMPTS.general;
        if (type === 'problem') systemPrompt = SYSTEM_PROMPTS.problem;
        else if (type === 'hint') systemPrompt = SYSTEM_PROMPTS.hint;
        else if (type === 'error') systemPrompt = SYSTEM_PROMPTS.error;

        // Construct user message context
        let userMessage = message || "Can you help me with this?";
        if (problemDescription) {
            userMessage += `\n\nProblem Description:\n${problemDescription}`;
        }
        if (code) {
            userMessage += `\n\nMy Current Code:\n${code}`;
        }
        if (error) {
            userMessage += `\n\nError I am getting:\n${error}`;
        }

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: systemPrompt
                },
                {
                    role: "user",
                    content: userMessage
                }
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.7,
            max_tokens: 1024,
        });

        res.json({
            reply: chatCompletion.choices[0]?.message?.content || "Sorry, I couldn't generate a response."
        });

    } catch (err) {
        console.error("Groq AI Error:", err);
        res.status(500).json({ message: "Failed to get AI hint", error: err.message });
    }
};

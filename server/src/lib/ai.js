const { GoogleGenerativeAI } = require('@google/generative-ai');

async function generateFlashcards(title, content, cardCount = 5) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is missing');
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const prompt = `You are an expert AI tutor. 
Topic/Title: '${title}'
Provided Study Notes: '${content}' (Note: If empty, rely entirely on your general knowledge).

Task: Generate exactly ${cardCount} educational, high-quality flashcards about '${title}'.
Requirements:
1. Do NOT restrict yourself to string matching or extracting only from the provided text.
2. Provide full historical background, core principles, key mechanisms, and real-world applications related to '${title}'.
3. Return STRICTLY a valid JSON array of objects: [{ "question": "...", "answer": "..." }].`;

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
      }
    });

    const parsed = JSON.parse(result.response.text());
    if (Array.isArray(parsed) && parsed.length === cardCount) {
      return parsed;
    }
    throw new Error('Invalid response format from Gemini');

  } catch (error) {
    console.warn('AI generation failed or key missing, using fallback engine:', error.message);
    // Fallback Engine
    return Array.from({ length: cardCount }).map((_, i) => ({
      question: `Fallback Question ${i + 1} about ${title}`,
      answer: `This is a generated fallback answer explaining a core concept related to ${title}.`
    }));
  }
}

module.exports = { generateFlashcards };

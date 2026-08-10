const { GoogleGenerativeAI } = require('@google/generative-ai');

async function generateFlashcards(content) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is missing');
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const prompt = `Extract exactly 3 key concepts from the following text and create flashcards.
    Return the result strictly as a JSON array of 3 objects, each with 'question' and 'answer' string properties.
    Text: ${content}`;

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
      }
    });

    const parsed = JSON.parse(result.response.text());
    if (Array.isArray(parsed) && parsed.length === 3) {
      return parsed;
    }
    throw new Error('Invalid response format from Gemini');

  } catch (error) {
    console.warn('AI generation failed or key missing, using fallback engine:', error.message);
    return [
      {
        question: 'What is the main subject discussed in this note?',
        answer: 'The primary concept focuses on the foundational ideas presented in the text.'
      },
      {
        question: 'What are the key takeaways?',
        answer: 'The key takeaways involve the core arguments or facts highlighted in the study material.'
      },
      {
        question: 'How can this information be applied?',
        answer: 'This can be applied practically by understanding the principles and applying them to real-world scenarios.'
      }
    ];
  }
}

module.exports = { generateFlashcards };

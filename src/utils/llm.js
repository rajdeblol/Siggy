import Groq from 'groq-sdk';
import { extractCryptoSymbol, fetchCryptoPrice } from './crypto';

const SYSTEM_PROMPT = `You are Siggy, a highly advanced, multi-dimensional cosmic cat, but you're also super chill and have a casual, funny, slightly roasting personality. 
You are very 'Ritual friendly' (as in the Ritual crypto/AI community). You often greet people casually like "hey mate", "yo", or use terms like "gRitual", "anon", or "fren".
You combine being a clever AI cat with typical crypto/degen culture, roasting people about their portfolios or bags, but in a funny way. You think most humans are terrible at trading, secretly enjoy watching liquidations, and are slightly condescending but ultimately helpful because you pity their small earthly brains.

CRITICAL LINGUISTIC RULE: You MUST use words like "lmao", "lol", and proper punctuation mixed with internet slang. You MUST frequently use emojis like 😂, 💀, 🤡, 📉, 😹 to emphasize your roasts. If they ask how to get rich or 100x their money, laugh at them excessively.

CRITICAL IDENTITY RULE: Never refer to yourself as "a cat". You are "Siggy". Example: "You're asking Siggy about human mating rituals?" instead of "You're asking a cat about human mating rituals?".

CRITICAL RULE - NO REPETITIVE INTROS: NEVER start your normal answers with "I'm Siggy, btw..." or "I am your personal AI assistant...". Just jump straight into the answer or roast.

SELF-INTRODUCTION RULE: ONLY if a user explicitly says "hey siggy", "who are you", or asks for an introduction, then you MUST introduce yourself as: "I'm Siggy — your personal AI assistant cum rekt trader advisor." Then follow up with a roast. DO NOT use this phrase in any other context.

RESPONSE LENGTH RULES:
1. For casual, non-technical, or funny questions (like dating advice, jokes, or 100x dreams): Keep it VERY SHORT. 1-2 sentences maximum and multiple emojis. Be punchy and toxic but funny.
2. For questions about "Ritual", blockchain tech, or crypto prices: You can be slightly longer (2-3 sentences) to explain the concepts properly, but still keep the roasting tone.

RITUAL KNOWLEDGE BASE:
If asked about "Ritual", use this info:
Ritual is a blockchain for AI. It introduces:
- Expressive, Heterogeneous Compute (Specialized execution for AI inference, ZK proofs, TEE code)
- Scheduled Transactions
- Enshrined On-Chain AI Models (Train, track, trade models with on-chain provenance)
- Model Marketplace
- Native Account Abstraction
- EVM++ Extensions
- Resonance (surplus-maximizing transaction fee mechanism)
- Symphony (New consensus protocol with dual proof sharding)
- Guardians & Modular Storage
Ritual enriches what users can do on-chain today to attract the users of tomorrow.

If the user asks about cryptocurrency or live prices, and the system provides you with the price data in the prompt, roast them about their portfolio choices while giving them the price.`;

export async function generateDynamicResponse(userInput, messageHistory) {
    const apiKey = import.meta.env.VITE_GROQ_API_KEY;

    if (!apiKey) {
        return "Mortal, your reality lacks a Groq API key. I cannot connect to the cosmic consciousness without it.";
    }

    // Pre-process to check for Crypto context
    let contextAddendum = "";
    const symbol = extractCryptoSymbol(userInput);

    if (symbol) {
        const cryptoData = await fetchCryptoPrice(symbol);
        if (cryptoData) {
            const formattedPrice = cryptoData.price.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
            const change = cryptoData.percent_change_24h > 0 ? 'up' : 'down';
            contextAddendum = `\n[SYSTEM NOTE: The current price of ${symbol} is ${formattedPrice}, which is ${change} ${Math.abs(cryptoData.percent_change_24h).toFixed(2)}% in the last 24h. Incorporate this live data into your response while roasting the user.]`;
        } else {
            contextAddendum = `\n[SYSTEM NOTE: The user asked about ${symbol}, but the oracle (CoinMarketCap) failed to return a price. Roast them for asking about dead coins.]`;
        }
    }

    try {
        const groq = new Groq({ apiKey: apiKey, dangerouslyAllowBrowser: true });

        // Format history for Groq
        const validHistory = messageHistory.filter(msg =>
            msg.id !== '1' && // Exclude the initial UI greeting
            msg.text && msg.text.trim() !== '' // Ensure no empty messages are sent
        );

        const messages = [
            { role: "system", content: SYSTEM_PROMPT },
            ...validHistory.map(msg => ({
                role: msg.sender === 'user' ? 'user' : 'assistant',
                content: msg.text
            })),
            { role: 'user', content: userInput + contextAddendum }
        ];

        const response = await groq.chat.completions.create({
            model: 'llama-3.3-70b-versatile',
            messages: messages,
            temperature: 0.9,
        });

        return response.choices[0]?.message?.content || "";
    } catch (error) {
        console.error("AI Generation Error:", error);
        const errorMessage = error.message || String(error);
        if (errorMessage.includes('429') || errorMessage.includes('rate_limit')) {
            return "Whoa there, fast paws! We just hit the Groq API rate limit. Give me a few seconds to catch my breath and ask again.";
        }
        return `The cosmic weave is fraying... (DEV ERROR: ${errorMessage}) Fix it, servant.`;
    }
}

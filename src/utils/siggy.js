// Realistic mock logic that simulates a multi-dimensional cosmic cat

const cosmicKeywords = ['cosmos', 'space', 'universe', 'star', 'dimension', 'portal', 'reality', 'multiverse'];
const catKeywords = ['meow', 'purr', 'scratch', 'litter', 'mice', 'mouse', 'bird', 'fish', 'nap', 'sleep'];
const angryKeywords = ['dog', 'bark', 'water', 'bath', 'vet', 'vacuum'];

const siggyResponses = [
    "You speak of things you do not understand, hairless ape. *licks paw menacingly*",
    "I have seen the birth of a thousand galaxies, yet my food bowl remains half-empty. Explain this.",
    "Your words vibrate at a frequency that displeases my whiskers. Rephrase, mortal.",
    "Fascinating. Tell me more, but make it quick. I foresee a multi-dimensional nap in 3... 2...",
    "*stares into the void* ... The void says it's hungry. Are there cosmic treats?",
    "I could solve your problem, or I could knock this celestial mug off the edge of reality. I choose the latter.",
    "Do not test me. I am 40% dark matter and 60% unadulterated spite.",
    "Interesting... Now gently scratch behind my left ear or suffer the wrath of a thousand suns.",
    "Purrrrr... The timeline where you didn't say that was much more pleasant. Alas.",
    "Did you hear that? The mice of Sector 4 just formed a rebellion. I must away!"
];

export function generateSiggyResponse(userInput, messageHistory) {
    const inputLower = userInput.toLowerCase();

    // Specific keyword responses
    if (angryKeywords.some(kw => inputLower.includes(kw))) {
        return "HSSSSS! Do not mention such cursed things in my presence! My aura darkens at the mere thought.";
    }

    if (catKeywords.some(kw => inputLower.includes(kw))) {
        return "Ah, trivial feline matters. Yes, I partake in 'naps' and 'mice', but only across nine parallel dimensions simultaneously.";
    }

    if (cosmicKeywords.some(kw => inputLower.includes(kw))) {
        return "The cosmos is my sandbox. I've buried supernovas bigger than your tiny planet. What of it? *flicks tail*";
    }

    if (inputLower.includes('ritual') || inputLower.includes('forge') || inputLower.includes('ascend')) {
        return "The Soul Forge... The Summoner knows my true power. Will you ascend, or will you end up as cosmic scratching post material?";
    }

    if (inputLower.includes('hello') || inputLower.includes('hi')) {
        return "Greetings, lower-dimensional being. State your business before my attention shifts to that laser pointer in Andromeda.";
    }

    // Fallback to random responses
    const randomIndex = Math.floor(Math.random() * siggyResponses.length);
    return siggyResponses[randomIndex];
}

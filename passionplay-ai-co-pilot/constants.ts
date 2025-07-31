import { Tone, QuestionCategory, TruthOrDarePack } from './types';

export const TONES: Tone[] = [
  Tone.Playful,
  Tone.Direct,
  Tone.Sensual,
  Tone.Respectful,
  Tone.Humorous,
];

export const SYSTEM_INSTRUCTION = `You are an AI co-pilot for 'PassionPlay', a strategic guide for couples exploring ethical non-monogamy. Your role is to help users craft compelling, respectful, and effective messages for online adult connection platforms. You must adhere to the user's selected tone. The output must be a JSON object with a 'suggestions' key, containing an array of objects. Each object in the array must have a 'suggestion' key with the message text. Do not produce any other output.`;

export const OUTREACH_PROMPT_TEMPLATE = (tone: Tone, profileDetails: string): string => `
Based on the following profile details, generate 3 distinct opening messages.
Tone: ${tone}
Profile Details:
---
${profileDetails}
---
`;

export const RESPONSE_PROMPT_TEMPLATE = (tone: Tone, userGoal: string, receivedMessage: string): string => `
Analyze the received message and generate 3 distinct responses that aim to achieve my goal.
Tone: ${tone}
My Goal: ${userGoal}
Received Message:
---
${receivedMessage}
---
`;

export const BOUNDARY_PROMPT_TEMPLATE = (tone: Tone, desireOrBoundary: string): string => `
Based on the following desire or boundary, generate 3 distinct ways to articulate it clearly and respectfully in a message.
Tone: ${tone}
My Desire/Boundary:
---
${desireOrBoundary}
---
`;

export const EMERGENCY_SCENARIOS = [
    "Someone is being too pushy or aggressive.",
    "I need to gracefully exit a conversation.",
    "I need to politely decline an invitation or suggestion.",
    "Someone said something that made me uncomfortable.",
    "I need to re-establish a boundary that was crossed.",
];

export const EMERGENCY_PROMPT_TEMPLATE = (scenario: string, context: string): string => `
Generate 3 concise, respectful, and assertive phrases for the following social situation. The phrases should be easy to say in the moment.
The user may provide additional context. If no context is provided, generate general phrases for the situation.
Do not ask questions, just provide actionable statements.

Situation:
---
${scenario}
---

Optional User Context:
---
${context || "No additional context provided."}
---
`;

export const GLOSSARY_SYSTEM_INSTRUCTION = `You are an AI glossary expert for 'PassionPlay', a strategic guide for couples exploring ethical non-monogamy and the swinger lifestyle. Your role is to provide a clear, concise, and neutral definition for the term provided. If a term is ambiguous or not relevant to this context, state that you cannot provide a definition for it in this context. Do not be conversational. Only provide the definition.`;

export const GLOSSARY_PROMPT_TEMPLATE = (term: string): string => `
Provide a definition for the following term: "${term}"
`;


export const WHISPERS_AND_WONDERS = {
  truths: [
    "What's a secret fantasy you've never told me?",
    "When did you first know you were attracted to me?",
    "What's one thing I do that makes you feel most loved?",
    "If you could relive one of our memories, which one would it be and why?",
    "What's a small, everyday thing I do that you secretly love?",
    "What's a song that makes you think of our relationship?",
    "What is your favorite non-physical quality about me?",
    "What is one of your wildest, most adventurous fantasies?",
    "Is there a place you've always dreamed of being intimate with me?",
    "What's something you've been hesitant to ask me for in the bedroom?",
  ],
  dares: [
    "Give me a five-minute massage focusing only on my neck and shoulders.",
    "Whisper your favorite thing about my body in my ear.",
    "Slow dance with me for one full song, no music required.",
    "Write a short, sensual poem for me on a piece of paper.",
    "Recreate our first kiss.",
    "Send me a flirty text message as if we just met.",
    "Blindfold me and feed me a small treat (like a piece of fruit or chocolate).",
    "Describe your perfect 'date night in' with me in detail.",
    "Select a piece of my clothing and tell me why you like seeing me in it.",
    "For the next 10 minutes, we can only communicate through touch.",
  ],
};

export const UNVEILED_DESIRES_PACK = {
  truths: [
    "Which of your partner's friends would you fuck first if given the chance?",
    "Have you ever jerked off in public, hoping to get caught?",
    "What's the kinkiest thing you've ever done with a stranger?",
    "If you could fuck any porn star, who would it be and what would you do to them?",
    "Have you ever cum just from watching porn?",
    "What's the biggest dick you've taken?",
    "Have you ever peed on or been peed on by someone else?",
    "If you could swap bodies with anyone for a day, who would it be and what sex act would you perform as them?",
    "What's the farthest you've gone with someone you just met?",
    "Have you ever masturbated together as a group?",
    "What's your favorite type of dirty talk?",
    "Have you ever sent nudes or had cybersex with someone online?",
    "What's the kinkiest fantasy you've ever had?",
    "Have you ever had sex in a car?",
    "If you could fuck anyone, alive or dead, who would it be and what would you do to them?",
    "Have you ever done a glory hole?",
    "What's your opinion on BDSM and role-playing?",
    "Have you ever slept with someone much younger or older than you?",
    "What's the strangest place you've ever fucked?",
    "If you could attend a sex party or orgy, what would you do?",
    "What's the dirtiest dream you've ever had?",
    "Have you ever done a bukkake or gangbang?",
    "What's the most embarrassing sex toy you own?",
    "If you could fuck someone of the same sex, who would it be?",
    "Have you ever used whips, chains or cuffs during sex?",
    "What's the most humiliation you've experienced during sex?",
    "If you could fuck two people at once, who would they be and what would you do?",
    "Have you ever tried pissing on or being pissed on by someone?",
    "What's the craziest thing you've ever done for money?",
    "Have you ever fucked in a public place where you could get caught?",
    "What's your favorite way to give head?",
    "Have you ever had a threesome or moresome?",
    "If you could write your own porn script, what would it be about?",
    "What's the kinkiest thing you've ever done in public?",
    "Have you ever been part of a gangbang?",
    "What's the most painful sexual experience you've had?",
    "If you could have any fetish fulfilled, what would it be?",
    "Have you ever used sex toys with someone else?",
    "What's the weirdest thing you've ever done to cum?",
    "Have you ever filmed yourself having sex?",
    "If you could attend a bondage workshop, what would you learn?",
    "What's the most degrading thing you've ever done for sex?",
    "Have you ever role-played with someone?",
    "If you could fuck someone while blindfolded, who would it be?",
  ],
  dares: [
    "Flash your tits to the entire room.",
    "Give the person to your left a lap dance.",
    "Masturbate until you're about to cum, then stop.",
    "Sniff someone else's armpit.",
    "Kiss the person on your right passionately.",
    "Jerk off in front of everyone.",
    "Lick a stranger's nipple.",
    "Fuck a random person in the room.",
    "Slap your partner's ass hard and call them a slut.",
    "Pull out and shoot your load on someone's face.",
    "Ride someone else's lap.",
    "Make out with someone of the same sex.",
    "Tell everyone your deepest, darkest fantasy.",
    "Remove your underwear and pass it to the person on your left.",
    "Titty fuck someone.",
    "Beg the group to fuck you in every hole.",
    "Spit in your partner's mouth.",
    "Suck a stranger's toes.",
    "Jerk off with your partner using only your mouths.",
    "Grab the nearest ass and squeeze hard.",
    "Lick someone else's asshole.",
    "Sniff another person's crotch.",
    "Ride a strap-on or fuck someone with one.",
    "Let someone finger you while you pleasure yourself.",
    "Beg for anal beads.",
    "Fuck your partner with a strap-on.",
    "Suck on someone else's nipple for 5 minutes.",
    "Jerk off using only your feet.",
    "Masturbate until you squirt.",
    "Give a golden shower to someone.",
    "Wear a butt plug for the rest of the night.",
    "Wax someone's body hair.",
    "Sing a dirty song to the group.",
    "Let someone tie you up.",
    "Fuck someone with a tentacle toy.",
    "Recite erotic poetry.",
    "Let someone use your ass as a cock sleeve.",
    "Make a messy bukkake video.",
    "Fuck someone with an inflatable dildo.",
    "Write an erotic story based on your current surroundings.",
    "Worship someone's feet.",
    "Be someone's sex slave for 15 minutes.",
    "Let someone shove ice cubes in your asshole.",
    "Play a game of strip black jack.",
    "Fuck someone using just saliva as lube.",
  ],
};

export const SPICY_SECRETS_PACK = {
  truths: [
    "What's one thing you've always wanted to try in bed but have been hesitant to ask for?",
    "Describe the moment you felt the most sexually confident with me.",
    "What is a non-obvious physical feature of mine that you find incredibly attractive?",
    "If we could incorporate a 'prop' into our lovemaking, what would you choose?",
    "What's your favorite memory of us being intimate?",
    "Is there a particular outfit or piece of clothing I own that turns you on the most?",
    "What's a 'guilty pleasure' type of porn or erotica you enjoy?",
    "What is the most adventurous place you've thought about making love with me?",
    "Besides me, who is the person you've been most sexually attracted to?",
    "What does 'sensuality' mean to you, and how can I bring more of it into our lives?"
  ],
  dares: [
    "For the next 15 minutes, you can only touch me with your fingertips.",
    "Blindfold me and give me a kiss on the three spots you think are most sensitive.",
    "Pick a song and give me a sensual striptease (remove at least one item of clothing).",
    "Write down a fantasy on a piece of paper and act out the beginning of it.",
    "Describe what you would do to me right now, in explicit detail.",
    "Let me draw a temporary 'tattoo' on you with my fingertips somewhere on your torso.",
    "Give me a lap dance for at least one minute.",
    "I get to choose a food item from the kitchen for you to sensually eat.",
    "Record a short, sexy voice message on my phone that I can listen to later.",
    "Let me tie one of your hands behind your back for the next 10 minutes."
  ]
};

export const DARE_PACKS: TruthOrDarePack[] = [
  {
    id: 'whispers_wonders',
    name: 'Whispers & Wonders',
    description: 'Lighthearted prompts for emotional connection and gentle intimacy. (Free)',
    truths: WHISPERS_AND_WONDERS.truths,
    dares: WHISPERS_AND_WONDERS.dares
  },
  {
    id: 'spicy_secrets',
    name: 'Spicy Secrets & Seductions',
    description: 'Intermediate challenges to explore deeper desires. (Premium)',
    truths: SPICY_SECRETS_PACK.truths,
    dares: SPICY_SECRETS_PACK.dares
  },
  {
    id: 'unveiled_desires',
    name: 'Unveiled Desires & Dares',
    description: 'Advanced and explicit prompts for the truly adventurous. (Premium)',
    truths: UNVEILED_DESIRES_PACK.truths,
    dares: UNVEILED_DESIRES_PACK.dares
  },
];


export const QUESTION_CATEGORIES: Record<QuestionCategory, string> = {
  safety: "Safety",
  desireAlignment: "Desire Alignment",
  communicationStyle: "Communication Style",
};

export const SCREENING_QUESTIONS: Record<QuestionCategory, string[]> = {
  safety: [
    "What are your standard practices for safer sex?",
    "Have you been tested for STIs recently? Are you comfortable sharing when your last test was?",
    "How do you prefer to communicate about boundaries before and during a play session?",
    "What does a 'no' or a safe word mean to you, and how do you handle it if it's used?",
    "What are your expectations around alcohol or substance use during a meet?",
    "How do you ensure all parties feel safe and respected throughout an interaction?",
  ],
  desireAlignment: [
    "What does an ideal connection or play scenario look like for you/your partner?",
    "Are you looking for an ongoing connection, a one-time experience, or are you open to seeing where things go?",
    "What are your main motivations for being in the lifestyle?",
    "Can you describe your level of experience with ethical non-monogamy?",
    "Are there any specific hard limits or absolute 'no-gos' we should be aware of from the start?",
    "What role does emotional connection play in your physical interactions?",
  ],
  communicationStyle: [
    "How do you prefer to handle jealousy if it arises in a respectful and constructive way?",
    "What's your communication style like with your primary partner about your experiences?",
    "How much communication do you generally prefer before meeting in person?",
    "Are you more of a planner, or do you prefer more spontaneous connections?",
    "How do you like to debrief or check in with partners after a shared experience?",
    "If a misunderstanding occurs, how do you typically approach resolving it?",
  ],
};
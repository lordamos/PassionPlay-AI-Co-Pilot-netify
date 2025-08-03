var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
import { GoogleGenAI, Type } from "@google/genai";
// This is a server-side file. `process.env` will be available.
var apiKey = process.env.API_KEY;
if (!apiKey) {
    throw new Error("API_KEY environment variable not set.");
}
var ai = new GoogleGenAI({ apiKey: apiKey });
var suggestionSchema = {
    type: Type.OBJECT,
    properties: {
        suggestions: {
            type: Type.ARRAY,
            description: "An array of 3 distinct message suggestions.",
            items: {
                type: Type.OBJECT,
                properties: {
                    suggestion: {
                        type: Type.STRING,
                        description: "A single, complete message suggestion as a string.",
                    },
                },
                required: ["suggestion"],
            },
        },
    },
    required: ["suggestions"],
};
// Moved from frontend constants.ts
var SYSTEM_INSTRUCTION = "You are an AI co-pilot for 'PassionPlay', a strategic guide for couples exploring ethical non-monogamy. Your role is to help users craft compelling, respectful, and effective messages for online adult connection platforms. You must adhere to the user's selected tone. The output must be a JSON object with a 'suggestions' key, containing an array of objects. Each object in the array must have a 'suggestion' key with the message text. Do not produce any other output.";
var GLOSSARY_SYSTEM_INSTRUCTION = "You are an AI glossary expert for 'PassionPlay', a strategic guide for couples exploring ethical non-monogamy and the swinger lifestyle. Your role is to provide a clear, concise, and neutral definition for the term provided. If a term is ambiguous or not relevant to this context, state that you cannot provide a definition for it in this context. Do not be conversational. Only provide the definition.";
var getPrompt = function (payload) {
    var mode = payload.mode, tone = payload.tone, userInput = payload.userInput, userGoal = payload.userGoal;
    switch (mode) {
        case 'OUTREACH': return "Based on the following profile details, generate 3 distinct opening messages. Tone: ".concat(tone, ". Profile Details: --- ").concat(userInput, " ---");
        case 'RESPONSE': return "Analyze the received message and generate 3 distinct responses that aim to achieve my goal. Tone: ".concat(tone, ". My Goal: ").concat(userGoal, ". Received Message: --- ").concat(userInput, " ---");
        case 'BOUNDARY': return "Based on the following desire or boundary, generate 3 distinct ways to articulate it clearly and respectfully in a message. Tone: ".concat(tone, ". My Desire/Boundary: --- ").concat(userInput, " ---");
        case 'EMERGENCY_STARTER': return "Generate 3 concise, respectful, and assertive phrases for the following social situation: \"".concat(userGoal, "\". The user may provide additional context: \"").concat(userInput || "No additional context provided.", "\". Do not ask questions, just provide actionable statements.");
        case 'GLOSSARY': return "Provide a definition for the following term: \"".concat(userInput, "\"");
        default: throw new Error("Unsupported AI mode: ".concat(mode));
    }
};
var handler = function (event, context) { return __awaiter(void 0, void 0, void 0, function () {
    var body, mode, prompt_1, response, response, parsed, suggestions, error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (event.httpMethod !== 'POST') {
                    return [2 /*return*/, { statusCode: 405, body: JSON.stringify({ message: 'Method Not Allowed' }) }];
                }
                _a.label = 1;
            case 1:
                _a.trys.push([1, 6, , 7]);
                body = JSON.parse(event.body || '{}');
                mode = body.mode;
                prompt_1 = getPrompt(body);
                if (!(mode === 'GLOSSARY')) return [3 /*break*/, 3];
                return [4 /*yield*/, ai.models.generateContent({
                        model: 'gemini-2.5-flash',
                        contents: prompt_1,
                        config: { systemInstruction: GLOSSARY_SYSTEM_INSTRUCTION, temperature: 0.2 }
                    })];
            case 2:
                response = _a.sent();
                return [2 /*return*/, { statusCode: 200, body: JSON.stringify({ definition: response.text }) }];
            case 3: return [4 /*yield*/, ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: prompt_1,
                    config: {
                        systemInstruction: SYSTEM_INSTRUCTION,
                        responseMimeType: "application/json",
                        responseSchema: suggestionSchema,
                        temperature: mode === 'EMERGENCY_STARTER' ? 0.7 : 0.8,
                    }
                })];
            case 4:
                response = _a.sent();
                parsed = JSON.parse(response.text.trim());
                suggestions = parsed.suggestions.map(function (s) { return s.suggestion; });
                return [2 /*return*/, { statusCode: 200, body: JSON.stringify({ suggestions: suggestions }) }];
            case 5: return [3 /*break*/, 7];
            case 6:
                error_1 = _a.sent();
                console.error('AI handler failed:', error_1);
                return [2 /*return*/, {
                        statusCode: 500,
                        body: JSON.stringify({ message: error_1.message || 'An internal server error occurred.' }),
                    }];
            case 7: return [2 /*return*/];
        }
    });
}); };
export { handler };

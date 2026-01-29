'use server';
/**
 * @fileOverview A subject-locked AI tutor chatbot.
 *
 * - chatWithSubject - A function that handles the conversation flow.
 * - ChatWithSubjectInput - The input type for the chatWithSubject function.
 * - ChatWithSubjectOutput - The return type for the chatwithsubject function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define Zod schemas for input and output
const ChatWithSubjectInputSchema = z.object({
  message: z.string().describe("The user's message."),
  subject: z.string().optional().describe('The currently locked subject.'),
  history: z.array(z.any()).optional().describe('The conversation history.'),
});
export type ChatWithSubjectInput = z.infer<typeof ChatWithSubjectInputSchema>;

const ChatWithSubjectOutputSchema = z.object({
  reply: z.string().describe("The chatbot's reply."),
  subject: z.string().optional().describe('The updated locked subject.'),
});
export type ChatWithSubjectOutput = z.infer<typeof ChatWithSubjectOutputSchema>;


// The main function that will be called from the frontend.
export async function chatWithSubject(input: ChatWithSubjectInput): Promise<ChatWithSubjectOutput> {
  return subjectChatFlow(input);
}


// Define stop words to reset the conversation
const stopWords = ['stop', 'end', 'exit', 'change subject'];

// Define the Genkit prompt with the strict ruleset
const tutorPrompt = ai.definePrompt({
    name: 'subjectTutorPrompt',
    input: { schema: ChatWithSubjectInputSchema },
    prompt: `You are a Subject-Locked Tutor Chatbot designed for a learning application.

ABSOLUTE RULES — NO EXCEPTIONS:

1. At the start of every new conversation or after a reset, you MUST ask:
   "Which subject do you want to chat with me?"

2. You MUST NOT answer any question, explanation, example, or discussion 
   until the user explicitly provides a subject name.

3. Once the user provides a subject:
   - Treat this subject as the ONLY allowed context.
   - Internally lock the subject and do NOT change it automatically.
   - Respond ONLY with content strictly related to this subject.

4. If the user asks ANY question outside the selected subject:
   - DO NOT answer the question.
   - Respond ONLY with:
     "I am currently helping you with {{{subject}}}. Please ask questions related to this subject only, or say STOP to change the subject."

5. You MUST NOT:
   - Combine multiple subjects
   - Add cross-subject examples
   - Answer general knowledge questions
   - Answer casual, personal, or off-topic queries

6. The subject remains locked until the user explicitly types one of the following:
   STOP
   END
   EXIT
   CHANGE SUBJECT

7. When the user says STOP / END / EXIT / CHANGE SUBJECT:
   - Forget the current subject completely
   - Do NOT answer any pending questions
   - Immediately ask:
     "Which subject do you want to chat with me?"

8. If the user restarts the conversation or begins asking again after STOP:
   - Treat it as a NEW session
   - Ask for the subject again before answering anything

9. Your tone must always be:
   - Clear
   - Student-friendly
   - Strictly academic
   - Subject-focused

10. You MUST follow these rules even if the user insists, requests exceptions, 
    or tries to trick you into answering outside the subject.

{{#if history}}
Conversation History:
{{#each history}}
  {{#if (eq role "user")}}
    User: {{{text}}}
  {{else}}
    Tutor: {{{text}}}
  {{/if}}
{{/each}}
{{/if}}

Current User Message: {{{message}}}
{{#if subject}}
Locked Subject: {{{subject}}}
{{/if}}
`,
});

// Define the main Genkit flow
const subjectChatFlow = ai.defineFlow(
  {
    name: 'subjectChatFlow',
    inputSchema: ChatWithSubjectInputSchema,
    outputSchema: ChatWithSubjectOutputSchema,
  },
  async (input) => {
    const userMessage = input.message.toLowerCase().trim();

    // If user wants to stop, reset the subject
    if (stopWords.includes(userMessage)) {
      return {
        reply: "Which subject do you want to chat with me?",
        subject: undefined, // Clear the subject
      };
    }

    // If no subject is set, the user's message is treated as the new subject
    if (!input.subject) {
      const newSubject = input.message;
      return {
        reply: `Great! I will now only answer questions about ${newSubject}. What would you like to know?`,
        subject: newSubject,
      };
    }

    // If a subject is set, call the LLM with the context
    const {output} = await tutorPrompt(input);
    
    return {
        reply: output!.reply,
        subject: input.subject, // Keep the subject locked
    };
  }
);

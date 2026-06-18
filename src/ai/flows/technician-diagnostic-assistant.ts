'use server';
/**
 * @fileOverview A GenAI-powered assistant for technicians to get diagnostic suggestions and spare part recommendations.
 *
 * - technicianDiagnosticAssistant - A function that handles the diagnostic assistant process.
 * - TechnicianDiagnosticAssistantInput - The input type for the technicianDiagnosticAssistant function.
 * - TechnicianDiagnosticAssistantOutput - The return type for the technicianDiagnosticAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TechnicianDiagnosticAssistantInputSchema = z.object({
  serialNumber: z.string().describe('The serial number of the printer.'),
  problemDescription: z.string().describe('A detailed description of the printer\'s problem.'),
});
export type TechnicianDiagnosticAssistantInput = z.infer<typeof TechnicianDiagnosticAssistantInputSchema>;

const TechnicianDiagnosticAssistantOutputSchema = z.object({
  diagnosticSuggestions: z.array(z.string()).describe('A list of diagnostic suggestions.'),
  recommendedSpareParts: z.array(z.string()).describe('A list of recommended spare parts.'),
});
export type TechnicianDiagnosticAssistantOutput = z.infer<typeof TechnicianDiagnosticAssistantOutputSchema>;

export async function technicianDiagnosticAssistant(
  input: TechnicianDiagnosticAssistantInput
): Promise<TechnicianDiagnosticAssistantOutput> {
  return technicianDiagnosticAssistantFlow(input);
}

const technicianDiagnosticAssistantPrompt = ai.definePrompt({
  name: 'technicianDiagnosticAssistantPrompt',
  input: { schema: TechnicianDiagnosticAssistantInputSchema },
  output: { schema: TechnicianDiagnosticAssistantOutputSchema },
  prompt: `You are an expert printer technician assistant. Your task is to provide real-time diagnostic suggestions and recommend necessary spare parts based on the provided printer's serial number and problem description. Leverage your knowledge of common printer issues, historical service data, and typical part requirements for various printer models.

Printer Serial Number: {{{serialNumber}}}
Problem Description: {{{problemDescription}}}

Provide diagnostic suggestions and a list of recommended spare parts in JSON format.`,
});

const technicianDiagnosticAssistantFlow = ai.defineFlow(
  {
    name: 'technicianDiagnosticAssistantFlow',
    inputSchema: TechnicianDiagnosticAssistantInputSchema,
    outputSchema: TechnicianDiagnosticAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await technicianDiagnosticAssistantPrompt(input);
    return output!;
  }
);

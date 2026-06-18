'use server';
/**
 * @fileOverview An AI agent for intelligent technician assignment.
 *
 * - intelligentTechnicianAssignment - A function that recommends the best technician for a service call.
 * - IntelligentTechnicianAssignmentInput - The input type for the intelligentTechnicianAssignment function.
 * - IntelligentTechnicianAssignmentOutput - The return type for the intelligentTechnicianAssignment function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const IntelligentTechnicianAssignmentInputSchema = z.object({
  customerLocation: z.string().describe('The physical address or coordinates of the customer for the service call.'),
  printerBrand: z.string().describe('The brand of the printer that needs service.'),
  printerModel: z.string().describe('The model of the printer that needs service.'),
  problemDescription: z.string().describe('A detailed description of the problem with the printer.'),
  priorityLevel: z.enum(['Low', 'Medium', 'High', 'Critical']).describe('The priority level of the service call.'),
});
export type IntelligentTechnicianAssignmentInput = z.infer<typeof IntelligentTechnicianAssignmentInputSchema>;

const RecommendedTechnicianSchema = z.object({
  id: z.string().describe('The unique identifier of the recommended technician.'),
  name: z.string().describe('The name of the recommended technician.'),
  reasoning: z.string().describe('The reason why this technician is recommended, considering proximity, skills, and workload.'),
});

const IntelligentTechnicianAssignmentOutputSchema = z.object({
  recommendedTechnicians: z.array(RecommendedTechnicianSchema).describe('An array of recommended technicians, ordered by suitability.'),
  summary: z.string().describe('A summary of the assignment recommendation process and key considerations.'),
});
export type IntelligentTechnicianAssignmentOutput = z.infer<typeof IntelligentTechnicianAssignmentOutputSchema>;

// --- Tools --- //

// Dummy data for simulation
const dummyTechnicians = [
  {
    id: 'tech-001',
    name: 'Alice Smith',
    currentLocation: '123 Main St, Anytown', // Simulate closer to customerLocation
    skills: ['HP LaserJet', 'Epson Inkjet', 'Networking'],
    workload: 1, // Number of active jobs
  },
  {
    id: 'tech-002',
    name: 'Bob Johnson',
    currentLocation: '456 Oak Ave, Anytown', // Simulate further
    skills: ['Epson Inkjet', 'Brother All-in-One'],
    workload: 3,
  },
  {
    id: 'tech-003',
    name: 'Charlie Brown',
    currentLocation: '789 Pine Rd, Anytown', // Simulate moderate distance
    skills: ['HP LaserJet', 'Canon Photo Printer'],
    workload: 0,
  },
];

const dummyPrinterSkillRequirements: { [key: string]: string[] } = {
  'HP LaserJet': ['HP LaserJet', 'Networking'],
  'Epson Inkjet': ['Epson Inkjet'],
  'Brother All-in-One': ['Brother All-in-One', 'Scanning'],
  'Canon Photo Printer': ['Canon Photo Printer', 'Color Calibration'],
};

const getTechnicianData = ai.defineTool(
  {
    name: 'getTechnicianData',
    description: 'Retrieves current location, skills, and workload for all available technicians.',
    inputSchema: z.object({}), // No specific input needed for this example, retrieves all
    outputSchema: z.array(
      z.object({
        id: z.string(),
        name: z.string(),
        currentLocation: z.string(),
        skills: z.array(z.string()),
        workload: z.number(),
      })
    ),
  },
  async () => {
    // In a real application, this would fetch data from a database or external service.
    // Simulating delay for tool call.
    await new Promise((resolve) => setTimeout(resolve, 100));
    return dummyTechnicians;
  }
);

const getRequiredSkillsForPrinter = ai.defineTool(
  {
    name: 'getRequiredSkillsForPrinter',
    description: 'Retrieves the list of technical skills required to service a specific printer model.',
    inputSchema: z.object({
      printerModel: z.string().describe('The model of the printer.'),
    }),
    outputSchema: z.array(z.string()),
  },
  async (input) => {
    // Simulate fetching required skills.
    await new Promise((resolve) => setTimeout(resolve, 50));
    const skills = dummyPrinterSkillRequirements[input.printerModel] || [];
    return skills;
  }
);

// --- Prompt Definition --- //

const intelligentTechnicianAssignmentPrompt = ai.definePrompt({
  name: 'intelligentTechnicianAssignmentPrompt',
  input: { schema: IntelligentTechnicianAssignmentInputSchema },
  output: { schema: IntelligentTechnicianAssignmentOutputSchema },
  tools: [getTechnicianData, getRequiredSkillsForPrinter],
  prompt: `You are an intelligent dispatch engine for a printer service company. Your goal is to recommend the best technician(s) for a service call based on several factors.

Service Call Details:
Customer Location: {{{customerLocation}}}
Printer Brand: {{{printerBrand}}}
Printer Model: {{{printerModel}}}
Problem Description: {{{problemDescription}}}
Priority Level: {{{priorityLevel}}}

Instructions:
1. Use the available tools to gather technician data and printer skill requirements.
2. Analyze each technician's suitability based on:
   - **Proximity:** How close is the technician's current location to the customer's location? (Assume that technicians with a similar general location, e.g., 'Anytown', are closer).
   - **Skills:** Does the technician possess the necessary skills for the specific printer model?
   - **Workload:** How many active jobs does the technician currently have? Lower workload is generally better for quicker dispatch.
3. Prioritize technicians who are closer, have all required skills, and have a lower workload.
4. Provide a reasoning for each recommended technician, explaining why they are suitable.
5. Recommend up to 3 technicians, ordered by their suitability.
6. Provide a concise summary of the recommendation process.

Consider 'High' and 'Critical' priority calls require a technician with lower workload and higher skill match.
`,
});

// --- Flow Definition --- //

const intelligentTechnicianAssignmentFlow = ai.defineFlow(
  {
    name: 'intelligentTechnicianAssignmentFlow',
    inputSchema: IntelligentTechnicianAssignmentInputSchema,
    outputSchema: IntelligentTechnicianAssignmentOutputSchema,
  },
  async (input) => {
    const { output } = await intelligentTechnicianAssignmentPrompt(input);
    return output!;
  }
);

export async function intelligentTechnicianAssignment(
  input: IntelligentTechnicianAssignmentInput
): Promise<IntelligentTechnicianAssignmentOutput> {
  return intelligentTechnicianAssignmentFlow(input);
}

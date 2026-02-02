// This is a server-side file.
"use server";

import { generateCelebrationAnimation } from "@/ai/flows/generate-celebration-animation";
import type { CelebrationAnimationOutput } from "@/ai/flows/generate-celebration-animation";

/**
 * Triggers the celebration animation flow on the server.
 * This function is called from the client when the user clicks "Yes".
 * @returns A promise that resolves with the animation data or an error.
 */
export async function triggerCelebration(): Promise<{
  success: boolean;
  data?: CelebrationAnimationOutput['animationData'];
  error?: string;
}> {
  try {
    const result = await generateCelebrationAnimation({ trigger: true });
    // The result from the AI flow can be used here if needed for server-side logic.
    // For this app, we simply confirm it was triggered.
    console.log("Celebration animation triggered via Genkit flow.");
    return { success: true, data: result.animationData };
  } catch (error) {
    console.error("Error triggering celebration animation:", error);
    return { success: false, error: "Failed to generate animation." };
  }
}

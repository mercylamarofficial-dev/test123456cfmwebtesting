"use server";

import { z } from "zod";
import { getServerConfig } from "../config.server";

// Example Next.js Server Action:
//   const result = await getGreeting({ name: "Ada" })
// The function body runs server-only.

const greetingInputSchema = z.object({ name: z.string().min(1) });

export async function getGreeting(data: { name: string }) {
  // Validate input
  greetingInputSchema.parse(data);

  const config = getServerConfig();
  return {
    greeting: `Hello, ${data.name}!`,
    mode: config.nodeEnv ?? "unknown",
  };
}

import process from "node:process";

// Server-only config.
//
// When to use which env-access pattern:
//   - .server.ts module (this file): server-only helpers reused across
//     the app. Wrap reads in a function.
//   - inline process.env inside a Server Action or Route Handler: one-off reads
//     not reused elsewhere.
//   - process.env.NEXT_PUBLIC_FOO: PUBLIC config readable from both client
//     and server. Define in .env with the NEXT_PUBLIC_ prefix.
//     Never put secrets here — they ship to the browser.

export function getServerConfig() {
  return {
    nodeEnv: process.env.NODE_ENV,
    // Add server-only values here, e.g.:
    //   databaseUrl: process.env.DATABASE_URL,
    //   stripeSecretKey: process.env.STRIPE_SECRET_KEY,
  };
}

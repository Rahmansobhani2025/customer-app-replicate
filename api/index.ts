// Vercel entry point: serves the Express app in server/app.ts for every /api/* request.
// The ".js" extension is required: the project is ESM ("type": "module"), where Node does not
// add extensions automatically. TypeScript maps it to server/app.ts.
import app from "../server/app.js";

export default app;

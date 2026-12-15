import * as pendo from "pendo-server-sdk";
import { createApp } from "./app.js";

// Pendo Agent Analytics for the Tripwise Assistant. Set PENDO_DISABLED=true to turn it off.
pendo.init({
  apiKey: "ea0810ef-76f1-4863-9e19-d1a638938aff",
  agentId: "XKBoJTH39kme2IczZhSb9T_s-ro",
  endpoint: "https://app.pendo-dev.pendo-dev.com",
  autoPatch: true,
});

const port = Number(process.env.PORT) || 3001;
const corsOrigin = process.env.CORS_ORIGIN ?? "http://localhost:5173";

createApp(corsOrigin).listen(port, () => {
  console.log(`Tripwise API on port ${port}, allowing ${corsOrigin}`);
});

// Send the last buffered Pendo events before the process exits.
async function stop(): Promise<void> {
  await pendo.shutdown();
  process.exit(0);
}
process.on("SIGINT", () => void stop());
process.on("SIGTERM", () => void stop());

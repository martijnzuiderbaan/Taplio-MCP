import { TaplioClient } from "../packages/taplio-client/src/taplioClient.js";

const client = new TaplioClient();
const status = await client.ensureAuthenticatedSession();
console.log(JSON.stringify(status, null, 2));
await client.close();
process.exit(status.loginRequired ? 1 : 0);

import { TaplioClient } from "../packages/taplio-client/src/taplioClient.js";

const client = new TaplioClient();
const result = await client.ensureAuthenticatedSession();
console.log(JSON.stringify(result, null, 2));
await client.close();

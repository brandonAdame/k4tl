import { Hono } from "hono";
import { logger } from "hono/logger";
import { cors } from "hono/cors";
import events from "./api/events";
import form from "./api/form";

export type Bindings = {
  FORM_CARRY_URL: string;
  SUPABASE_URL: string;
  SUPABASE_KEY: string;
};

export const app = new Hono<{ Bindings: Bindings }>().basePath("/api");

app.use(cors()).use(logger());

app.route("/events", events).route("/form", form);

export default app;

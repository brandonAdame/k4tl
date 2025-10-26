import { Hono } from "hono";
import { createSupabaseClient } from "../db/supabase";
import type { Bindings } from "..";

export const events = new Hono<{ Bindings: Bindings }>().get("/", async (c) => {
  // Get query parameters for pagination and filtering
  const page = parseInt(c.req.query("page") ?? "1");
  const limit = 4;
  const startDate = c.req.query("startDate");
  const endDate = c.req.query("endDate");

  const start = (page - 1) * limit;
  const end = start + (limit - 1);

  const supabase = createSupabaseClient(
    process.env.SUPABASE_URL as string,
    process.env.SUPABASE_KEY as string
  );

  // Call supabase to get events from the "upcoming_events" table
  let query = supabase.from("upcoming_events").select("*", { count: "exact" });

  if (startDate) {
    query = query.gte("event_date", `${startDate}`);
  }

  if (endDate) {
    query = query.lte("event_date", `${endDate}`);
  }

  query = query.order("event_date", { ascending: true }).range(start, end);

  const { data: events, count, error } = await query;

  if (error) {
    return c.json(
      { message: "Error fetching events", error: error },
      { status: 500 }
    );
  }

  return c.json({ events, count: count }, { status: 200 });
});

export default events;

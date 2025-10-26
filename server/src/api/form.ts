import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { contactSchema } from "@shared/schemas/contact";
import axios from "axios";
import { HTTPException } from "hono/http-exception";
import type { Bindings } from "..";

export const form = new Hono<{ Bindings: Bindings }>().post(
  "/contact",
  zValidator("json", contactSchema),
  async (c) => {
    const data = c.req.valid("json");
    const formCarryUrl = process.env.FORM_CARRY_URL as string;

    const resp = await axios.post(formCarryUrl, data, {
      headers: { Accept: "application/json" },
    });

    if (resp.status !== 200) {
      throw new HTTPException(500, {
        message: "Failed to submit form",
      });
    }

    return c.json({ success: true });
  }
);

export default form;

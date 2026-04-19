import { Router } from "express";
import { db, demoRequestsTable } from "@workspace/db";
import { Resend } from "resend";
import { z } from "zod";

const router = Router();

const demoRequestSchema = z.object({
  name: z.string().min(1, "Name is required"),
  businessName: z.string().min(1, "Business name is required"),
  businessType: z.string().min(1, "Business type is required"),
  phone: z.string().min(7, "Valid phone number is required"),
  email: z.string().email().optional().or(z.literal("")),
  website: z.string().optional(),
});

router.post("/demo-request", async (req, res) => {
  const parsed = demoRequestSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid input" });
    return;
  }

  const { name, businessName, businessType, phone, email, website } = parsed.data;

  try {
    const [inserted] = await db
      .insert(demoRequestsTable)
      .values({ name, businessName, businessType, phone, email: email || null, website: website || null })
      .returning({ id: demoRequestsTable.id });

    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: "AnSara Demo Requests <onboarding@resend.dev>",
        to: ["Julian@getansara.com"],
        subject: `New Demo Request: ${businessName}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #f9f9f9; border-radius: 8px;">
            <div style="background: #4c1d95; padding: 16px 24px; border-radius: 8px 8px 0 0;">
              <h1 style="color: white; margin: 0; font-size: 20px;">New Demo Request</h1>
            </div>
            <div style="background: white; padding: 24px; border-radius: 0 0 8px 8px; border: 1px solid #e5e7eb;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px 0; color: #6b7280; width: 140px; font-size: 14px;">Name</td>
                  <td style="padding: 10px 0; font-weight: 600; font-size: 14px;">${name}</td>
                </tr>
                <tr style="border-top: 1px solid #f3f4f6;">
                  <td style="padding: 10px 0; color: #6b7280; font-size: 14px;">Business Name</td>
                  <td style="padding: 10px 0; font-weight: 600; font-size: 14px;">${businessName}</td>
                </tr>
                <tr style="border-top: 1px solid #f3f4f6;">
                  <td style="padding: 10px 0; color: #6b7280; font-size: 14px;">Business Type</td>
                  <td style="padding: 10px 0; font-weight: 600; font-size: 14px;">${businessType}</td>
                </tr>
                <tr style="border-top: 1px solid #f3f4f6;">
                  <td style="padding: 10px 0; color: #6b7280; font-size: 14px;">Phone</td>
                  <td style="padding: 10px 0; font-weight: 600; font-size: 14px;">${phone}</td>
                </tr>
                ${email ? `
                <tr style="border-top: 1px solid #f3f4f6;">
                  <td style="padding: 10px 0; color: #6b7280; font-size: 14px;">Email</td>
                  <td style="padding: 10px 0; font-weight: 600; font-size: 14px;">${email}</td>
                </tr>` : ""}
                ${website ? `
                <tr style="border-top: 1px solid #f3f4f6;">
                  <td style="padding: 10px 0; color: #6b7280; font-size: 14px;">Website</td>
                  <td style="padding: 10px 0; font-weight: 600; font-size: 14px;"><a href="${website}" style="color: #7c3aed;">${website}</a></td>
                </tr>` : ""}
              </table>
              <div style="margin-top: 20px; padding: 12px 16px; background: #f5f3ff; border-radius: 6px; border-left: 4px solid #7c3aed;">
                <p style="margin: 0; font-size: 13px; color: #5b21b6;">Submitted via getansara.com</p>
              </div>
            </div>
          </div>
        `,
      });
    }

    res.status(201).json({ success: true, message: "Demo request submitted successfully", id: inserted.id });
  } catch (err) {
    req.log.error({ err }, "Failed to submit demo request");
    res.status(500).json({ error: "Failed to submit demo request. Please try again." });
  }
});

export default router;

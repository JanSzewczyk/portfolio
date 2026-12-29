"use server";

import { getLogger } from "@logtape/logtape";
import { headers } from "next/headers";
import { createElement } from "react";
import { type CreateEmailResponseSuccess, Resend } from "resend";

import { env } from "~/data/env/server";
import { ContactEmail } from "~/features/contact/components/templates/contact-email";
import { type ContactFormData, contactFormSchema } from "~/features/contact/schemas/contact.schema";
import { checkContactRateLimit, getClientKey } from "~/features/contact/server/rate-limit";
import { withRequestContext } from "~/lib/request-context";
import type { ActionResponse } from "~/lib/server-action";

const log = getLogger(["app", "contact", "actions"]);

// Initialize Resend client
const resend = new Resend(env.RESEND_API_KEY);

export async function sendContactEmail(formData: ContactFormData): ActionResponse<CreateEmailResponseSuccess> {
  return withRequestContext(async (): ActionResponse<CreateEmailResponseSuccess> => {
    try {
      const rateLimit = checkContactRateLimit(getClientKey(await headers()));

      if (!rateLimit.allowed) {
        log.warn("Rate-limited contact form submission", { retryAfterMs: rateLimit.retryAfterMs });

        return {
          error: "Too many messages. Please try again later.",
          success: false
        };
      }

      // Re-validate on the server (defense in depth) — never trust the client-side type alone
      const validation = contactFormSchema.safeParse(formData);

      if (!validation.success) {
        log.warn("Rejected invalid contact form submission", {
          issues: validation.error.issues.map((issue) => ({ message: issue.message, path: issue.path }))
        });

        return {
          error: "Invalid form data. Please check your input and try again.",
          success: false
        };
      }

      const validatedData = validation.data;

      // Log the attempt
      log.info("Attempting to send contact email", { messageLength: validatedData.message.length });

      // Send email via Resend
      const { data, error } = await resend.emails.send({
        from: env.RESEND_FROM_EMAIL,
        react: createElement(ContactEmail, validatedData),
        replyTo: validatedData.email,
        subject: `Portfolio Contact: ${validatedData.name}`,
        to: env.RESEND_TO_EMAIL
      });

      if (error) {
        /** Not the whole provider error: its message can quote an email address. */
        log.error("Failed to send contact email via Resend", { errorCode: error.name, statusCode: error.statusCode });

        return {
          error: "Failed to send email. Please try again later or contact me directly via email.",
          success: false
        };
      }

      log.info("Contact email sent successfully", { emailId: data?.id });

      return {
        data,
        success: true
      };
    } catch (error) {
      log.error("Unexpected error sending contact email", { error });

      // Generic error message for unexpected failures
      return {
        error: "An unexpected error occurred. Please try again later.",
        success: false
      };
    }
  });
}

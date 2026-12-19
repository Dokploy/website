import { getHubSpotUTK, submitToHubSpot } from "@/lib/hubspot";
import { notifySlack } from "@/lib/slack";
import { createFileRoute } from "@tanstack/react-router";
import freeEmailDomains from "free-email-domains";
import { Resend } from "resend";

const FREE_EMAIL_DOMAINS: Set<string> = new Set(freeEmailDomains);

interface ContactFormData {
	inquiryType: "support" | "sales";
	teamSize?: string;
	serverCount?: string;
	firstName: string;
	lastName: string;
	email: string;
	company: string;
	message: string;
}

async function POST(request: Request) {
	try {
		// Initialize Resend with API key check
		const apiKey = process.env.RESEND_API_KEY;
		if (!apiKey) {
			console.error("RESEND_API_KEY is not configured");
			return Response.json(
				{ error: "Email service not configured" },
				{ status: 500 },
			);
		}

		const resend = new Resend(apiKey);
		const body: ContactFormData = await request.json();

		// Validate required fields
		if (
			!body.inquiryType ||
			!body.firstName ||
			!body.lastName ||
			!body.email ||
			!body.company ||
			!body.message
		) {
			return Response.json(
				{ error: "All fields are required" },
				{ status: 400 },
			);
		}

		// Validate email format
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(body.email)) {
			return Response.json({ error: "Invalid email format" }, { status: 400 });
		}

		// Reject free email providers for sales inquiries
		if (body.inquiryType === "sales") {
			const domain = body.email.split("@")[1]?.toLowerCase();
			if (domain && FREE_EMAIL_DOMAINS.has(domain)) {
				return Response.json(
					{ error: "Please use your work email address to contact sales" },
					{ status: 400 },
				);
			}
		}

		// Submit to HubSpot if it's a sales inquiry
		if (body.inquiryType === "sales") {
			try {
				const hutk = getHubSpotUTK(request.headers.get("cookie") || undefined);
				const hubspotSuccess = await submitToHubSpot(body, hutk);

				if (hubspotSuccess) {
					console.log("Successfully submitted sales inquiry to HubSpot");
				} else {
					console.warn(
						"Failed to submit sales inquiry to HubSpot, but continuing with email",
					);
				}
			} catch (error) {
				console.error("Error submitting to HubSpot:", error);
				// Continue with email even if HubSpot fails
			}
		}

		// // Send notification to Slack (sales or support channel)
		// try {
		// 	const slackSuccess = await notifySlack(body);
		// 	if (slackSuccess) {
		// 		console.log(
		// 			`Successfully sent ${body.inquiryType} inquiry notification to Slack`,
		// 		);
		// 	} else {
		// 		console.warn(
		// 			`Failed to send ${body.inquiryType} inquiry notification to Slack, but continuing with email`,
		// 		);
		// 	}
		// } catch (error) {
		// 	console.error("Error sending to Slack:", error);
		// 	// Continue with email even if Slack fails
		// }

		// Format email content
		const emailSubject = `[${body.inquiryType.toUpperCase()}] New contact form submission from ${body.firstName} ${body.lastName}`;
		const salesFields =
			body.inquiryType === "sales"
				? `Employees: ${body.teamSize || "N/A"}\nServers: ${body.serverCount || "N/A"}\n`
				: "";
		const emailBody = `
New contact form submission:

Type: ${body.inquiryType}
First Name: ${body.firstName}
Last Name: ${body.lastName}
Email: ${body.email}
Company: ${body.company}
${salesFields}
Message:
${body.message}

---
Sent from Dokploy website contact form
		`.trim();

		// Send email to Dokploy team
		const recipients =
			body.inquiryType === "sales"
				? ["sales@dokploy.com", "contact@dokploy.com"]
				: ["support@dokploy.com"];

		await resend.emails.send({
			from: "Dokploy Team <hello@notifications.dokploy.com>",
			to: recipients,
			subject: emailSubject,
			text: emailBody,
			replyTo: body.email,
		});

		// Send confirmation email to the user
		const confirmationSubject =
			"Thank you for contacting Dokploy - We received your message";
		const confirmationBody = `
Hello ${body.firstName} ${body.lastName},

Thank you for reaching out to us! We have successfully received your message and our team will get back to you as soon as possible.

Here's a summary of what you sent us:

Subject: ${body.inquiryType.charAt(0).toUpperCase() + body.inquiryType.slice(1)} inquiry
Company: ${body.company}
Message: ${body.message}

We typically respond within 24-48 hours during business days. If your inquiry is urgent, please don't hesitate to reach out to us directly.

Best regards,
The Dokploy Team

---
This is an automated confirmation email. Please do not reply to this email.
If you need immediate assistance, contact us at contact@dokploy.com
		`.trim();

		await resend.emails.send({
			from: "Dokploy Team <hello@notifications.dokploy.com>",
			to: [body.email],
			subject: confirmationSubject,
			text: confirmationBody,
		});

		return Response.json(
			{ message: "Contact form submitted successfully" },
			{ status: 200 },
		);
	} catch (error) {
		console.error("Error processing contact form:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}

export const Route = createFileRoute("/api/contact")({
	server: {
		handlers: { POST: ({ request }) => POST(request) },
	},
});

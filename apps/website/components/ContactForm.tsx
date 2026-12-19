"use client";

import { trackGAEvent } from "@/components/analitycs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

const FREE_EMAIL_DOMAINS: Set<string> = new Set(require("free-email-domains"));

interface ContactFormData {
	inquiryType: "" | "support" | "sales" | "other";
	deploymentType: "" | "cloud" | "self-hosted";
	teamSize: string;
	serverCount: string;
	firstName: string;
	lastName: string;
	email: string;
	company: string;
	message: string;
}

interface ContactFormProps {
	defaultInquiryType?: "" | "support" | "sales" | "other";
	onSuccess?: () => void;
	onCancel?: () => void;
	showCancelButton?: boolean;
	hideInquiryType?: boolean;
}

const INPUT_CLASS =
	"h-9 border border-input bg-background focus-visible:ring-1 focus-visible:ring-offset-0";

export function ContactForm({
	defaultInquiryType = "",
	onSuccess,
	onCancel,
	showCancelButton = false,
	hideInquiryType = false,
}: ContactFormProps) {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isSubmitted, setIsSubmitted] = useState(false);
	const [formData, setFormData] = useState<ContactFormData>({
		inquiryType: defaultInquiryType || "",
		deploymentType: "",
		teamSize: "",
		serverCount: "",
		firstName: "",
		lastName: "",
		email: "",
		company: "",
		message: "",
	});
	const [errors, setErrors] = useState<Record<string, string>>({});

	const validateForm = (): boolean => {
		const newErrors: Record<string, string> = {};

		if (!hideInquiryType && !formData.inquiryType) {
			newErrors.inquiryType = "Please select what we can help you with";
		}
		if (formData.inquiryType === "support" && !formData.deploymentType) {
			newErrors.deploymentType = "Please select your deployment type";
		}
		if (!formData.firstName.trim()) {
			newErrors.firstName = "First name is required";
		}
		if (!formData.lastName.trim()) {
			newErrors.lastName = "Last name is required";
		}
		if (!formData.email.trim()) {
			newErrors.email = "Email is required";
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
			newErrors.email = "Please enter a valid email address";
		} else if (
			formData.inquiryType === "sales" &&
			FREE_EMAIL_DOMAINS.has(formData.email.split("@")[1]?.toLowerCase())
		) {
			newErrors.email = "Please use your work email address to contact sales";
		}
		if (formData.inquiryType === "sales" && !formData.teamSize) {
			newErrors.teamSize = "Please select your team size";
		}
		if (!formData.company.trim()) {
			newErrors.company = "Company name is required";
		}
		if (!formData.message.trim()) {
			newErrors.message = "Message is required";
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!validateForm()) {
			return;
		}

		// Prevent submission for self-hosted support requests
		if (
			formData.inquiryType === "support" &&
			formData.deploymentType === "self-hosted"
		) {
			return;
		}

		setIsSubmitting(true);

		try {
			const response = await fetch("/api/contact", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(formData),
			});

			if (response.ok) {
				trackGAEvent({
					action: "Contact Form Submitted",
					category: "Contact",
					label: formData.inquiryType,
				});

				setFormData({
					inquiryType: defaultInquiryType || "",
					deploymentType: "",
					teamSize: "",
					serverCount: "",
					firstName: "",
					lastName: "",
					email: "",
					company: "",
					message: "",
				});
				setErrors({});
				setIsSubmitted(true);
				if (onSuccess) {
					onSuccess();
				}
			} else {
				throw new Error("Failed to submit form");
			}
		} catch (error) {
			console.error("Error submitting form:", error);
			alert("There was an error sending your message. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};

	const handleInputChange = (field: keyof ContactFormData, value: any) => {
		setFormData((prev) => {
			const updated = { ...prev, [field]: value };
			// Reset deploymentType when inquiryType changes and is not support
			if (field === "inquiryType" && value !== "support") {
				updated.deploymentType = "";
			}
			return updated;
		});
		if (errors[field]) {
			setErrors((prev) => {
				const newErrors = { ...prev };
				delete newErrors[field];
				return newErrors;
			});
		}
	};

	if (isSubmitted) {
		return (
			<div className="text-center">
				<h2 className="text-2xl font-semibold tracking-[-0.035em] text-foreground sm:text-3xl">
					Thank you for contacting us!
				</h2>
				<p className="mt-4 text-balance text-base text-muted-foreground">
					We've received your message and will get back to you as soon as
					possible.
				</p>
				{onCancel && (
					<div className="mt-6">
						<Button onClick={onCancel} variant="outline">
							Close
						</Button>
					</div>
				)}
			</div>
		);
	}

	return (
		<form onSubmit={handleSubmit} className="space-y-5">
			{!hideInquiryType && (
				<div className="space-y-1.5">
					<label
						htmlFor="inquiryType"
						className="block text-[13px] font-medium text-foreground"
					>
						What can we help you with today?{" "}
						<span className="text-destructive">*</span>
					</label>
					<Select
						value={formData.inquiryType}
						onValueChange={(value) =>
							handleInputChange("inquiryType", value as "support" | "sales")
						}
					>
						<SelectTrigger className="h-9 focus:ring-1 focus:ring-offset-0">
							<SelectValue placeholder="Select an option" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="support">Support</SelectItem>
							<SelectItem value="sales">Sales</SelectItem>
						</SelectContent>
					</Select>
					{errors.inquiryType && (
						<p className="text-xs text-destructive">{errors.inquiryType}</p>
					)}
				</div>
			)}

			{formData.inquiryType === "support" && (
				<div className="space-y-1.5">
					<label
						htmlFor="deploymentType"
						className="block text-[13px] font-medium text-foreground"
					>
						What version of Dokploy are you using?{" "}
						<span className="text-destructive">*</span>
					</label>
					<Select
						value={formData.deploymentType}
						onValueChange={(value) =>
							handleInputChange(
								"deploymentType",
								value as "cloud" | "self-hosted",
							)
						}
					>
						<SelectTrigger className="h-9 focus:ring-1 focus:ring-offset-0">
							<SelectValue placeholder="Select deployment type" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="cloud">Cloud Version</SelectItem>
							<SelectItem value="self-hosted">Self Hosted</SelectItem>
						</SelectContent>
					</Select>
					{errors.deploymentType && (
						<p className="text-xs text-destructive">{errors.deploymentType}</p>
					)}

					{formData.deploymentType === "self-hosted" && (
						<div className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/5 p-4">
							<h3 className="mb-2 text-sm font-medium text-amber-500">
								Self-Hosted Support
							</h3>
							<p className="mb-3 text-sm text-muted-foreground">
								We don't provide direct support for self-hosted deployments
								through this form. Enterprise customers can use their dedicated
								support channel, and our community is here to help everyone
								else!
							</p>
							<div className="space-y-2 text-sm">
								<p className="text-muted-foreground">
									Please use one of these channels to get assistance:
								</p>
								<ul className="ml-4 list-disc space-y-1 text-muted-foreground">
									<li>
										Join our{" "}
										<a
											href="https://discord.gg/2tBnJ3jDJc"
											target="_blank"
											rel="noopener noreferrer"
											className="text-foreground underline underline-offset-4 hover:text-foreground/80"
										>
											Discord community
										</a>{" "}
										for real-time help
									</li>
									<li>
										Open a discussion on{" "}
										<a
											href="https://github.com/Dokploy/dokploy/discussions"
											target="_blank"
											rel="noopener noreferrer"
											className="text-foreground underline underline-offset-4 hover:text-foreground/80"
										>
											GitHub Discussions
										</a>
									</li>
								</ul>
							</div>
						</div>
					)}
				</div>
			)}

			{formData.inquiryType === "sales" && (
				<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
					<div className="space-y-1.5">
						<label
							htmlFor="teamSize"
							className="block text-[13px] font-medium text-foreground"
						>
							Number of Employees <span className="text-destructive">*</span>
						</label>
						<Select
							value={formData.teamSize}
							onValueChange={(value) => handleInputChange("teamSize", value)}
						>
							<SelectTrigger className="h-9 focus:ring-1 focus:ring-offset-0">
								<SelectValue placeholder="Select range" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="1-10">1–10</SelectItem>
								<SelectItem value="11-50">11–50</SelectItem>
								<SelectItem value="51-200">51–200</SelectItem>
								<SelectItem value="201-500">201–500</SelectItem>
								<SelectItem value="501-1000">501–1,000</SelectItem>
								<SelectItem value="1000+">1,000+</SelectItem>
							</SelectContent>
						</Select>
						{errors.teamSize && (
							<p className="text-xs text-destructive">{errors.teamSize}</p>
						)}
					</div>

					<div className="space-y-1.5">
						<label
							htmlFor="serverCount"
							className="block text-[13px] font-medium text-foreground"
						>
							Number of Servers
						</label>
						<Select
							value={formData.serverCount}
							onValueChange={(value) => handleInputChange("serverCount", value)}
						>
							<SelectTrigger className="h-9 focus:ring-1 focus:ring-offset-0">
								<SelectValue placeholder="Select range" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="1-5">1–5</SelectItem>
								<SelectItem value="6-20">6–20</SelectItem>
								<SelectItem value="21-50">21–50</SelectItem>
								<SelectItem value="51-100">51–100</SelectItem>
								<SelectItem value="100+">100+</SelectItem>
							</SelectContent>
						</Select>
						{errors.serverCount && (
							<p className="text-xs text-destructive">{errors.serverCount}</p>
						)}
					</div>
				</div>
			)}

			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
				<div className="space-y-1.5">
					<label
						htmlFor="firstName"
						className="block text-[13px] font-medium text-foreground"
					>
						First Name <span className="text-destructive">*</span>
					</label>
					<Input
						className={INPUT_CLASS}
						id="firstName"
						type="text"
						value={formData.firstName}
						onChange={(e) => handleInputChange("firstName", e.target.value)}
						placeholder="Your first name"
					/>
					{errors.firstName && (
						<p className="text-xs text-destructive">{errors.firstName}</p>
					)}
				</div>

				<div className="space-y-1.5">
					<label
						htmlFor="lastName"
						className="block text-[13px] font-medium text-foreground"
					>
						Last Name <span className="text-destructive">*</span>
					</label>
					<Input
						className={INPUT_CLASS}
						id="lastName"
						type="text"
						value={formData.lastName}
						onChange={(e) => handleInputChange("lastName", e.target.value)}
						placeholder="Your last name"
					/>
					{errors.lastName && (
						<p className="text-xs text-destructive">{errors.lastName}</p>
					)}
				</div>
			</div>

			<div className="space-y-1.5">
				<label
					htmlFor="email"
					className="block text-[13px] font-medium text-foreground"
				>
					Email <span className="text-destructive">*</span>
				</label>
				<Input
					className={INPUT_CLASS}
					id="email"
					type="email"
					value={formData.email}
					onChange={(e) => handleInputChange("email", e.target.value)}
					placeholder="your.email@company.com"
				/>
				{errors.email && (
					<p className="text-xs text-destructive">{errors.email}</p>
				)}
			</div>

			<div className="space-y-1.5">
				<label
					htmlFor="company"
					className="block text-[13px] font-medium text-foreground"
				>
					Company Name <span className="text-destructive">*</span>
				</label>
				<Input
					className={INPUT_CLASS}
					id="company"
					type="text"
					value={formData.company}
					onChange={(e) => handleInputChange("company", e.target.value)}
					placeholder="Your company name"
				/>
				{errors.company && (
					<p className="text-xs text-destructive">{errors.company}</p>
				)}
			</div>

			<div className="space-y-1.5">
				<label
					htmlFor="message"
					className="block text-[13px] font-medium text-foreground"
				>
					How can we help? <span className="text-destructive">*</span>
				</label>
				<textarea
					id="message"
					value={formData.message}
					onChange={(e) => handleInputChange("message", e.target.value)}
					placeholder="Tell us more about your inquiry..."
					rows={6}
					className="flex w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
				/>
				{errors.message && (
					<p className="text-xs text-destructive">{errors.message}</p>
				)}
			</div>

			<div className="flex justify-end gap-2">
				{showCancelButton && onCancel && (
					<Button
						type="button"
						variant="outline"
						onClick={onCancel}
						disabled={isSubmitting}
					>
						Cancel
					</Button>
				)}
				<Button
					type="submit"
					disabled={
						isSubmitting ||
						(formData.inquiryType === "support" &&
							formData.deploymentType === "self-hosted")
					}
					className="min-w-[120px]"
				>
					{isSubmitting ? "Sending..." : "Send Message"}
				</Button>
			</div>
		</form>
	);
}

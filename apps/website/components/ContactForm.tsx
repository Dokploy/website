"use client";

import { trackGAEvent } from "@/components/analitycs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import clsx from "clsx";
import freeEmailDomains from "free-email-domains";
import { useState } from "react";

const FREE_EMAIL_DOMAINS: Set<string> = new Set(freeEmailDomains);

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
	"h-10 rounded-lg border-input bg-field max-sm:text-base transition-colors placeholder:text-muted-foreground/70 hover:border-ring focus-visible:border-ring focus-visible:ring-0 focus-visible:ring-offset-0";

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

	const err = (field: string) =>
		errors[field] && <p className="text-xs text-red-400">{errors[field]}</p>;

	return (
		<form onSubmit={handleSubmit} className="space-y-6" noValidate>
			{!hideInquiryType && (
				<Field label="What can we help you with today?" required>
					<ChoiceGroup
						name="inquiryType"
						value={formData.inquiryType}
						onChange={(v) => handleInputChange("inquiryType", v)}
						columns={2}
						options={[
							{
								value: "sales",
								label: "Sales",
								hint: "Enterprise, licensing and pricing",
							},
							{
								value: "support",
								label: "Support",
								hint: "Help with your Dokploy setup",
							},
						]}
					/>
					{err("inquiryType")}
				</Field>
			)}

			{formData.inquiryType === "support" && (
				<Field label="What version of Dokploy are you using?" required>
					<ChoiceGroup
						name="deploymentType"
						value={formData.deploymentType}
						onChange={(v) => handleInputChange("deploymentType", v)}
						columns={2}
						options={[
							{ value: "cloud", label: "Cloud Version" },
							{ value: "self-hosted", label: "Self Hosted" },
						]}
					/>
					{err("deploymentType")}

					{formData.deploymentType === "self-hosted" && (
						<div className="mt-3 rounded-lg border border-amber-500/25 bg-amber-500/[0.04] p-4">
							<h3 className="text-sm font-medium text-amber-400">
								Self-Hosted Support
							</h3>
							<p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
								We don't provide direct support for self-hosted deployments
								through this form. Enterprise customers can use their dedicated
								support channel, and our community is here to help everyone
								else!
							</p>
							<div className="mt-3 flex flex-wrap gap-2">
								<a
									href="https://discord.gg/2tBnJ3jDJc"
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-input px-3 text-[13px] text-foreground/85 transition-colors hover:border-ring hover:bg-accent"
								>
									Discord community →
								</a>
								<a
									href="https://github.com/Dokploy/dokploy/discussions"
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-input px-3 text-[13px] text-foreground/85 transition-colors hover:border-ring hover:bg-accent"
								>
									GitHub Discussions →
								</a>
							</div>
						</div>
					)}
				</Field>
			)}

			{formData.inquiryType === "sales" && (
				<>
					<Field label="Number of Employees" required>
						<ChoiceGroup
							name="teamSize"
							value={formData.teamSize}
							onChange={(v) => handleInputChange("teamSize", v)}
							compact
							options={[
								{ value: "1-10", label: "1 - 10" },
								{ value: "11-50", label: "11 - 50" },
								{ value: "51-200", label: "51 - 200" },
								{ value: "201-500", label: "201 - 500" },
								{ value: "501-1000", label: "501 - 1,000" },
								{ value: "1000+", label: "1,000+" },
							]}
						/>
						{err("teamSize")}
					</Field>
					<Field label="Number of Servers">
						<ChoiceGroup
							name="serverCount"
							value={formData.serverCount}
							onChange={(v) => handleInputChange("serverCount", v)}
							compact
							options={[
								{ value: "1-5", label: "1 - 5" },
								{ value: "6-20", label: "6 - 20" },
								{ value: "21-50", label: "21 - 50" },
								{ value: "51-100", label: "51 - 100" },
								{ value: "100+", label: "100+" },
							]}
						/>
						{err("serverCount")}
					</Field>
				</>
			)}

			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
				<Field label="First Name" htmlFor="firstName" required>
					<Input
						className={INPUT_CLASS}
						id="firstName"
						type="text"
						autoComplete="given-name"
						value={formData.firstName}
						onChange={(e) => handleInputChange("firstName", e.target.value)}
						placeholder="Your first name"
					/>
					{err("firstName")}
				</Field>
				<Field label="Last Name" htmlFor="lastName" required>
					<Input
						className={INPUT_CLASS}
						id="lastName"
						type="text"
						autoComplete="family-name"
						value={formData.lastName}
						onChange={(e) => handleInputChange("lastName", e.target.value)}
						placeholder="Your last name"
					/>
					{err("lastName")}
				</Field>
			</div>

			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
				<Field label="Email" htmlFor="email" required>
					<Input
						className={INPUT_CLASS}
						id="email"
						type="email"
						autoComplete="email"
						value={formData.email}
						onChange={(e) => handleInputChange("email", e.target.value)}
						placeholder="you@company.com"
					/>
					{err("email")}
				</Field>
				<Field label="Company Name" htmlFor="company" required>
					<Input
						className={INPUT_CLASS}
						id="company"
						type="text"
						autoComplete="organization"
						value={formData.company}
						onChange={(e) => handleInputChange("company", e.target.value)}
						placeholder="Your company name"
					/>
					{err("company")}
				</Field>
			</div>

			<Field label="How can we help?" htmlFor="message" required>
				<textarea
					id="message"
					value={formData.message}
					onChange={(e) => handleInputChange("message", e.target.value)}
					placeholder="Tell us more about your inquiry..."
					rows={5}
					className="flex w-full resize-none rounded-lg border border-input bg-field px-3 py-2.5 text-sm max-sm:text-base transition-colors placeholder:text-muted-foreground/70 hover:border-ring focus-visible:border-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
				/>
				{err("message")}
			</Field>

			<div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
				<p className="text-xs text-muted-foreground max-sm:text-center">
					Fields marked * are required.
				</p>
				<div className="flex gap-2">
					{showCancelButton && onCancel && (
						<Button
							type="button"
							variant="outline"
							onClick={onCancel}
							disabled={isSubmitting}
							className="h-10 rounded-lg"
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
						className="h-10 min-w-[140px] rounded-lg max-sm:flex-1"
					>
						{isSubmitting ? "Sending..." : "Send Message →"}
					</Button>
				</div>
			</div>
		</form>
	);
}

function Field({
	label,
	htmlFor,
	required,
	children,
}: {
	label: string;
	htmlFor?: string;
	required?: boolean;
	children: React.ReactNode;
}) {
	const labelClass = "block text-[13px] font-medium text-foreground/85";
	return (
		<div className="space-y-2">
			{htmlFor ? (
				<label htmlFor={htmlFor} className={labelClass}>
					{label}
					{required && <span className="ml-0.5 text-muted-foreground">*</span>}
				</label>
			) : (
				<div className={labelClass}>
					{label}
					{required && <span className="ml-0.5 text-muted-foreground">*</span>}
				</div>
			)}
			{children}
		</div>
	);
}

function ChoiceGroup({
	name,
	value,
	onChange,
	options,
	columns,
	compact,
}: {
	name: string;
	value: string;
	onChange: (value: string) => void;
	options: { value: string; label: string; hint?: string }[];
	columns?: number;
	compact?: boolean;
}) {
	return (
		<div
			role="radiogroup"
			aria-label={name}
			className={clsx(
				compact ? "grid gap-1.5 sm:gap-2" : "grid gap-2",
				compact &&
					(options.length === 5
						? "grid-cols-[repeat(5,auto)] sm:grid-cols-5"
						: "grid-cols-3"),
				columns === 2 && "sm:grid-cols-2 lg:max-xl:grid-cols-1",
			)}
		>
			{options.map((o) => {
				const on = value === o.value;
				return (
					<button
						key={o.value}
						type="button"
						role="radio"
						aria-checked={on}
						onClick={() => onChange(o.value)}
						className={clsx(
							"rounded-lg border transition-colors",
							compact
								? "h-9 whitespace-nowrap text-center text-[13px] max-[360px]:text-[11px]"
								: "flex items-start gap-3 px-4 py-3.5 text-left max-[350px]:gap-2.5 max-[350px]:px-3",
							on
								? "border-ring bg-accent text-foreground"
								: "border-input bg-field text-muted-foreground hover:border-ring hover:text-foreground/85",
						)}
					>
						{!compact && (
							<span
								aria-hidden
								className={clsx(
									"mt-[3px] grid size-3.5 flex-none place-items-center rounded-full border",
									on ? "border-foreground" : "border-ring",
								)}
							>
								{on && <span className="size-1.5 rounded-full bg-foreground" />}
							</span>
						)}
						<span className="flex flex-col gap-0.5">
							<span className={clsx(!compact && "text-sm font-medium")}>
								{o.label}
							</span>
							{o.hint && (
								<span className="text-[13px] text-muted-foreground max-[350px]:text-xs">
									{o.hint}
								</span>
							)}
						</span>
					</button>
				);
			})}
		</div>
	);
}

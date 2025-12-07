import { z } from 'zod';
import { fail } from '@sveltejs/kit';
import { supabase } from '$lib/server/supabase';
import {
	checkRateLimit,
	getClientIP,
	contactRatelimit,
	signupRatelimit
} from '$lib/server/ratelimit';
import type { Actions } from './$types';

// Validation Schemas
const contactSchema = z.object({
	name: z.string().min(1, { message: 'Name is required.' }).max(100),
	email: z.string().email({ message: 'Please enter a valid email address.' }),
	subject: z.string().max(200).optional(),
	message: z
		.string()
		.min(10, { message: 'Message must be at least 10 characters.' })
		.max(2000, { message: 'Message must be less than 2000 characters.' })
});

const signupSchema = z.object({
	email: z.string().email({ message: 'Please enter a valid email address.' })
});

export const actions = {
	// Action 1: Contact Form
	contact: async ({ request }) => {
		// 1. Rate Limit Check
		const clientIp = getClientIP(request);
		const limitResult = await checkRateLimit(clientIp, contactRatelimit);

		if (!limitResult.success) {
			return fail(429, {
				message: 'Too many requests. Please try again later.',
				data: { name: '', email: '', subject: '', message: '' }
			});
		}

		const formData = await request.formData();
		const name = formData.get('name') as string;
		const email = formData.get('email') as string;
		const subject = (formData.get('subject') as string) || '';
		const message = formData.get('message') as string;

		// 2. Validate
		const result = contactSchema.safeParse({ name, email, subject, message });
		if (!result.success) {
			return fail(400, {
				data: { name, email, subject, message },
				errors: result.error.flatten().fieldErrors
			});
		}

		// 3. Save to Supabase
		try {
			const { error } = await supabase.from('contact_submissions').insert([
				{
					name,
					email,
					project_description: message,
					metadata: { subject, source: 'v2_portfolio' },
					status: 'new'
				}
			]);

			if (error) throw error;
		} catch (err) {
			console.error('Supabase Error:', err);
			return fail(500, {
				message: 'Database connection failed. Please try again later.',
				data: { name, email, subject, message }
			});
		}

		return { success: true };
	},

	// Action 2: Newsletter Signup (Lead Magnet)
	signup: async ({ request }) => {
		// 1. Rate Limit Check
		const clientIp = getClientIP(request);
		const limitResult = await checkRateLimit(clientIp, signupRatelimit);

		if (!limitResult.success) {
			return fail(429, {
				message: 'Too many signups. Try again later.',
				email: ''
			});
		}

		const formData = await request.formData();
		const email = formData.get('email') as string;

		// 2. Validate
		const result = signupSchema.safeParse({ email });
		if (!result.success) {
			return fail(400, {
				email,
				errors: result.error.flatten().fieldErrors
			});
		}

		// 3. Save to Supabase
		try {
			const { error } = await supabase.from('email_subscribers').insert([
				{
					email,
					source: 'v2_lead_magnet',
					metadata: {}
				}
			]);

			// Ignore duplicate email errors (unique constraint violation)
			if (error && error.code !== '23505') throw error;
		} catch (err) {
			console.error('Supabase Error:', err);
			return fail(500, {
				message: 'System error. Please try again.',
				email
			});
		}

		return { success: true };
	}
} satisfies Actions;

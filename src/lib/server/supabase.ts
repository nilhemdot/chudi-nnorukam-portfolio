import { createClient } from '@supabase/supabase-js';
import { PUBLIC_SUPABASE_URL } from '$env/static/public';
import { SUPABASE_SERVICE_ROLE_KEY } from '$env/static/private';

// Supabase client with service role for server-side operations
// Use this for all database operations from API routes
export const supabase = createClient(PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
	auth: {
		autoRefreshToken: false,
		persistSession: false
	}
});

// Types for database tables
export interface EmailSubscriber {
	id: string;
	email: string;
	name: string | null;
	source: string;
	opted_in_at: string;
	email_verified: boolean;
	verification_token: string | null;
	unsubscribed_at: string | null;
	metadata: Record<string, unknown>;
	created_at: string;
	updated_at: string;
}

export interface ContactSubmission {
	id: string;
	name: string;
	email: string;
	company: string | null;
	project_description: string;
	budget: string | null;
	timeline: string | null;
	status: 'new' | 'read' | 'replied' | 'archived';
	metadata: Record<string, unknown>;
	created_at: string;
	updated_at: string;
}

export interface AnalyticsEvent {
	id: string;
	event_name: string;
	event_data: Record<string, unknown>;
	session_id: string | null;
	user_id: string | null;
	created_at: string;
}

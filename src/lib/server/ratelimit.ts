import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN } from '$env/static/private';

// Initialize Redis client
const redis = new Redis({
	url: UPSTASH_REDIS_REST_URL,
	token: UPSTASH_REDIS_REST_TOKEN
});

// Rate limiters per ARCHITECTURE.md requirements:
// - Email signup: 3 per hour per IP
// - Contact form: 5 per day per IP

export const signupRatelimit = new Ratelimit({
	redis,
	limiter: Ratelimit.slidingWindow(3, '1 h'),
	analytics: true,
	prefix: 'ratelimit:signup'
});

export const contactRatelimit = new Ratelimit({
	redis,
	limiter: Ratelimit.slidingWindow(5, '24 h'),
	analytics: true,
	prefix: 'ratelimit:contact'
});

// Helper function to get client IP from request
export function getClientIP(request: Request): string {
	// Try to get real IP from headers (Vercel, Cloudflare, etc.)
	const forwarded = request.headers.get('x-forwarded-for');
	const realIP = request.headers.get('x-real-ip');

	if (forwarded) {
		return forwarded.split(',')[0].trim();
	}

	if (realIP) {
		return realIP;
	}

	// Fallback (not ideal for production)
	return 'unknown';
}

// Rate limit check with consistent error response
export async function checkRateLimit(
	identifier: string,
	limiter: typeof signupRatelimit | typeof contactRatelimit
): Promise<{ success: boolean; limit: number; remaining: number; reset: number }> {
	const { success, limit, remaining, reset } = await limiter.limit(identifier);

	return {
		success,
		limit,
		remaining,
		reset
	};
}

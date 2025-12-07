import { error } from '@sveltejs/kit';

/** @type {import('./$types').PageLoad} */
export async function load({ params }) {
    try {
        // Dynamically import the markdown file from src/lib/posts
        const post = await import(`../../../lib/posts/${params.slug}.md`);

        return {
            content: post.default,
            meta: post.metadata
        };
    } catch (e) {
        throw error(404, `Could not find post: ${params.slug}`);
    }
}

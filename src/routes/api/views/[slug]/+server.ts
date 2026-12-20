import { json } from '@sveltejs/kit';
import { getView, incrementView } from '#lib/server/db.ts';
import { isValidSlug } from '#lib/utils/slug.ts';
import { publishedSlugs } from 'virtual:published-posts';

const MAX_CLIENT_ID_LENGTH = 256;

export async function GET({ params }) {
	const slug = params.slug;
	if (!slug || !isValidSlug(slug)) return json({ error: 'invalid slug' }, { status: 400 });
	if (!publishedSlugs.includes(slug)) return json({ error: 'post not found' }, { status: 404 });
	const count = await getView(slug);
	return json({ count });
}

export async function POST({ params, request }) {
	const slug = params.slug;
	if (!slug || !isValidSlug(slug)) return json({ error: 'invalid slug' }, { status: 400 });
	if (!publishedSlugs.includes(slug)) return json({ error: 'post not found' }, { status: 404 });

	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return json({ error: 'invalid JSON body' }, { status: 400 });
	}

	const clientId = typeof body === 'object' && body !== null && 'clientId' in body ? body.clientId : undefined;
	if (typeof clientId !== 'string' || clientId.length === 0 || clientId.length > MAX_CLIENT_ID_LENGTH) {
		return json(
			{ error: `clientId must be a string between 1 and ${MAX_CLIENT_ID_LENGTH} characters` },
			{ status: 400 }
		);
	}

	const count = await incrementView(slug, clientId);
	return json({ count });
}

import { json } from '@sveltejs/kit';
import { getViews } from '#lib/server/db.ts';
import { isValidSlug } from '#lib/utils/slug.ts';

const MAX_SLUGS_QUERY_LENGTH = 4096;
const MAX_SLUGS = 999;

export async function GET({ url }) {
	const slugsParam = url.searchParams.get('slugs');
	if (!slugsParam) return json({ error: 'slugs query param required' }, { status: 400 });
	if (slugsParam.length > MAX_SLUGS_QUERY_LENGTH) {
		return json({ error: 'slugs query param too long' }, { status: 400 });
	}

	const slugs = [
		...new Set(
			slugsParam
				.split(',')
				.slice(0, MAX_SLUGS)
				.map((s) => s.trim())
				.filter((s) => s.length > 0 && isValidSlug(s))
		)
	];
	const counts = await getViews(slugs);
	return json({ counts });
}

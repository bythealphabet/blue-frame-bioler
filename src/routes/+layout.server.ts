import type { LayoutServerLoad } from './$types';
import { getPublishedNavigation } from '$lib/server/repositories/navigation';

export const load: LayoutServerLoad = async ({ locals }) => {
	const publicNav = await getPublishedNavigation();
	return {
		user: locals.user ?? null,
		session: locals.session ?? null,
		publicNav
	};
};

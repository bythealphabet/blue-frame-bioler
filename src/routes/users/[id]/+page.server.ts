import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getUser } from '$lib/server/repositories/user';

export const load: PageServerLoad = async ({ params }) => {
	const user = await getUser(params.id);
	if (!user) error(404, 'User not found');
	return { profile: user };
};

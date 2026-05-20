import type { PageServerLoad } from './$types';
import { listUsers } from '$lib/server/repositories/user';

export const load: PageServerLoad = async () => {
	const users = await listUsers();
	return { users };
};

import type { PageServerLoad } from '../../../../.svelte-kit/types/src/routes';
import { listUsers } from 'src/lib/server/repositories/user';

export const load: PageServerLoad = async () => {
	const users = await listUsers();
	return { users };
};

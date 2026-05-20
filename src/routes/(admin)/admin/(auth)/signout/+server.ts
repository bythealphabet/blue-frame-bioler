import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from '../../../../../../.svelte-kit/types/src/routes';
import { auth } from 'src/lib/server/auth';

export const POST: RequestHandler = async (event) => {
	console.log('event:', event);
	await auth.api.signOut({ headers: event.request.headers });
	return redirect(302, '/');
};

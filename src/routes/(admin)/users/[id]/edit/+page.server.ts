import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from '../../../../../../.svelte-kit/types/src/routes';
import { auth } from 'src/lib/server/auth';
import { APIError } from 'better-auth/api';
import { getUser, deleteUserById } from 'src/lib/server/repositories/user';

export const load: PageServerLoad = async ({ params, locals }) => {
	if (!locals.user) redirect(302, '/signin');
	if (locals.user.id !== params.id) redirect(302, `/users/${params.id}`);

	const user = await getUser(params.id);
	if (!user) error(404, 'User not found');
	return { profile: user };
};

export const actions: Actions = {
	update: async (event) => {
		if (!event.locals.user) redirect(302, '/signin');
		if (event.locals.user.id !== event.params.id) return fail(403, { message: 'Forbidden' });

		const formData = await event.request.formData();
		const name = formData.get('name')?.toString() ?? '';
		const image = formData.get('image')?.toString() ?? '';

		try {
			await auth.api.updateUser({
				body: { name, image: image || undefined },
				headers: event.request.headers
			});
		} catch (err) {
			if (err instanceof APIError) {
				return fail(400, { message: err.message || 'Update failed' });
			}
			return fail(500, { message: 'Unexpected error' });
		}

		redirect(302, `/users/${event.params.id}`);
	},

	delete: async (event) => {
		if (!event.locals.user) redirect(302, '/signin');
		if (event.locals.user.id !== event.params.id) return fail(403, { message: 'Forbidden' });

		try {
			await auth.api.signOut({ headers: event.request.headers });
			await deleteUserById(event.params.id);
		} catch (err) {
			if (err instanceof APIError) {
				return fail(400, { message: err.message || 'Delete failed' });
			}
			return fail(500, { message: 'Unexpected error' });
		}

		redirect(302, '/');
	}
};

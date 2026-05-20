import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from '../../../../.svelte-kit/types/src/routes';
import { auth } from 'src/lib/server/auth';
import { APIError } from 'better-auth/api';
import { getUserByEmail } from 'src/lib/server/repositories/user';

export const load: PageServerLoad = ({ locals }) => {
	if (locals.user) redirect(302, '/');
	return {};
};

export const actions: Actions = {
	default: async (event) => {
		const formData = await event.request.formData();
		const email = formData.get('email')?.toString() ?? '';
		const password = formData.get('password')?.toString() ?? '';
		const name = formData.get('name')?.toString() ?? '';

		try {
			await auth.api.signUpEmail({
				body: { email, password, name, callbackURL: '/' }
			});
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, { message: error.message || 'Registration failed' });
			}
			return fail(500, { message: 'Unexpected error' });
		}

		const user = await getUserByEmail(email);
		redirect(302, user ? `/users/${user.id}` : '/users');
	}
};

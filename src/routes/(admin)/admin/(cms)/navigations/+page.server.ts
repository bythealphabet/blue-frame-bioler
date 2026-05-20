import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import {
	listNavigations,
	createNavigation,
	updateNavigation,
	publishNavigation,
	unpublishNavigation,
	deleteNavigation
} from '$lib/server/repositories/navigation';

export const load: PageServerLoad = async () => {
	const navigations = await listNavigations();
	return { navigations };
};

export const actions: Actions = {
	create: async ({ request }) => {
		const formData = await request.formData();
		const name = formData.get('name')?.toString().trim() ?? '';
		if (!name) return fail(400, { error: 'Name is required' });
		const nav = await createNavigation({ name });
		redirect(302, `/admin/navigations?selected=${nav.id}`);
	},

	update: async ({ request }) => {
		const formData = await request.formData();
		const id = formData.get('id')?.toString() ?? '';
		const name = formData.get('name')?.toString().trim() ?? '';
		const itemsJson = formData.get('items')?.toString() ?? '[]';

		if (!id || !name) return fail(400, { error: 'Id and name are required' });

		let items: { label: string; href: string }[] = [];
		try {
			items = JSON.parse(itemsJson);
		} catch {
			return fail(400, { error: 'Invalid items format' });
		}

		await updateNavigation(id, { name, items });
		return { success: true };
	},

	publish: async ({ request }) => {
		const formData = await request.formData();
		const id = formData.get('id')?.toString() ?? '';
		if (!id) return fail(400, { error: 'Id is required' });
		await publishNavigation(id);
		return { success: true };
	},

	unpublish: async ({ request }) => {
		const formData = await request.formData();
		const id = formData.get('id')?.toString() ?? '';
		if (!id) return fail(400, { error: 'Id is required' });
		await unpublishNavigation(id);
		return { success: true };
	},

	delete: async ({ request }) => {
		const formData = await request.formData();
		const id = formData.get('id')?.toString() ?? '';
		if (!id) return fail(400, { error: 'Id is required' });
		const deleted = await deleteNavigation(id);
		if (!deleted) return fail(400, { error: 'Cannot delete a published navigation' });
		return { success: true };
	}
};

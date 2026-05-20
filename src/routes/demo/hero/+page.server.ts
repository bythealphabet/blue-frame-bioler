import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import {
	createHero,
	deleteHero,
	listHeroes,
	updateHero
} from '$lib/server/repositories/hero';
import type { HeroInput } from '$lib/server/models/Hero';

function parseHero(form: FormData): { values: HeroInput; errors: Record<string, string> } {
	const values: HeroInput = {
		pretext: String(form.get('pretext') ?? '').trim(),
		title: String(form.get('title') ?? '').trim(),
		subtitle: String(form.get('subtitle') ?? '').trim(),
		ctaLabel: String(form.get('ctaLabel') ?? '').trim() || 'Get Started',
		ctaHref: String(form.get('ctaHref') ?? '').trim() || '#',
		backgroundImage: String(form.get('backgroundImage') ?? '').trim()
	};
	const errors: Record<string, string> = {};
	if (!values.title) errors.title = 'Title is required';
	return { values, errors };
}

export const load: PageServerLoad = async () => {
	const heroes = await listHeroes();
	return { heroes };
};

export const actions: Actions = {
	create: async ({ request }) => {
		const form = await request.formData();
		const { values, errors } = parseHero(form);
		if (Object.keys(errors).length) return fail(400, { values, errors, action: 'create' });
		await createHero(values);
		return { success: true, action: 'create' };
	},

	update: async ({ request }) => {
		const form = await request.formData();
		const id = String(form.get('id') ?? '');
		if (!id) {
			const errors: Record<string, string> = { id: 'Missing id' };
			return fail(400, { errors, action: 'update' });
		}
		const { values, errors } = parseHero(form);
		if (Object.keys(errors).length) return fail(400, { values, errors, id, action: 'update' });
		const updated = await updateHero(id, values);
		if (!updated) {
			const notFound: Record<string, string> = { id: 'Hero not found' };
			return fail(404, { errors: notFound, action: 'update' });
		}
		return { success: true, action: 'update' };
	},

	delete: async ({ request }) => {
		const form = await request.formData();
		const id = String(form.get('id') ?? '');
		if (!id) {
			const errors: Record<string, string> = { id: 'Missing id' };
			return fail(400, { errors, action: 'delete' });
		}
		const ok = await deleteHero(id);
		if (!ok) {
			const errors: Record<string, string> = { id: 'Hero not found' };
			return fail(404, { errors, action: 'delete' });
		}
		return { success: true, action: 'delete' };
	}
};

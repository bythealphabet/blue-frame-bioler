import { mongoose } from '$lib/server/db';
import type { InferSchemaType, Model } from 'mongoose';

const navItemSchema = new mongoose.Schema(
	{
		label: { type: String, required: true },
		href: { type: String, required: true }
	},
	{ _id: false }
);

const navigationSchema = new mongoose.Schema(
	{
		name: { type: String, required: true },
		items: { type: [navItemSchema], default: [] },
		isPublished: { type: Boolean, default: false },
		publishedAt: { type: Date, default: null }
	},
	{ timestamps: true }
);

export type NavigationDoc = InferSchemaType<typeof navigationSchema>;

export const Navigation: Model<NavigationDoc> =
	(mongoose.models.Navigation as Model<NavigationDoc>) ??
	mongoose.model<NavigationDoc>('Navigation', navigationSchema);

export type NavItem = { label: string; href: string };

export type SerializedNavigation = {
	id: string;
	name: string;
	items: NavItem[];
	isPublished: boolean;
	publishedAt: string | null;
	createdAt: string;
	updatedAt: string;
};

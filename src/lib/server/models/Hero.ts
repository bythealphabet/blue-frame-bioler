import { mongoose } from '$lib/server/db';
import type { InferSchemaType, Model } from 'mongoose';

const heroSchema = new mongoose.Schema(
	{
		pretext: { type: String, default: '' },
		title: { type: String, required: true },
		subtitle: { type: String, default: '' },
		ctaLabel: { type: String, default: 'Get Started' },
		ctaHref: { type: String, default: '#' },
		backgroundImage: { type: String, default: '' }
	},
	{ timestamps: true }
);

export type HeroDoc = InferSchemaType<typeof heroSchema>;

export const Hero: Model<HeroDoc> =
	(mongoose.models.Hero as Model<HeroDoc>) ?? mongoose.model<HeroDoc>('Hero', heroSchema);

export type HeroInput = {
	pretext: string;
	title: string;
	subtitle: string;
	ctaLabel: string;
	ctaHref: string;
	backgroundImage: string;
};

export type SerializedHero = HeroInput & {
	id: string;
	createdAt: string;
	updatedAt: string;
};

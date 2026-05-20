import { Types } from 'mongoose';
import { Hero, type HeroInput, type SerializedHero } from '$lib/server/models/Hero';

function serialize(doc: {
	_id: Types.ObjectId;
	pretext?: string;
	title: string;
	subtitle?: string;
	ctaLabel?: string;
	ctaHref?: string;
	backgroundImage?: string;
	createdAt: Date;
	updatedAt: Date;
}): SerializedHero {
	return {
		id: doc._id.toHexString(),
		pretext: doc.pretext ?? '',
		title: doc.title,
		subtitle: doc.subtitle ?? '',
		ctaLabel: doc.ctaLabel ?? 'Get Started',
		ctaHref: doc.ctaHref ?? '#',
		backgroundImage: doc.backgroundImage ?? '',
		createdAt: doc.createdAt.toISOString(),
		updatedAt: doc.updatedAt.toISOString()
	};
}

export async function listHeroes(): Promise<SerializedHero[]> {
	const docs = await Hero.find().sort({ createdAt: -1 }).lean().exec();
	return docs.map(serialize);
}

export async function getHero(id: string): Promise<SerializedHero | null> {
	if (!Types.ObjectId.isValid(id)) return null;
	const doc = await Hero.findById(id).lean().exec();
	return doc ? serialize(doc) : null;
}

export async function createHero(input: HeroInput): Promise<SerializedHero> {
	const doc = await Hero.create(input);
	return serialize(doc.toObject());
}

export async function updateHero(id: string, input: HeroInput): Promise<SerializedHero | null> {
	if (!Types.ObjectId.isValid(id)) return null;
	const doc = await Hero.findByIdAndUpdate(id, input, { new: true }).lean().exec();
	return doc ? serialize(doc) : null;
}

export async function deleteHero(id: string): Promise<boolean> {
	if (!Types.ObjectId.isValid(id)) return false;
	const result = await Hero.deleteOne({ _id: id }).exec();
	return result.deletedCount === 1;
}

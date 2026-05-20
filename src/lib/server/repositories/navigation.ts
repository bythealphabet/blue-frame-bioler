import { Types } from 'mongoose';
import { Navigation, type NavItem, type SerializedNavigation } from '$lib/server/models/Navigation';

function serialize(doc: {
	_id: Types.ObjectId;
	name: string;
	items: NavItem[];
	isPublished: boolean;
	publishedAt?: Date | null;
	createdAt: Date;
	updatedAt: Date;
}): SerializedNavigation {
	return {
		id: doc._id.toHexString(),
		name: doc.name,
		items: doc.items ?? [],
		isPublished: doc.isPublished ?? false,
		publishedAt: doc.publishedAt ? doc.publishedAt.toISOString() : null,
		createdAt: doc.createdAt.toISOString(),
		updatedAt: doc.updatedAt.toISOString()
	};
}

export async function listNavigations(): Promise<SerializedNavigation[]> {
	const docs = await Navigation.find().sort({ createdAt: -1 }).lean().exec();
	return docs.map(serialize);
}

export async function getNavigation(id: string): Promise<SerializedNavigation | null> {
	if (!Types.ObjectId.isValid(id)) return null;
	const doc = await Navigation.findById(id).lean().exec();
	return doc ? serialize(doc) : null;
}

export async function getPublishedNavigation(): Promise<SerializedNavigation | null> {
	const doc = await Navigation.findOne({ isPublished: true }).lean().exec();
	return doc ? serialize(doc) : null;
}

export async function createNavigation(data: {
	name: string;
	items?: NavItem[];
}): Promise<SerializedNavigation> {
	const doc = await Navigation.create({
		name: data.name,
		items: data.items ?? [],
		isPublished: false,
		publishedAt: null
	});
	return serialize(doc.toObject());
}

export async function updateNavigation(
	id: string,
	data: { name: string; items: NavItem[] }
): Promise<SerializedNavigation | null> {
	if (!Types.ObjectId.isValid(id)) return null;
	const doc = await Navigation.findByIdAndUpdate(
		id,
		{ name: data.name, items: data.items },
		{ new: true }
	)
		.lean()
		.exec();
	return doc ? serialize(doc) : null;
}

export async function publishNavigation(id: string): Promise<boolean> {
	if (!Types.ObjectId.isValid(id)) return false;
	await Navigation.updateMany({ isPublished: true }, { isPublished: false, publishedAt: null });
	const result = await Navigation.findByIdAndUpdate(id, {
		isPublished: true,
		publishedAt: new Date()
	}).exec();
	return result !== null;
}

export async function unpublishNavigation(id: string): Promise<boolean> {
	if (!Types.ObjectId.isValid(id)) return false;
	const result = await Navigation.findByIdAndUpdate(id, {
		isPublished: false,
		publishedAt: null
	}).exec();
	return result !== null;
}

export async function deleteNavigation(id: string): Promise<boolean> {
	if (!Types.ObjectId.isValid(id)) return false;
	const result = await Navigation.deleteOne({ _id: id, isPublished: false }).exec();
	return result.deletedCount === 1;
}

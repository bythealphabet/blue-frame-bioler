import { User } from '$lib/server/models/User';

export type SerializedUser = {
	id: string;
	name: string;
	email: string;
	emailVerified: boolean;
	image: string | null;
	createdAt: string;
	updatedAt: string;
};

function serialize(doc: {
	_id: string;
	name: string;
	email: string;
	emailVerified: boolean;
	image: string | null;
	createdAt: Date;
	updatedAt: Date;
}): SerializedUser {
	return {
		id: doc._id.toString(),
		name: doc.name,
		email: doc.email,
		emailVerified: doc.emailVerified ?? false,
		image: doc.image ?? null,
		createdAt: doc.createdAt.toISOString(),
		updatedAt: doc.updatedAt.toISOString()
	};
}

export async function listUsers(): Promise<SerializedUser[]> {
	const docs = await User.find().sort({ createdAt: -1 }).lean().exec();
	return docs.map(serialize);
}

export async function getUser(id: string): Promise<SerializedUser | null> {
	const doc = await User.findById(id).lean().exec();
	return doc ? serialize(doc) : null;
}

export async function getUserByEmail(email: string): Promise<SerializedUser | null> {
	const doc = await User.findOne({ email }).lean().exec();
	return doc ? serialize(doc) : null;
}

export async function deleteUserById(id: string): Promise<boolean> {
	const result = await User.deleteOne({ _id: id }).exec();
	return result.deletedCount === 1;
}

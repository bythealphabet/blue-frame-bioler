import { mongoose } from '$lib/server/db';
import type { Model } from 'mongoose';

const userSchema = new mongoose.Schema(
	{
		_id: { type: String, required: true },
		name: { type: String, required: true },
		email: { type: String, required: true },
		emailVerified: { type: Boolean, default: false },
		image: { type: String, default: null }
	},
	{ timestamps: true, collection: 'user' }
);

export type UserDoc = {
	_id: string;
	name: string;
	email: string;
	emailVerified: boolean;
	image: string | null;
	createdAt: Date;
	updatedAt: Date;
};

export const User: Model<UserDoc> =
	(mongoose.models.User as Model<UserDoc>) ?? mongoose.model<UserDoc>('User', userSchema);

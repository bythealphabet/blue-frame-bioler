import mongoose from 'mongoose';
import { env } from '$env/dynamic/private';

if (!env.MONGO_URL) throw new Error('MONGO_URL is not set');

// Cache the connection promise on globalThis so Vite HMR doesn't open a new
// pool on every server reload during development.
declare global {
	// eslint-disable-next-line no-var
	var _mongoosePromise: Promise<typeof mongoose> | undefined;
}

const connectPromise = globalThis._mongoosePromise ?? mongoose.connect(env.MONGO_URL);
globalThis._mongoosePromise = connectPromise;

await connectPromise;

export const mongoClient = mongoose.connection.getClient();
export const mongoDb = mongoClient.db();
export { mongoose };

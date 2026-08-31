import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'kreeda';

if (!uri) {
  throw new Error('Missing MONGODB_URI environment variable. Add it to .env.local');
}

const options = {
  maxPoolSize: 10,
};

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

const client = new MongoClient(uri, options);
const clientPromise = globalThis._mongoClientPromise ?? client.connect();

if (process.env.NODE_ENV !== 'production') {
  globalThis._mongoClientPromise = clientPromise;
}

export async function connectToDatabase() {
  await clientPromise;
  return client.db(dbName);
}

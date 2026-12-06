import mongoose from 'mongoose';

let pendingConnection = null;

const connectDB = async () => {
	if (!process.env.MONGO_URI) {
		console.warn('⚠️ MONGO_URI is not set. Database features will be disabled until set.');
		return null;
	}
	if (mongoose.connection.readyState === 1) {
		return mongoose.connection;
	}
	if (pendingConnection) {
		return pendingConnection;
	}
	pendingConnection = mongoose
		.connect(process.env.MONGO_URI, {
			dbName: process.env.MONGO_DATABASE,
			serverSelectionTimeoutMS: 10000
		})
		.then((conn) => {
			console.log(`MongoDB connected: ${conn.connection.host}`);
			return conn.connection;
		})
		.catch((error) => {
			console.error(`MongoDB connection error: ${error.message}`);
			return null;
		})
		.finally(() => {
			pendingConnection = null;
		});
	return pendingConnection;
};

export default connectDB;

import { MongoClient, Db } from "mongodb";
import mongoose from "mongoose";

const uriEnv = process.env.DB_CONNECTION_STRING;

if (!uriEnv) {
    throw new Error(
        "Please define the DB_CONNECTION_STRING environment variable inside your .env file"
    );
}

const uri: string = uriEnv;

const client: MongoClient = new MongoClient(uri);

let dbConnection: Db | null = null;

export async function connectToDatabase(): Promise<Db> {
    // Return cached connection if already connected
    if (dbConnection) {
        return dbConnection;
    }

    try {
        await client.connect();
        await mongoose.connect(uri);

        console.log("Successfully connected to MongoDB.");

        // Use default database from connection string
        dbConnection = client.db();

        return dbConnection;
    } catch (error) {
        console.error("Database connection failed:", error);
        throw error;
    }
}
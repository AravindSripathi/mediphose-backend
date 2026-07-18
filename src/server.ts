import 'dotenv/config';
import app from './app.js';
import dns from 'node:dns/promises';
import { connectToDatabase } from './config/db.js';

const PORT = process.env.PORT;


dns.setServers(['8.8.8.8', '1.1.1.1']); // Forces Google & Cloudflare DNS


async function startServer() {
    await connectToDatabase();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

startServer();
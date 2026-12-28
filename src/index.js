import dotenv from 'dotenv';
import { app } from './app.js';
import connectDB from './db/index.js';
dotenv.config({
    path: './.env'
});
const startServer = async () => {
    try {
        await connectDB();
        const PORT = process.env.PORT || 8000;
        app.listen(PORT, () => {
            console.log(`App is listening on port ${PORT}`);
        });
    } catch (error) {
        console.error('Server startup failed:', error);
        process.exit(1);
    }
};
startServer();

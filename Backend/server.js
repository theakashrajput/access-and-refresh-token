// Handle uncaught errors first
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
    process.exit(1);
});

process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err);
    process.exit(1);
});

import connectToDB from './Config/db/db.js';
import envData from './Config/env.config.js';
import app from './src/app.js';

connectToDB();

const PORT = envData.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

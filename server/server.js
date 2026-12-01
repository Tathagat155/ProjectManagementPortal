import "dotenv/config";

import { connectDB } from "./config/db.js";
import app from "./app.js";

connectDB();

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}); 

process.on("unhandledRejection", (err) => {
    console.log(`Unhandled rejection: ${err.message}`);
    server.close(() => process.exit(1));
});
  
process.on("uncaughtException", (err) => { 
    console.log(`Uncaught exception: ${err.message}`);
    process.exit(1);
}); 

export default server;
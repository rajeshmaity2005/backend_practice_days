import "dotenv/config";
import app from "./src/app.js";
import connectDatabase from "./src/config/database.js";

const port = process.env.PORT || 8000;


connectDatabase()
.catch((error) => {
    console.error("Failed to start server:", error);
    process.exit(1);
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
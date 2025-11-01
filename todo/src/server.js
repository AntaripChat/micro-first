import app from "./app.js";
import { SERVER_CONFIG } from "./config/server.config.js";
import { connectDB } from "./config/db.config.js";
const PORT = SERVER_CONFIG.PORT;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
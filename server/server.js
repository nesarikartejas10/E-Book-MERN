import app from "./src/app.js";
import { config } from "./src/config/config.js";
import connectDb from "./src/config/db.js";

async function startServer() {
  await connectDb();
  const PORT = config.port || 3000;

  app.listen(PORT, () => {
    console.log(`Server is listening on http://localhost:${PORT}`);
  });
}

startServer();

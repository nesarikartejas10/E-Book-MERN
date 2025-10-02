import app from "./src/app.js";
import { config } from "./src/config/config.js";

function startServer() {
  const PORT = config.port || 3000;

  app.listen(PORT, () => {
    console.log(`Server is listening on http://localhost:${PORT}`);
  });
}

startServer();

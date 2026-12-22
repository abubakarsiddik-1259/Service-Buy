import app from "./app";
import config from "./config";

import "dotenv/config";
import { prisma } from "./lib";

const PORT = config.port;

async function main() {
  try {
    await prisma.$connect();
    console.log("Connect to the database successfully.");

    app.listen(PORT, () => {
      console.log(`Server is running pn port ${PORT}`);
    });
  } catch (error) {
    console.log("Error starting the server", error);
    await prisma.$disconnect();
    process.exit(1);
  }
}
main();

import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

export default {
  port: process.env.PORT || 5000,
  database_url: process.env.DATABASE_URL,
  app_url: process.env.APP_URL,
  bcrypt_salet_round: process.env.BCRYPT_SALET_ROUND,
  jwt_access_secret: process.env.JWT_ACCESS_SECRET!,
  jwt_refresh_secret: process.env.JWT_REFRESH_SECRET!,
  jwt_access_expires_in: process.env.JWT_ACCESS_EXPIRES_IN!,
  jwt_refresh_expires_in: process.env.JWT_REFRESH_EXPIRES_IN!,

  your_store_id: process.env.SSLCOMMERZ_STORE_ID!,
  your_store_password: process.env.SSLCOMMERZ_STORE_PASSWORD!,
  backed_url: process.env.BACKEND_URL!,
  sslcommerz_is_live: process.env.SSLCOMMERZ_IS_LIVE!,
};

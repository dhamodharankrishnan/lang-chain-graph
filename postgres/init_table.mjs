import { Connector, IpAddressTypes } from "@google-cloud/cloud-sql-connector";
import pg from "pg";

const {
  INSTANCE_CONNECTION_NAME,
  DB_USER,
  DB_PASSWORD,
  DB_NAME,
  INIT_SQL,
} = process.env;

if (!INSTANCE_CONNECTION_NAME || !DB_USER || !DB_PASSWORD || !DB_NAME || !INIT_SQL) {
  throw new Error("Missing required database initialization environment variables.");
}

const connector = new Connector();
const clientOpts = await connector.getOptions({
  instanceConnectionName: INSTANCE_CONNECTION_NAME,
  ipType: IpAddressTypes.PUBLIC,
});

const pool = new pg.Pool({
  ...clientOpts,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
});

try {
  await pool.query(INIT_SQL);
  console.log("Database table initialized successfully.");
} finally {
  await pool.end();
  connector.close();
}

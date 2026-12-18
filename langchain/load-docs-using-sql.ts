import {
  PostgresLoader,
  type PostgresLoaderOptions,
} from "@langchain/google-cloud-sql-pg";
import { engine } from "./setup.ts";

const documentLoaderArgs: PostgresLoaderOptions = {
  query: "SELECT * FROM fruit_inventory",
  contentColumns: ["fruit_name", "variety"],
  metadataColumns: [
    "fruit_id",
    "quantity_in_stock",
    "price_per_unit",
    "organic",
  ],
  format: "text",
};

const documentLoaderInstance = await PostgresLoader.initialize(
  engine,
  documentLoaderArgs
);

try {
  const documents = await documentLoaderInstance.load();
  console.log(`Loaded ${documents.length} documents`);
  console.log(documents.slice(0, 3));
} finally {
  await engine.closeConnection();
}

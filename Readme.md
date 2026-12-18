# 
The loader returns a list of Documents, with one document per row, with page content in specified string format, i.e. text (space separated concatenation), JSON, YAML, CSV, etc. JSON and YAML formats include headers, while text and CSV do not include field headers.


brew install cloud-sql-proxy
cloud-sql-proxy playground-s-11-43da4d31:us-east1:ps-pg-sandbox --port=5432

Host 
URL : jdbc:postgresql://localhost/appdb

Hostname :  localhost
Database : appdb
User : pguser
Password: ChangeMe123!

# Insert queries
INSERT INTO public.fruit_inventory
(fruit_id, fruit_name, variety, quantity_in_stock, price_per_unit, organic)
VALUES(nextval('fruit_inventory_fruit_id_seq'::regclass), '', '', 0, 0, false);

# LangChain Cloud SQL Document Loader

## Setup
1. Configure `langchain/.env` with your instance values (`PROJECT_ID`, `REGION`, `INSTANCE_NAME`, `DB_NAME`, `DB_USER`, `PASSWORD`).
2. Authenticate Google Cloud Application Default Credentials (ADC):
   ```bash
   gcloud auth application-default login
   gcloud auth application-default set-quota-project playground-s-11-8ede25c4
   ```
3. Install dependencies in `langchain/` (requires Node with native `.ts` support, e.g. Node v26+):
   ```bash
   cd langchain
   npm install
   ```

## Files
- `langchain/setup.ts`: Loads `langchain/.env` and exports `engine` (`PostgresEngine.fromInstance(...)`).
- `langchain/load-docs-using-table-name.ts`: Loads all rows from `fruit_inventory` via `tableName`. Use this when loading an entire table.
- `langchain/load-docs-using-sql.ts`: Loads rows using a custom SQL `query` (`SELECT * FROM fruit_inventory`). Use this when you need `WHERE`, `ORDER BY`, `LIMIT`, or `JOIN`s.

## Run and Verify
From `langchain/`, run either loader:
```bash
npm run load:sql
# or
npm run load:table
```

Verify the output:
- `Loaded <N> documents` matches `SELECT COUNT(*) FROM public.fruit_inventory;`.
- Each `Document` has `pageContent` with space-separated `fruit_name` and `variety` (e.g. `Apple Honeycrisp`, without field headers when `format: "text"`) and `metadata` containing `fruit_id`, `quantity_in_stock`, `price_per_unit`, and `organic`.

# LangChain Cloud SQL Document Loader

## Setup
1. Configure `langchain/.env` with your instance values (`PROJECT_ID`, `REGION`, `INSTANCE_NAME`, `DB_NAME`, `DB_USER`, `PASSWORD`).
2. Authenticate Google Cloud Application Default Credentials (ADC):
   ```bash
   gcloud auth application-default login
   gcloud auth application-default set-quota-project playground-s-11-8ede25c4
   ```
3. Install dependencies in `langchain/` (requires Node with native `.ts` support, e.g. Node v26+):
   ```bash
   cd langchain
   npm install
   ```

## Files
- `langchain/setup.ts`: Loads `langchain/.env` and exports `engine` (`PostgresEngine.fromInstance(...)`).
- `langchain/load-docs-using-table-name.ts`: Loads all rows from `fruit_inventory` via `tableName`. Use this when loading an entire table.
- `langchain/load-docs-using-sql.ts`: Loads rows using a custom SQL `query` (`SELECT * FROM fruit_inventory`). Use this when you need `WHERE`, `ORDER BY`, `LIMIT`, or `JOIN`s.

## Run and Verify
From `langchain/`, run either loader:
```bash
npm run load:sql
# or
npm run load:table
```

Verify the output:
- `Loaded <N> documents` matches `SELECT COUNT(*) FROM public.fruit_inventory;`.
- Each `Document` has `pageContent` with space-separated `fruit_name` and `variety` (e.g. `Apple Honeycrisp`, without field headers when `format: "text"`) and `metadata` containing `fruit_id`, `quantity_in_stock`, `price_per_unit`, and `organic`.


## Output
<code>
npm notice run node load-docs-using-table-name.ts
◇ injected env (6) from .env
Loaded 15 documents
[
  {
    pageContent: 'Apple Honeycrisp',
    metadata: {
      fruit_id: 1,
      quantity_in_stock: 120,
      price_per_unit: '1.99',
      organic: true
    }
  },
  {
    pageContent: 'Apple Granny Smith',
    metadata: {
      fruit_id: 2,
      quantity_in_stock: 85,
      price_per_unit: '1.49',
      organic: false
    }
  },
  {
    pageContent: 'Apple Fuji',
    metadata: {
      fruit_id: 3,
      quantity_in_stock: 150,
      price_per_unit: '1.69',
      organic: false
    }
  }
]
</code>
###


###
dlearn@Dhamodharans-MacBook-Air langchain % node load-docs-using-sql.ts
◇ injected env (6) from .env
Loaded 15 documents
[
  {
    pageContent: 'Apple Honeycrisp',
    metadata: {
      fruit_id: 1,
      quantity_in_stock: 120,
      price_per_unit: '1.99',
      organic: true
    }
  },
  {
    pageContent: 'Apple Granny Smith',
    metadata: {
      fruit_id: 2,
      quantity_in_stock: 85,
      price_per_unit: '1.49',
      organic: false
    }
  },
  {
    pageContent: 'Apple Fuji',
    metadata: {
      fruit_id: 3,
      quantity_in_stock: 150,
      price_per_unit: '1.69',
      organic: false
    }
  }
]
###


###


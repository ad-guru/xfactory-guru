# Book list

Add books (title and author), see them newest first, and delete them. Data is stored in the shared Postgres.

## Run

    npm install
    npm run build
    PORT=3000 npm start

Configuration (from the environment): `DATABASE_URL`, `XFACTORY_PG_SCHEMA`, `XFACTORY_SANDBOX_TABLE_PREFIX`. The `books` table is created on first use.

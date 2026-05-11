# Database

SQL Server database assets for Pulperia System.

## Structure

- `tables` — table definitions and schema-owned DDL.
- `procedures` — stored procedures.
- `views` — reporting and read-model views.
- `seeds` — baseline reference data.
- `migrations` — ordered migration scripts and release scripts.

Scripts should be idempotent where practical and named with an execution order prefix, for example `001_create_products_table.sql`.

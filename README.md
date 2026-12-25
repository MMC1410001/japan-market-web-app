# Acmejp

> **Sanitised reference implementation.** This is a public copy of a private client project. Client, product and people names, hosts, keys and all data are replaced with made-up values; no client data, screenshots or source files are included. Git history starts fresh.


Full stack webapp to support Kosrae medical health records

Deployed (as of 07/27/25): https://api.example.com/

## How to run

- copy `.env.test` to `.env` and modify accordingly
- develop locally: set up a postgres db, and have its user/password/db name stored in `.env`. We use prisma as the ORM
- `npm ci` to install packages
- `npm run dev` to run locally

## DB Management

We use Prisma as a postgres ORM wrapper. Supabase is our blob storage for PDFs.

Here are some basic Prisma commands

```
npx prisma migrate dev --create-only # dry run a prisma migration, once you've changed schema.prisma
npx prisma migrate deploy # deploy exist
npx prisma migrate reset # reset the db, BE CAREFUL with PROD
```

## Deploy

For now we deploy to Vercel. We use Supabase to host our db.

Note that Vercel has CD, however when you run a migration, you'll need to deploy the db changes locally. This is not safe, but you can do the following

1. point your local db env vars to the prod supabase db
2. run `npx prisma migrate deploy`

## License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.


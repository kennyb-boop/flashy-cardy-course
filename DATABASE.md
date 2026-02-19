# Database Setup - Drizzle ORM with Neon Postgres

This project uses **Drizzle ORM** connected to a **Neon Postgres** database.

## 📦 Installed Packages

### Dependencies
- `drizzle-orm` (^0.45.1) - TypeScript ORM for SQL databases
- `@neondatabase/serverless` (^1.0.2) - Neon serverless driver for HTTP/WebSocket connections
- `dotenv` (^17.2.4) - Environment variable management

### Dev Dependencies
- `drizzle-kit` (^0.31.9) - CLI tool for migrations and schema management
- `tsx` (^4.21.0) - TypeScript execution engine

## 📁 File Structure

```
📦 project-root
├ 📂 src
│  ├ 📂 db
│  │  ├ 📜 schema.ts       # Database table definitions
│  │  └ 📜 index.ts        # Database connection instance
│  └ 📜 test-db.ts         # Test script for CRUD operations
├ 📜 .env.local             # Environment variables (DATABASE_URL)
├ 📜 drizzle.config.ts      # Drizzle Kit configuration
└ 📜 package.json
```

## 🔑 Environment Variables

Add to `.env.local`:
```bash
DATABASE_URL="postgresql://neondb_owner:npg_cAKXeRk8x9Yu@ep-wispy-glade-a1wh81ux-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"
```

## 🚀 Available Scripts

```bash
# Push schema changes directly to database (no migration files)
npm run db:push

# Generate migration files from schema changes
npm run db:generate

# Apply migrations to database
npm run db:migrate

# Open Drizzle Studio (visual database browser)
npm run db:studio

# Run test script to verify database connection
npm run db:test
```

## 📝 Database Schema

Auth is handled by Clerk; there is no users table. Decks are tied to users via `userId` (Clerk user ID).

Located in `src/db/schema.ts`:

### Decks Table
```typescript
export const decksTable = pgTable("decks", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar({ length: 255 }).notNull(),  // Clerk user ID
  name: varchar({ length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
```

### Cards Table
```typescript
export const cardsTable = pgTable("cards", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  deckId: integer().notNull().references(() => decksTable.id, { onDelete: "cascade" }),
  front: text().notNull(),
  back: text().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
```

## 💻 Usage in Your Application

### Import the database instance
```typescript
import { db } from '@/db';
import { decksTable, cardsTable } from '@/db/schema';
import { eq } from 'drizzle-orm';
```

### Create a deck (use Clerk’s `userId`)
```typescript
const [deck] = await db.insert(decksTable).values({
  userId: userId,  // from Clerk: auth().userId
  name: 'Indonesian vocabulary',
}).returning();
```

### Create cards in a deck
```typescript
await db.insert(cardsTable).values({
  deckId: deck.id,
  front: 'Dog',
  back: 'Anjing',
});
```

### Read decks for the current user
```typescript
const decks = await db
  .select()
  .from(decksTable)
  .where(eq(decksTable.userId, userId));
```

### Read cards in a deck
```typescript
const cards = await db
  .select()
  .from(cardsTable)
  .where(eq(cardsTable.deckId, deckId));
```

### Update a card
```typescript
await db
  .update(cardsTable)
  .set({ front: 'Puppy', back: 'Anak anjing', updatedAt: new Date() })
  .where(eq(cardsTable.id, cardId));
```

### Delete a deck (cards are removed by cascade)
```typescript
await db.delete(decksTable).where(eq(decksTable.id, deckId));
```

## 🔄 Schema Changes Workflow

### Option 1: Push (Quick Development)
For rapid prototyping and development:
```bash
# 1. Update src/db/schema.ts
# 2. Push changes directly to database
npm run db:push
```

### Option 2: Migrations (Production)
For tracked, version-controlled changes:
```bash
# 1. Update src/db/schema.ts
# 2. Generate migration file
npm run db:generate

# 3. Review generated migration in drizzle/ folder
# 4. Apply migration to database
npm run db:migrate
```

## 🔍 Drizzle Studio

Launch the visual database browser:
```bash
npm run db:studio
```

This opens a web interface at `https://local.drizzle.studio` where you can:
- Browse tables and data
- Run queries
- Manage relationships
- View schema

## ✅ Verification

Run the test script to verify your setup:
```bash
npm run db:test
```

This will perform a complete CRUD cycle and verify your connection is working correctly.

## 📚 Resources

- [Drizzle ORM Documentation](https://orm.drizzle.team/docs/overview)
- [Neon Documentation](https://neon.tech/docs/introduction)
- [Drizzle with Neon Guide](https://orm.drizzle.team/docs/get-started/neon-new)

## 🎯 Next Steps

1. Run `npm run db:push` to sync the flashcard schema to your database
2. Import `db` and `decksTable` / `cardsTable` in API routes or server components
3. Use Clerk’s `auth().userId` when creating and querying decks
4. Build deck and card UI with type-safe Drizzle queries

import 'dotenv/config';
import { config } from 'dotenv';
import { eq } from 'drizzle-orm';
import { db } from './db';
import { decksTable, cardsTable } from './db/schema';

// Load .env.local for local development
config({ path: '.env.local' });

async function main() {
  console.log('🚀 Testing Drizzle ORM connection (flashcard schema)...\n');

  const testUserId = 'test_user_clerk_123';

  try {
    // Create a new deck
    console.log('📝 Creating new deck...');
    const [deck] = await db
      .insert(decksTable)
      .values({
        userId: testUserId,
        name: 'Indonesian vocabulary',
      })
      .returning();
    if (!deck) throw new Error('Insert did not return deck');
    console.log('✅ Deck created:', deck.name, '\n');

    // Add cards to the deck
    console.log('📝 Adding cards to deck...');
    await db.insert(cardsTable).values([
      { deckId: deck.id, front: 'Dog', back: 'Anjing' },
      { deckId: deck.id, front: 'Cat', back: 'Kucing' },
    ]);
    console.log('✅ Cards added!\n');

    // Read deck with cards
    console.log('📖 Fetching deck and cards...');
    const decks = await db.select().from(decksTable).where(eq(decksTable.id, deck.id));
    const cards = await db.select().from(cardsTable).where(eq(cardsTable.deckId, deck.id));
    console.log('✅ Deck:', JSON.stringify(decks[0], null, 2));
    console.log('✅ Cards:', JSON.stringify(cards, null, 2), '\n');

    // Update a card
    console.log('✏️  Updating card back...');
    await db
      .update(cardsTable)
      .set({ back: 'Anjing (Indonesian)', updatedAt: new Date() })
      .where(eq(cardsTable.front, 'Dog'));
    console.log('✅ Card updated!\n');

    // Create a second deck (e.g. history)
    console.log('📝 Creating history deck...');
    const [historyDeck] = await db
      .insert(decksTable)
      .values({
        userId: testUserId,
        name: 'British history',
      })
      .returning();
    if (historyDeck) {
      await db.insert(cardsTable).values({
        deckId: historyDeck.id,
        front: 'When was the battle of Hastings?',
        back: '1066',
      });
      console.log('✅ History deck and card created!\n');
    }

    // Clean up: delete test deck (cards cascade)
    console.log('🗑️  Deleting test deck (cards cascade)...');
    await db.delete(decksTable).where(eq(decksTable.userId, testUserId));
    console.log('✅ Test data deleted!\n');

    console.log('🎉 All database operations completed successfully!');
  } catch (error) {
    console.error('❌ Error during database operations:', error);
    process.exit(1);
  }
}

main();

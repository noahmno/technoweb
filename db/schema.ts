
import { pgTable, text, integer, uuid, timestamp } from 'drizzle-orm/pg-core'

export const postsTable = pgTable('posts', {
  id: uuid().defaultRandom().primaryKey(),
  authorFirstName: text('author_first_name').notNull(),
  authorLastName: text('author_last_name').notNull(),
  content: text().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})


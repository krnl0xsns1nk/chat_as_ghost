import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: uuid().defaultRandom().primaryKey(),
  username: text().unique().notNull(),
  email: text().unique().notNull(),
  password: text().notNull(),
  createdAt: timestamp().defaultNow().notNull(),
});
export const messages = pgTable('messages', {
  id: uuid().defaultRandom().primaryKey(),
  senderId: uuid()
    .notNull()
    .references(() => users.id),
  receiverId: uuid()
    .notNull()
    .references(() => users.id),
  content: text().notNull(),
  createdAt: timestamp().defaultNow().notNull(),
});

import { text, pgTable, serial} from 'drizzle-orm/pg-core';
import { posts } from '../posts/schema';
import { relations } from 'drizzle-orm';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').unique(),
  password: text('password'),
});

export const userRelations = relations(users, ({ many }) => ({
  posts: many(posts),
}));

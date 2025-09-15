import { type User, type InsertUser, type PasswordResetToken, type InsertPasswordResetToken, type Event, type InsertEvent, users, passwordResetTokens, events } from "@shared/schema";
import { randomUUID } from "crypto";
import session, { Store } from "express-session";
import createMemoryStore from "memorystore";
import { db } from "./db";
import { eq, lt } from "drizzle-orm";
import ConnectPgSimple from "connect-pg-simple";

const MemoryStore = createMemoryStore(session);
const PgSession = ConnectPgSimple(session);

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserPassword(userId: string, hashedPassword: string): Promise<void>;
  deleteUser(userId: string): Promise<void>;
  createPasswordResetToken(token: InsertPasswordResetToken): Promise<PasswordResetToken>;
  getPasswordResetToken(token: string): Promise<PasswordResetToken | undefined>;
  deletePasswordResetToken(token: string): Promise<void>;
  deleteExpiredPasswordResetTokens(): Promise<void>;
  createEvent(event: InsertEvent & { userId: string }): Promise<Event>;
  getUserEvents(userId: string): Promise<Event[]>;
  getEvent(id: string): Promise<Event | undefined>;
  updateEvent(id: string, event: Partial<InsertEvent>): Promise<Event | undefined>;
  deleteEvent(id: string): Promise<void>;
  sessionStore: Store;
}

export class DatabaseStorage implements IStorage {
  sessionStore: Store;

  constructor() {
    this.sessionStore = new PgSession({
      conString: process.env.DATABASE_URL,
      tableName: 'session',
      createTableIfMissing: true,
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUserPassword(userId: string, hashedPassword: string): Promise<void> {
    await db
      .update(users)
      .set({ password: hashedPassword })
      .where(eq(users.id, userId));
  }

  async deleteUser(userId: string): Promise<void> {
    // Note: This will cascade delete related records due to foreign key constraints
    await db
      .delete(users)
      .where(eq(users.id, userId));
  }

  async createPasswordResetToken(insertToken: InsertPasswordResetToken): Promise<PasswordResetToken> {
    const [token] = await db
      .insert(passwordResetTokens)
      .values(insertToken)
      .returning();
    return token;
  }

  async getPasswordResetToken(token: string): Promise<PasswordResetToken | undefined> {
    const [resetToken] = await db
      .select()
      .from(passwordResetTokens)
      .where(eq(passwordResetTokens.token, token));
      
    if (resetToken && resetToken.expiresAt > new Date()) {
      return resetToken;
    }
    
    // Clean up expired token
    if (resetToken) {
      await this.deletePasswordResetToken(token);
    }
    
    return undefined;
  }

  async deletePasswordResetToken(token: string): Promise<void> {
    await db
      .delete(passwordResetTokens)
      .where(eq(passwordResetTokens.token, token));
  }

  async deleteExpiredPasswordResetTokens(): Promise<void> {
    const now = new Date();
    await db
      .delete(passwordResetTokens)
      .where(lt(passwordResetTokens.expiresAt, now));
  }

  async createEvent(eventData: InsertEvent & { userId: string }): Promise<Event> {
    const [event] = await db
      .insert(events)
      .values({
        ...eventData,
        eventDate: new Date(eventData.eventDate),
      })
      .returning();
    return event;
  }

  async getUserEvents(userId: string): Promise<Event[]> {
    return db
      .select()
      .from(events)
      .where(eq(events.userId, userId));
  }

  async getEvent(id: string): Promise<Event | undefined> {
    const [event] = await db
      .select()
      .from(events)
      .where(eq(events.id, id));
    return event || undefined;
  }

  async updateEvent(id: string, eventData: Partial<InsertEvent>): Promise<Event | undefined> {
    const updateData: any = {
      ...eventData,
      updatedAt: new Date(),
    };
    
    if (eventData.eventDate) {
      updateData.eventDate = new Date(eventData.eventDate);
    }

    const [event] = await db
      .update(events)
      .set(updateData)
      .where(eq(events.id, id))
      .returning();
    return event || undefined;
  }

  async deleteEvent(id: string): Promise<void> {
    await db
      .delete(events)
      .where(eq(events.id, id));
  }
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private passwordResetTokens: Map<string, PasswordResetToken>;
  private events: Map<string, Event>;
  sessionStore: Store;

  constructor() {
    this.users = new Map();
    this.passwordResetTokens = new Map();
    this.events = new Map();
    this.sessionStore = new MemoryStore({
      checkPeriod: 86400000, // 24 hours in milliseconds
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async updateUserPassword(userId: string, hashedPassword: string): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      user.password = hashedPassword;
      this.users.set(userId, user);
    }
  }

  async deleteUser(userId: string): Promise<void> {
    // Delete user and all related data
    this.users.delete(userId);
    // Also delete user's events
    const userEvents = Array.from(this.events.entries())
      .filter(([, event]) => event.userId === userId)
      .map(([id]) => id);
    userEvents.forEach(eventId => this.events.delete(eventId));
    // Delete user's password reset tokens
    const userTokens = Array.from(this.passwordResetTokens.entries())
      .filter(([, token]) => token.userId === userId)
      .map(([tokenKey]) => tokenKey);
    userTokens.forEach(tokenKey => this.passwordResetTokens.delete(tokenKey));
  }

  async createPasswordResetToken(insertToken: InsertPasswordResetToken): Promise<PasswordResetToken> {
    const id = randomUUID();
    const token: PasswordResetToken = { ...insertToken, id };
    this.passwordResetTokens.set(insertToken.token, token);
    return token;
  }

  async getPasswordResetToken(token: string): Promise<PasswordResetToken | undefined> {
    const resetToken = this.passwordResetTokens.get(token);
    if (resetToken && resetToken.expiresAt > new Date()) {
      return resetToken;
    }
    // Clean up expired token
    if (resetToken) {
      this.passwordResetTokens.delete(token);
    }
    return undefined;
  }

  async deletePasswordResetToken(token: string): Promise<void> {
    this.passwordResetTokens.delete(token);
  }

  async deleteExpiredPasswordResetTokens(): Promise<void> {
    const now = new Date();
    const tokensToDelete: string[] = [];
    this.passwordResetTokens.forEach((resetToken, token) => {
      if (resetToken.expiresAt <= now) {
        tokensToDelete.push(token);
      }
    });
    tokensToDelete.forEach(token => this.passwordResetTokens.delete(token));
  }

  async createEvent(eventData: InsertEvent & { userId: string }): Promise<Event> {
    const id = randomUUID();
    const now = new Date();
    const event: Event = {
      ...eventData,
      id,
      description: eventData.description || null,
      eventDate: new Date(eventData.eventDate),
      status: "planning",
      createdAt: now,
      updatedAt: now,
    };
    this.events.set(id, event);
    return event;
  }

  async getUserEvents(userId: string): Promise<Event[]> {
    return Array.from(this.events.values()).filter(
      (event) => event.userId === userId,
    );
  }

  async getEvent(id: string): Promise<Event | undefined> {
    return this.events.get(id);
  }

  async updateEvent(id: string, eventData: Partial<InsertEvent>): Promise<Event | undefined> {
    const event = this.events.get(id);
    if (event) {
      const updatedEvent: Event = {
        ...event,
        ...eventData,
        description: eventData.description !== undefined ? eventData.description : event.description,
        eventDate: eventData.eventDate ? new Date(eventData.eventDate) : event.eventDate,
        updatedAt: new Date(),
      };
      this.events.set(id, updatedEvent);
      return updatedEvent;
    }
    return undefined;
  }

  async deleteEvent(id: string): Promise<void> {
    this.events.delete(id);
  }
}

// Use DatabaseStorage for persistent data storage
export const storage = new DatabaseStorage();

// Keep MemStorage available for development/testing
export const memStorage = new MemStorage();

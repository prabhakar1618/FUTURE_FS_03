import { users, favoriteCities, type User, type InsertUser, type FavoriteCity, type InsertFavoriteCity } from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getFavoriteCities(userId: number): Promise<FavoriteCity[]>;
  addFavoriteCity(favoriteCity: InsertFavoriteCity): Promise<FavoriteCity>;
  removeFavoriteCity(id: number, userId: number): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private favoriteCities: Map<number, FavoriteCity>;
  private userIdCounter: number;
  private cityIdCounter: number;

  constructor() {
    this.users = new Map();
    this.favoriteCities = new Map();
    this.userIdCounter = 1;
    this.cityIdCounter = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.userIdCounter++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getFavoriteCities(userId: number): Promise<FavoriteCity[]> {
    return Array.from(this.favoriteCities.values()).filter(
      (city) => city.userId === userId
    );
  }

  async addFavoriteCity(favoriteCity: InsertFavoriteCity): Promise<FavoriteCity> {
    const id = this.cityIdCounter++;
    const city: FavoriteCity = { 
      ...favoriteCity, 
      id,
      createdAt: new Date()
    };
    this.favoriteCities.set(id, city);
    return city;
  }

  async removeFavoriteCity(id: number, userId: number): Promise<boolean> {
    const city = this.favoriteCities.get(id);
    if (city && city.userId === userId) {
      this.favoriteCities.delete(id);
      return true;
    }
    return false;
  }
}

export const storage = new MemStorage();

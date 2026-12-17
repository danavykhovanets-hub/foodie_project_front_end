export interface UserData {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  recipesCount: number;
  favoritesCount: number;
  favoriteIds: string[];
  followersCount: number;
  followingCount: number;
}

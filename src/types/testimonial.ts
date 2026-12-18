import type { UserData } from "./user";

export interface Testimonial {
  id: string;
  testimonial: string;
  owner: Pick<UserData, "id" | "name" | "avatar">;
}

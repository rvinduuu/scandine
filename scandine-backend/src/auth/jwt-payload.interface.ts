export interface JwtPayload {
  sub: string; // userId
  restaurantId: string;
  role: 'OWNER' | 'MANAGER' | 'STAFF';
  email: string;
}

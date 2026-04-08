export type Role = "BUYER" | "ADMIN";

export type LoginDto = {
  email: string;
  password: string;
};

export type RegisterDto = {
  email: string;
  password: string;
  name: string;
};

export type AuthTokenDto = {
  accessToken?: string;
  access_token?: string;
  token?: string;
};

export type UserDto = {
  id: number;
  email: string;
  name: string;
  role: Role;
  createdAt: string;
};

export type PropertyDto = {
  id: number;
  title: string;
  description: string;
};

export type CreatePropertyDto = {
  title: string;
  description: string;
};

export type UpdatePropertyDto = Partial<CreatePropertyDto>;

export type ListPropertiesQueryDto = {
  q?: string;
  limit?: number;
  offset?: number;
};

export type FavouriteDto = {
  id: number;
  userId: number;
  propertyId: number;
  createdAt: string;
  property: PropertyDto;
};

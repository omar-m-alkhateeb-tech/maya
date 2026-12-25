// This file contains type definitions for your data.
// It describes the shape of the data, and what data type each property should accept.
// For simplicity of teaching, we're manually defining these types.
// However, these types are generated automatically if you're using an ORM such as Prisma.
export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  blocked: boolean | null;
};

export type Revenue = { month: string; revenue: number };
export type Invoice = {
  id: number;
  name: string;
  image_url: string;
  date: string;
  amount: number;
  pieces: number;
};
export type Customer = {
  name: string;
  email: string;
  orders: number;
  total: string;
  pieces: number;
};

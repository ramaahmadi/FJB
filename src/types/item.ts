export interface Item {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  location: string;
  seller: string;
  phone: string;
  images: string[];
  createdAt: Date;
  userId: string;
}

export const categories = [
  "Elektronik",
  "Furniture",
  "Kendaraan",
  "Pakaian",
  "Buku",
  "Hobi",
  "Makanan",
  "Minuman",
  "Lainnya"
] as const;

export type Category = typeof categories[number];

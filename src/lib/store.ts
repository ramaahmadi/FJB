"use client";

import { create } from "zustand";
import { Item } from "@/types/item";

interface ItemStore {
  items: Item[];
  addItem: (item: Item) => void;
  deleteItem: (id: string) => void;
  updateItem: (id: string, updatedItem: Partial<Item>) => void;
  getItem: (id: string) => Item | undefined;
}

// Sample initial data
const initialItems: Item[] = [
  {
    id: "1",
    title: "Sofa Ruang Tamu",
    description: "Sofa 3 seater kondisi masih bagus, jarang dipakai. Warna abu-abu.",
    price: 2500000,
    category: "Furniture",
    location: "Cluster A No. 12",
    seller: "Budi Santoso",
    phone: "081234567890",
    images: [],
    createdAt: new Date("2024-01-15"),
    userId: "sample-user-1",
  },
  {
    id: "2",
    title: "Sepeda Gunung",
    description: "Sepeda gunung merk Polygon, ukuran 26, kondisi 90% baru.",
    price: 3500000,
    category: "Kendaraan",
    location: "Cluster B No. 5",
    seller: "Ahmad Wijaya",
    phone: "081234567891",
    images: [],
    createdAt: new Date("2024-01-14"),
    userId: "sample-user-2",
  },
  {
    id: "3",
    title: "Kulkas 2 Pintu",
    description: "Kulkas Sharp 2 pintu, masih berfungsi normal, kapasitas 200 liter.",
    price: 2000000,
    category: "Elektronik",
    location: "Cluster C No. 8",
    seller: "Siti Rahayu",
    phone: "081234567892",
    images: [],
    createdAt: new Date("2024-01-13"),
    userId: "sample-user-3",
  },
  {
    id: "4",
    title: "Lemari Pakaian 3 Pintu",
    description: "Lemari pakaian kayu jati, 3 pintu, kondisi masih sangat baik.",
    price: 1800000,
    category: "Furniture",
    location: "Cluster A No. 23",
    seller: "Dewi Lestari",
    phone: "081234567893",
    images: [],
    createdAt: new Date("2024-01-12"),
    userId: "sample-user-4",
  },
  {
    id: "5",
    title: "TV LED 32 Inch",
    description: "TV LG LED 32 inch, HD ready, remote lengkap.",
    price: 2200000,
    category: "Elektronik",
    location: "Cluster D No. 15",
    seller: "Rudi Hartono",
    phone: "081234567894",
    images: [],
    createdAt: new Date("2024-01-11"),
    userId: "sample-user-5",
  },
  {
    id: "6",
    title: "Motor Honda Beat",
    description: "Motor Honda Beat 2021, pajak hidup, kondisi terawat.",
    price: 12000000,
    category: "Kendaraan",
    location: "Cluster B No. 17",
    seller: "Eko Prasetyo",
    phone: "081234567895",
    images: [],
    createdAt: new Date("2024-01-10"),
    userId: "sample-user-6",
  },
];

export const useItemStore = create<ItemStore>((set, get) => ({
  items: initialItems,
  addItem: (item) => set((state) => ({ items: [item, ...state.items] })),
  deleteItem: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
  updateItem: (id, updatedItem) => set((state) => ({
    items: state.items.map((item) => item.id === id ? { ...item, ...updatedItem } : item),
  })),
  getItem: (id) => get().items.find((item) => item.id === id),
}));

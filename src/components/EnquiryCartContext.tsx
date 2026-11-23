"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { ProductStatus } from "@/data/products";

export interface EnquiryItem {
  slug: string;
  name: string;
  category: string;
  status: ProductStatus;
  image: string;
}

interface EnquiryCartContextValue {
  items: EnquiryItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleItem: (item: EnquiryItem) => void;
  removeItem: (slug: string) => void;
  clearItems: () => void;
  hasItem: (slug: string) => boolean;
}

const STORAGE_KEY = "bamboostic_enquiry_list";

const EnquiryCartContext = createContext<EnquiryCartContextValue | null>(null);

export function EnquiryCartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<EnquiryItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items, hydrated]);

  const toggleItem = (item: EnquiryItem) => {
    setItems((prev) =>
      prev.some((existing) => existing.slug === item.slug)
        ? prev.filter((existing) => existing.slug !== item.slug)
        : [...prev, item]
    );
  };

  const removeItem = (slug: string) => {
    setItems((prev) => prev.filter((item) => item.slug !== slug));
  };

  const clearItems = () => {
    setItems([]);
  };

  const hasItem = (slug: string) => items.some((item) => item.slug === slug);

  return (
    <EnquiryCartContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        toggleItem,
        removeItem,
        clearItems,
        hasItem,
      }}
    >
      {children}
    </EnquiryCartContext.Provider>
  );
}

export function useEnquiryCart() {
  const ctx = useContext(EnquiryCartContext);
  if (!ctx) {
    throw new Error("useEnquiryCart must be used within EnquiryCartProvider");
  }
  return ctx;
}

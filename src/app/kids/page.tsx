import type { Metadata } from "next";
import { CategoryPage } from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Kids Collection — SAI MANASA KIDS",
  description:
    "Playful elegance for little ones — festive wear, casual sets, and everything in between. Explore the Kids collection at SAI MANASA KIDS.",
};

export default function KidsPage() {
  return <CategoryPage categorySlug="kids" />;
}

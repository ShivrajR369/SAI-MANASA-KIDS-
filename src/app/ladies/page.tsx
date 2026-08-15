import type { Metadata } from "next";
import { CategoryPage } from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Ladies Collection — SAI MANASA KIDS",
  description:
    "From boardroom to banquet — refined silhouettes for the modern woman. Explore the Ladies collection at SAI MANASA KIDS.",
};

export default function LadiesPage() {
  return <CategoryPage categorySlug="ladies" />;
}

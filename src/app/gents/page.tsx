import type { Metadata } from "next";
import { CategoryPage } from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Gents Collection — SAI MANASA KIDS",
  description:
    "Understated sophistication — tailored essentials and statement pieces for men. Explore the Gents collection at SAI MANASA KIDS.",
};

export default function GentsPage() {
  return <CategoryPage categorySlug="gents" />;
}

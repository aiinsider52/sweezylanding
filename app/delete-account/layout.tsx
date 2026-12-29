import type { Metadata } from "next";
import { BASE_URL } from "../../lib/alternates";

export const metadata: Metadata = {
  title: "Delete your Sweezy account",
  description: "How to delete your Sweezy account and its data, in the app or by email, and what stays afterwards.",
  alternates: { canonical: `${BASE_URL}/delete-account` },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

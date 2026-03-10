import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin",
  description: "Private admin area for managing Salt & Sage recipes.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}

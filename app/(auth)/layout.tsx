import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Luminary — Auth",
};

// Login & register are full-page split layouts — layout is a transparent wrapper
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import { redirect } from "next/navigation";

// Root "/" — go to login first
export default function RootPage() {
  redirect("/login");
}

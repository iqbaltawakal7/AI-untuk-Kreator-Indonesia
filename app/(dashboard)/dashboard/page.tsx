import { DashboardContent } from "./DashboardContent";

// No auth required — app runs fully local with Ollama
export default function DashboardPage() {
  return <DashboardContent userName="" />;
}

import { Footer } from "@/components/ui/Footer";
import { Navbar } from "@/components/ui/Navbar";
import NotFound from "@/views/not-found";

export default function AppNotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <NotFound />
      </main>
      <Footer />
    </div>
  );
}

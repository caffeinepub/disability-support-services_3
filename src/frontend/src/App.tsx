import { Toaster } from "@/components/ui/sonner";
import { useEffect, useRef, useState } from "react";
import Footer from "./components/Footer";
import Navigation from "./components/Navigation";
import AboutPage from "./pages/AboutPage";
import AdminPage from "./pages/AdminPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";

type Page = "home" | "services" | "about" | "contact" | "admin";

function getPage(hash: string): Page {
  if (hash === "#/admin" || hash.startsWith("#/admin/")) return "admin";
  if (hash === "#/services") return "services";
  if (hash === "#/about") return "about";
  if (hash === "#/contact") return "contact";
  return "home";
}

function Router() {
  const [page, setPage] = useState<Page>(() => getPage(window.location.hash));
  const prevPage = useRef(page);

  useEffect(() => {
    const handler = () => {
      const next = getPage(window.location.hash);
      setPage(next);
      if (next !== prevPage.current) {
        prevPage.current = next;
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  if (page === "admin") return <AdminPage />;

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main id="main-content" className="flex-1">
        {page === "services" && <ServicesPage />}
        {page === "about" && <AboutPage />}
        {page === "contact" && <ContactPage />}
        {page === "home" && <HomePage />}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <>
      <Router />
      <Toaster richColors position="top-right" />
    </>
  );
}

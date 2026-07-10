import { Outlet } from "react-router-dom";
import Nav from "./Nav";
import Footer from "@/components/footer/Footer";

export default function Layout() {
  return (
    <div className="min-h-screen bg-ink text-bone overflow-x-hidden">
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

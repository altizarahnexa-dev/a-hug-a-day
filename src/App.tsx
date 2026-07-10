import { Routes, Route } from "react-router-dom";
import { useLenis } from "@/hooks/useLenis";
import Layout from "@/components/layout/Layout";
import Home from "@/pages/Home";
import Collection from "@/pages/Collection";
import NotFound from "@/pages/NotFound";

export default function App() {
  useLenis();
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

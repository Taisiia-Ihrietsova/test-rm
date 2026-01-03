import Header from "./components/Header";
import Footer from "./components/Footer";
import Router from "./router/Router";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-6">
          <Router />
        </div>
      </main>

      <Footer />
    </div>
  );
}
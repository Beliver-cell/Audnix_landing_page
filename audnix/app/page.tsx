import Navbar from "../components/navbar";

export default function Home() {
  return (
    <main
      id="home"
      className="min-h-screen bg-[radial-gradient(circle_at_top_right,_rgba(186,230,253,0.75),_transparent_32%),linear-gradient(135deg,#ffffff_0%,#f0f9ff_100%)] text-sky-950"
    >
      <Navbar />
    </main>
  );
}

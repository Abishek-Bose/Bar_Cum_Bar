import Nav from "@/components/Nav";
import ReserveCTA from "@/components/ReserveCTA";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import TheBar from "@/components/TheBar";
import Experience from "@/components/Experience";
import StatsBar from "@/components/StatsBar";
import Reservation from "@/components/Reservation";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Menu />
        <TheBar />
        <Experience />
        <StatsBar />
        <Reservation />
      </main>
      <ReserveCTA />
    </>
  );
}

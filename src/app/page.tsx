import Header from "@/components/home/Header/header";
import WhyUsSection from "@/components/home/Why-US/whyussection";
import PlaySection from "@/components/home/Play Section/play";
import WhatTheySaid from "@/components/home/What They Said/said";
import StartyourJourney from "@/components/home/Start your journey/start";
import Sponser from "@/components/home/Sponsers/sponser";
import Footer from "@/components/home/footer/footer";
import Navbar from "@/components/home/Navbar/navbar";



export default function Home() {
  return (
    <>
      <Navbar />
      <Header />
      <WhyUsSection />
      <PlaySection />
      <WhatTheySaid />
      <StartyourJourney />
      <Sponser />
      <Footer />
    </>
  );
}

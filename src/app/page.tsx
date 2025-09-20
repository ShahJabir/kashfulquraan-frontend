import Features from "@/components/Features";
import Hero from "@/components/Hero";
import MessageSection from "@/components/MessageSection";
import Calendar from "@/components/Calendar";
import Courses from "@/components/Courses";
import Committee from "@/components/Committee";
import ContactUs from "@/components/ContactUs";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <MessageSection />
      <Courses />
      <Committee />
      <Calendar />
      <ContactUs />
    </>
  );
}

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/ExpertiseSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/MilestonesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kavipriya",
  url: "https://kavipriya.in",
  image: "https://kavipriya.in/images/profile.jpg",
  jobTitle: "Full Stack Developer",
  description:
    "Final-year Computer Science and Engineering student and Full Stack Developer experienced in MERN stack, TypeScript, Python (FastAPI), RESTful APIs, and AI-integrated solutions.",
  email: "mailto:kavipriyamagalingam@gmail.com",
  telephone: "+919566777090",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Arcot, Ranipet",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "C. Abdul Hakeem College of Engineering and Technology",
  },
  knowsAbout: [
    "JavaScript",
    "TypeScript",
    "Python",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "FastAPI",
    "MongoDB",
    "PostgreSQL",
    "AWS",
    "Gemini API",
    "OpenAI API",
  ],
  sameAs: [
    "https://www.linkedin.com/in/kavipriya-magalingam/",
    "https://github.com/krithi30011996",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

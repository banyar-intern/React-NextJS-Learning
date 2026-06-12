import Hero from "../components/Hero";
import SkillCard from "../components/SkillCard";
export default function Home() {
  return (
    <div>
      <Hero />
      <SkillCard name="HTML" />
      <SkillCard name="CSS" />
      <SkillCard name="JavaScript" />
      <SkillCard name="React" />
      <SkillCard name="Next.js" />
    </div>
  );
}

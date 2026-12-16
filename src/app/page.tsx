import { getEnabledSections } from "@/lib/sections";

export default function HomePage() {
  const sections = getEnabledSections();

  return (
    <main>
      {sections.map(({ config, Component }) => (
        <Component key={config.id} />
      ))}
    </main>
  );
}

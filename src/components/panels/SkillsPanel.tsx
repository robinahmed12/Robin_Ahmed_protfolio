import TechIcon from "@/components/TechIcon";

export default function SkillsPanel({
  id,
  title,
  description,
  skills,
}: {
  id: string;
  title: string;
  description: string;
  skills: Record<string, string[]>;
}) {
  const headingId = `${id}-heading`;

  return (
    <section className="section wrap split-section toolkit-section" id={id} aria-labelledby={headingId}>
      <div>
        <h2 id={headingId}>{title}<span>.</span></h2>
        <p className="section-note">{description}</p>
      </div>
      <dl className="toolkit">
        {Object.entries(skills).map(([category, list]) => (
          <div key={category}>
            <dt>{category}</dt>
            <dd>
              <ul className="toolkit-items" role="list">
                {list.map((skill) => (
                  <li key={skill}>
                    <TechIcon skill={skill} />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

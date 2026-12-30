import type { Project } from "@/content/site";
import { Button } from "@/components/Layout";
import Image from "next/image";

function hostOf(project: Project) {
  const live = project.links.find((l) => l.href.startsWith("http"));
  if (!live) return project.slug;
  return new URL(live.href).host.replace(/^www\./, "");
}

function Browser({
  project,
  sizes,
}: {
  project: Project;
  sizes: string;
}) {
  if (!project.shot) return null;
  return (
    <div className="browser">
      <div className="browser-bar" aria-hidden="true">
        <span className="browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-url">{hostOf(project)}</span>
      </div>
      <div className="browser-view">
        <Image
          className={project.shot.wide ? "shot shot-wide" : "shot"}
          src={project.shot.src}
          alt={project.shot.alt}
          width={1600}
          height={533}
          sizes={sizes}
        />
      </div>
    </div>
  );
}

function Meta({ project, index }: { project: Project; index: number }) {
  return (
    <div className="project-meta">
      <span className="project-index">
        {String(index + 1).padStart(2, "0")}
      </span>
      {project.status ? (
        <span className="status">
          <span className="status-dot" aria-hidden="true" />
          {project.status}
        </span>
      ) : (
        <span className="status status-oss">open source</span>
      )}
    </div>
  );
}

function Links({ project }: { project: Project }) {
  const [primary, ...rest] = project.links;
  return (
    <div className="project-links">
      {primary && (
        <Button href={primary.href} variant="solid">
          {primary.label}
        </Button>
      )}
      {rest.map((l) => (
        <Button key={l.label} href={l.href}>
          {l.label.replace(/\s*→$/, "")}
        </Button>
      ))}
    </div>
  );
}

function Note({ project }: { project: Project }) {
  return (
    <div className="caveat">
      <p className="caveat-label">
        <span className="caveat-dot" aria-hidden="true" />
        {project.note.label}
      </p>
      <p>{project.note.body}</p>
    </div>
  );
}

function Stack({ project }: { project: Project }) {
  return (
    <ul className="tags" aria-label="Stack">
      {project.stack.map((s) => (
        <li key={s} className="tag">
          {s}
        </li>
      ))}
    </ul>
  );
}

function Verification({ v }: { v: NonNullable<Project["verification"]> }) {
  const groups = [
    {
      key: "automated",
      title: "Proven by axe re-scan",
      sub: "automated",
      items: v.automated,
    },
    {
      key: "judgment",
      title: "Needs human judgment",
      sub: "not automated",
      items: v.judgment,
    },
  ];
  return (
    <div className="verify">
      {groups.map((g) => (
        <div key={g.key} className={`verify-group verify-${g.key}`}>
          <p className="verify-title">
            {g.title}
            <span>{g.sub}</span>
          </p>
          <dl>
            {g.items.map((f) => (
              <div key={f.label} className="verify-row">
                <dt>{f.label}</dt>
                <dd className="verify-value">{f.value}</dd>
                <dd className="verify-detail">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className="project reveal">
      <Browser project={project} sizes="(min-width: 72rem) 70rem, 100vw" />

      <div className="project-body">
        <div>
          <Meta project={project} index={index} />
          <h3 className="project-title">{project.title}</h3>
          <p className="project-blurb">{project.blurb}</p>

          <p className="project-kicker">problem</p>
          <p className="project-para project-problem">{project.problem}</p>

          {project.metric && (
            <div className="metric metric-inline">
              <p className="metric-value">{project.metric.value}</p>
              <p className="metric-label">{project.metric.label}</p>
            </div>
          )}

          <p className="project-kicker">decisions</p>
          <ul className="decisions">
            {project.decisions.map((d) => (
              <li key={d.slice(0, 32)}>{d}</li>
            ))}
          </ul>

          {project.verification && (
            <Verification v={project.verification} />
          )}

          <Links project={project} />
        </div>

        <aside className="project-side">
          {project.metric && (
            <div className="metric metric-side">
              <p className="metric-value">{project.metric.value}</p>
              <p className="metric-label">{project.metric.label}</p>
            </div>
          )}
          <p className="kicker">stack</p>
          <Stack project={project} />
          <Note project={project} />
        </aside>
      </div>
    </article>
  );
}

export function CompactProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className="project project-compact reveal">
      <Browser
        project={project}
        sizes="(min-width: 64rem) 22rem, (min-width: 40rem) 50vw, 100vw"
      />
      <div className="compact-body">
        <Meta project={project} index={index} />
        <h3 className="project-title">{project.title}</h3>
        <p className="project-para">{project.problem}</p>
        {project.metric && (
          <p className="compact-metric">
            <strong>{project.metric.value}</strong> {project.metric.label}
          </p>
        )}
        <ul className="decisions">
          {project.decisions.map((d) => (
            <li key={d.slice(0, 32)}>{d}</li>
          ))}
        </ul>
        <Stack project={project} />
        <Note project={project} />
        <Links project={project} />
      </div>
    </article>
  );
}

import type { Project } from "~/content";

export function WorkRow(props: {
  project: Project;
  index: number;
}) {
  const { project, index } = props;

  return (
    <article className="row reveal grid gap-6 border-t border-line py-9 sm:py-10 md:grid-cols-12 md:gap-10 lg:py-12">
      <div className="md:col-span-5">
        <div className="flex items-baseline justify-between gap-4 md:justify-start md:gap-6">
          <span className="ordinal">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="ordinal">{project.period}</span>
        </div>
        <h3 className="mt-4 text-2xl leading-[1.1] font-extrabold tracking-tight text-orange-50 sm:text-3xl">
          {project.client}
        </h3>
        <p className="mt-2 text-sm font-medium text-orange-200/75">
          {project.role}
        </p>
      </div>

      <div className="md:col-span-7">
        <p className="text-base leading-relaxed text-orange-50/70 sm:text-lg">
          {project.description}
        </p>

        <ul className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          {project.tags.map((tag, i) => (
            <li
              key={tag}
              className="flex items-center gap-2.5 text-xs tracking-wide text-orange-100/45"
            >
              {tag}
              {i < project.tags.length - 1 && (
                <span aria-hidden="true" className="opacity-50">
                  ·
                </span>
              )}
            </li>
          ))}
        </ul>

        {project.links.length > 0 && (
          <ul className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group/link inline-flex items-baseline gap-1.5 border-b border-line-strong pb-0.5 text-sm font-medium text-orange-100/80 transition-colors hover:border-ember hover:text-orange-100"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="text-[0.7em] transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  >
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

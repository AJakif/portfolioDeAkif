import './UpcomingList.css';

/* Small line icons for known services; anything else gets a dot. */
const SERVICE_ICONS = {
  'Website build': <path d="M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16" />,
  Domain: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
    </>
  ),
  Hosting: <path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 8.5 4.75 4.75 0 0 1 17.5 18Z" />,
  SEO: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </>
  ),
};

/**
 * ServiceStrip — what you provided: a divider, then one row of services,
 * each with a small icon. To give a new service an icon, add it to
 * SERVICE_ICONS above (24×24 line drawing).
 */
function ServiceStrip({ items }) {
  return (
    <ul className="upcoming-list__services" aria-label="Services">
      {items.map((item) => (
        <li key={item}>
          <svg className="upcoming-list__icon" viewBox="0 0 24 24" aria-hidden="true">
            {SERVICE_ICONS[item] || <circle cx="12" cy="12" r="3" />}
          </svg>
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * UpcomingList — small cards for projects that don't have a story page yet.
 * Just a name and a short description, with an optional outbound link.
 * Pass `solid` for finished work (e.g. freelance) — a solid border instead of dashed.
 */
export default function UpcomingList({ projects, solid = false }) {
  return (
    <ul className={solid ? 'upcoming-list upcoming-list--solid' : 'upcoming-list'}>
      {projects.map((project) => {
        const card = (
          <>
            {project.glance && (
              <img
                className="upcoming-list__glance"
                src={`${import.meta.env.BASE_URL}${project.glance.file}`}
                alt={project.glance.alt}
                width="640"
                height="400"
                loading="lazy"
              />
            )}
            {/* The head sits beside the glance; everything below uses the full width. */}
            <div className="upcoming-list__head">
              {project.category && <small className="upcoming-list__category">{project.category}</small>}
              <b className="upcoming-list__name">{project.name}</b>
            </div>
            <p className="upcoming-list__description">{project.description}</p>
            {project.services && <ServiceStrip items={project.services} />}
          </>
        );

        return (
          <li key={project.name} className={project.glance ? 'upcoming-list__item--glance' : undefined}>
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="upcoming-list__card"
              >
                {card}
              </a>
            ) : (
              <div className="upcoming-list__card">{card}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

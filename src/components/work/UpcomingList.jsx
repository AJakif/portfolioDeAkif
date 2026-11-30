import './UpcomingList.css';

/**
 * UpcomingList — small cards for projects that don't have a story page yet.
 * Just a name and a short description, with an optional outbound link.
 */
export default function UpcomingList({ projects }) {
  return (
    <ul className="upcoming-list">
      {projects.map((project) => {
        const card = (
          <>
            <b className="upcoming-list__name">{project.name}</b>
            <p className="upcoming-list__description">{project.description}</p>
          </>
        );

        return (
          <li key={project.name}>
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

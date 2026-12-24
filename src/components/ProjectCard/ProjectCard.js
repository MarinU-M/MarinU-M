import "./project-card.css";

function ProjectCard({ item, onSelectedCard }) {
  return (
    <li
      className="project-card__list-item"
      onClick={() => onSelectedCard(item)}
    >
      <span className="project-card__tape"></span>
      <img
        className="project-card__screenshot"
        src={item.img}
        alt="Project screenshot"
      />
      <h3 className="project-card__title">{item.title}</h3>
      {item.archived && <span className="project-card__archived">Archived</span>}
    </li>
  );
}

export default ProjectCard;

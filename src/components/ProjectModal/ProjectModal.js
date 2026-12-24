import "./project-modal.css";
import GeneralModal from "../GeneralModal/GeneralModal";

function ProjectModal({ selectedCard, onClose }) {
  return (
    <GeneralModal
      name="project-detail"
      onClose={onClose}
      title={selectedCard.title}
    >
      {selectedCard.url ? (
        <a
          className="project-modal__link"
          href={selectedCard.url}
          target="_blank"
          rel="noreferrer"
        >
          <img
            className="project-modal__screenshot"
            src={selectedCard.img}
            alt="Project screenshot"
          />
        </a>
      ) : (
        <img
          className="project-modal__screenshot"
          src={selectedCard.img}
          alt="Project screenshot"
        />
      )}
      <p className="project-modal__description">
        <span>Tools: {selectedCard.tech}</span>
        <span>For: {selectedCard.for}</span>
        {selectedCard.archived && (
          <span className="project-modal__archived">
            Archived: the source code is no longer public
          </span>
        )}
      </p>
    </GeneralModal>
  );
}

export default ProjectModal;

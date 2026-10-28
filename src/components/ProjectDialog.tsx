export default function ProjectDialog() {
  return (
    <dialog
      className="project-dialog"
      id="project-dialog"
      aria-labelledby="project-dialog-title"
    >
      <button
        className="dialog-close"
        data-close-dialog
        aria-label="Close project details"
      >
        <svg>
          <use href="#i-close" />
        </svg>
      </button>
      <div className="project-dialog-body" id="project-dialog-body" />
    </dialog>
  );
}

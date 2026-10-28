export default function WorkflowDialog() {
  return (
    <dialog
      className="workflow-dialog"
      id="workflow-dialog"
      aria-labelledby="ai-title"
    >
      <button
        className="dialog-close"
        data-close-dialog
        aria-label="Close AI demo"
      >
        <svg>
          <use href="#i-close" />
        </svg>
      </button>
      <div className="ai-panel">
        <div className="ai-copy">
          <p className="eyebrow">CONNECTED INTELLIGENCE</p>
          <h2 id="ai-title">
            LESS BUSYWORK.
            <br />
            <span>MORE POSSIBILITY.</span>
          </h2>
          <p>
            Explore a simple workflow, from the first request to a useful next
            step.
          </p>
          <div
            className="workflow-options"
            role="group"
            aria-label="Choose an automation demonstration"
          >
            <button
              className="active"
              data-workflow="inquiry"
              aria-pressed="true"
            >
              Website inquiry
            </button>
            <button data-workflow="voice" aria-pressed="false">
              Voice handoff
            </button>
            <button data-workflow="task" aria-pressed="false">
              Team task
            </button>
          </div>
          <button className="button" id="run-demo">
            <svg>
              <use href="#i-play" />
            </svg>{" "}
            Run the demo{" "}
            <svg>
              <use href="#i-arrow" />
            </svg>
          </button>
          <span className="demo-disclaimer">
            Interactive illustration · no live data or calls
          </span>
        </div>
        <div className="workflow-visual" id="workflow-visual">
          <div className="workflow-topline">
            <span>WORKFLOW PLAYGROUND</span>
            <span className="workflow-status" aria-live="polite">
              Ready when you are
            </span>
          </div>
          <div className="flow-node">
            <span className="flow-icon">
              <svg>
                <use href="#i-mail" />
              </svg>
            </span>
            <div>
              <small>01 / RECEIVE</small>
              <h3 id="flow-input">A new website inquiry</h3>
              <p id="flow-input-sub">The beginning of a conversation.</p>
            </div>
            <span className="node-check">
              <svg>
                <use href="#i-check" />
              </svg>
            </span>
          </div>
          <div className="flow-connector" />
          <div className="flow-node">
            <span className="flow-icon">
              <svg>
                <use href="#i-spark" />
              </svg>
            </span>
            <div>
              <small>02 / UNDERSTAND</small>
              <h3 id="flow-middle">Find the useful details</h3>
              <p id="flow-middle-sub">
                Organize the request into a clear brief.
              </p>
            </div>
            <span className="node-check">
              <svg>
                <use href="#i-check" />
              </svg>
            </span>
          </div>
          <div className="flow-connector" />
          <div className="flow-node">
            <span className="flow-icon">
              <svg>
                <use href="#i-check" />
              </svg>
            </span>
            <div>
              <small>03 / CONNECT</small>
              <h3 id="flow-output">Ready for your team</h3>
              <p id="flow-output-sub">A clear next step, in the right hands.</p>
            </div>
            <span className="node-check">
              <svg>
                <use href="#i-check" />
              </svg>
            </span>
          </div>
          <p className="flow-result" aria-live="polite">
            Choose a workflow and see how it connects.
          </p>
        </div>
      </div>
    </dialog>
  );
}

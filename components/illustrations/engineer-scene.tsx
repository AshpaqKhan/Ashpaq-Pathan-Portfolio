export function EngineerScene() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="scene-canvas">
        <div className="scene-orbit orbit-one" />
        <div className="scene-orbit orbit-two" />
        <div className="scene-cloud cloud-left">
          <i />
          <i />
          <i />
        </div>
        <div className="scene-cloud cloud-right">
          <i />
          <i />
          <i />
        </div>
        <div className="scene-sun" />
        <div className="scene-platform">
          <div className="platform-top" />
          <div className="platform-side" />
        </div>
        <div className="terminal-card">
          <div className="terminal-head">
            <span />
            <span />
            <span />
            <b>cloud-lab</b>
          </div>
          <div className="terminal-lines">
            <p>
              <em>$</em> terraform apply
            </p>
            <p className="terminal-muted">Plan: 3 to add, 0 to change</p>
            <p>
              <strong>✓</strong> infrastructure ready
            </p>
            <p>
              <em>$</em> deploy --production
            </p>
            <p className="terminal-glow">● deployment successful</p>
          </div>
        </div>
        <div className="engineer">
          <div className="engineer-shadow" />
          <div className="leg leg-left" />
          <div className="leg leg-right" />
          <div className="body">
            <span className="hoodie-line" />
          </div>
          <div className="neck" />
          <div className="head">
            <div className="hair" />
            <div className="face">
              <i />
              <i />
              <b />
            </div>
          </div>
          <div className="arm arm-left" />
          <div className="arm arm-right" />
          <div className="laptop">
            <div className="laptop-mark">{"</>"}</div>
          </div>
        </div>
        <div className="float-chip chip-aws">
          <b>☁</b>
          <span>AWS</span>
        </div>
        <div className="float-chip chip-code">
          <b>{"{ }"}</b>
          <span>BUILD</span>
        </div>
        <div className="float-chip chip-ai">
          <b>✳</b>
          <span>AI</span>
        </div>
        <div className="scene-stars">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}

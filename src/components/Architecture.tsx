export function Architecture() {
  return (
    <figure className="arch">
      <div className="arch-flow">
        <div className="arch-col">
          <h4>Clients</h4>
          <ul>
            <li>VS Code extension</li>
            <li>Any MCP client over HTTP</li>
          </ul>
        </div>
        <div className="arch-arrow" aria-hidden="true" />
        <div className="arch-col arch-core">
          <h4>ReasonMCP server, ASP.NET Core</h4>
          <ul>
            <li>
              <strong>Agents</strong> Each has its own list of allowed tools
            </li>
            <li>
              <strong>Search</strong> Separate code, document and reference stores
            </li>
            <li>
              <strong>Ingestion</strong> Roslyn chunking and a queue that survives crashes
            </li>
          </ul>
          <p>Folder sandbox and emergency stop</p>
        </div>
        <div className="arch-arrow" aria-hidden="true" />
        <div className="arch-col">
          <h4>Local resources</h4>
          <ul>
            <li>Ollama for chat and embeddings</li>
            <li>SQLite with sqlite-vec</li>
          </ul>
        </div>
      </div>
      <figcaption>Everything in this diagram runs on one Windows machine.</figcaption>
    </figure>
  )
}

import { Architecture } from './components/Architecture.tsx'
import { IguanaEye } from './components/IguanaEye.tsx'
import { jobs, links, projects, skills } from './content.ts'

function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="site-header wrap">
        <a className="brand" href="#top">
          Iguana Den Studios
        </a>
        <nav aria-label="Main">
          <a href="#reason">ReasonMCP</a>
          <a href="#work">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero wrap" id="top">
          <div className="hero-text">
            <p className="who">David Waidmann, Enterprise AI Architect</p>
            <h1>Enterprise{'\u00a0'}C# for AI that has to behave.</h1>
            <p className="lead">
              I design .NET platforms that put AI to work inside firm limits: typed, tested and
              under your control. More than 15 years in software, from airlines to national labs.
            </p>
            <p className="open-to">Open to full-time and contract roles.</p>
            <div className="actions">
              <a className="button primary" href={links.email}>
                Email David
              </a>
              <a className="button" href={links.linkedin}>
                LinkedIn
              </a>
              <a className="button" href={links.github}>
                GitHub
              </a>
            </div>
          </div>
          <IguanaEye />
        </section>

        <section className="reason" id="reason">
          <div className="wrap">
            <h2>ReasonMCP</h2>
            <p className="lead">
              An open-source demonstration of what C# and AI can do together: a Model Context
              Protocol server that gives coding assistants real knowledge of a codebase, using
              models that run on your own machine.
            </p>

            <Architecture />

            <div className="decisions">
              <div>
                <h3>Local by design</h3>
                <p>
                  Chat and embeddings both go to Ollama on the same machine. Source code never has
                  to leave it, and there is no cloud subscription to pay for.
                </p>
              </div>
              <div>
                <h3>Code is read as code</h3>
                <p>
                  Roslyn splits C# along its syntax tree, so search returns whole methods and types
                  instead of arbitrary slices of text.
                </p>
              </div>
              <div>
                <h3>Limits live outside the model</h3>
                <p>
                  Each agent gets a fixed list of tools, and file access is sandboxed to approved
                  folders. A prompt can’t talk its way past either.
                </p>
              </div>
            </div>

            <p className="aside">
              The name comes from <cite>Snow Crash</cite>, where Reason is the argument you reach
              for when all the others have failed.
            </p>
            <a className="button primary" href={links.reason}>
              Read the code
            </a>
          </div>
        </section>

        <section className="wrap" id="work">
          <h2>More projects</h2>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <p className="stack">{p.stack}</p>
                <p className="project-links">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href}>
                      {l.label}
                    </a>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap" id="experience">
          <h2>Experience</h2>
          <ol className="jobs">
            {jobs.map((j) => (
              <li key={j.company}>
                <p className="dates">{j.dates}</p>
                <div>
                  <h3>{j.company}</h3>
                  <p className="role">{j.role}</p>
                  <ul>
                    {j.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <h2 id="skills">Skills</h2>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.area}>
                <dt>{s.area}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="wrap about" id="about">
          <h2>Why “Iguana Den”?</h2>
          <p>
            I used to keep a breeding pair of <i lang="la">Cyclura cornuta</i>, the rhinoceros
            iguana. He was Rocky, because he was a rock iguana. She was Fluffy, because she was
            not.
          </p>
          <p>The studio is named for them, and the eye at the top of this page is theirs.</p>
        </section>
      </main>

      <footer className="wrap">
        <p>Hiring for enterprise .NET or AI architecture, full-time or contract? I’d like to hear about it.</p>
        <div className="actions">
          <a className="button primary" href={links.email}>
            Email David
          </a>
          <a className="button" href={links.linkedin}>
            LinkedIn
          </a>
        </div>
        <p className="fine">Iguana Den Studios, Santa Fe, New Mexico</p>
      </footer>
    </>
  )
}

export default App

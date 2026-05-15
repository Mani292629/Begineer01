import ConceptBadge from "../components/common/ConceptBadge";

const About = () => {
  // Concept #9: Environment Variables Setup
  const appName = import.meta.env.VITE_APP_NAME;
  const appVersion = import.meta.env.VITE_APP_VERSION;
  const appAuthor = import.meta.env.VITE_APP_AUTHOR;
  const appDesc = import.meta.env.VITE_APP_DESCRIPTION;

  return (
    <div className="page-layout">
      <div className="container">
        <header className="page-header">
          <div className="flex justify-center mb-md">
            <div className="concept-badge-group">
              <ConceptBadge concept="env" label="Environment Variables" />
              <ConceptBadge concept="setup" label="Project Setup" />
            </div>
          </div>
          <h1 className="page-title">Project Overview</h1>
          <p className="page-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
            System configuration and architectural decisions that drive the application.
          </p>
        </header>

        <section className="section">
          <div className="card card--elevated">
            <h2 className="section__title mb-md">System Configuration</h2>
            <p className="mb-lg">
              This project uses Vite's built-in support for environment variables.
              Values are loaded from <code>.env</code> file.
            </p>

            <div className="info-grid mt-lg">
              <div className="info-item">
                <div className="info-item__label">App Name</div>
                <div className="info-item__value">{appName}</div>
              </div>
              <div className="info-item">
                <div className="info-item__label">Version</div>
                <div className="info-item__value">v{appVersion}</div>
              </div>
              <div className="info-item">
                <div className="info-item__label">Author</div>
                <div className="info-item__value">{appAuthor}</div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <h2 className="section__title mb-md">Architecture Description</h2>
          <p>
            {appDesc || "This application is built with a modern React + TypeScript foundation, emphasizing clean component separation and type safety."}
          </p>
          <div className="divider"></div>
          <p>
            The project follows a modular structure where UI components, common layouts, and pages are organized into dedicated directories. This ensures scalability and maintainability as the application grows.
          </p>
        </section>
      </div>
    </div>
  );
};

export default About;
function Projects() {
  const projects = [
    {
      title: 'Project One',
      description:
        'A brief description of your project goes here. Explain the problem and your solution.',
      links: { demo: '#', code: '#' },
    },
    {
      title: 'Project Two',
      description:
        'Highlight what makes this project interesting. Mention your role and tech used.',
      links: { demo: '#', code: '#' },
    },
    {
      title: 'Project Three',
      description:
        'Focus on the impact or metrics achieved if possible. Keep it concise.',
      links: { demo: '#', code: '#' },
    },
  ]

  return (
    <div className="container">
      <h2 className="section-title">Projects</h2>
      <p className="section-subtitle">Selected work</p>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="links">
              <a className="btn primary" href={project.links.demo} target="_blank" rel="noreferrer">Demo</a>
              <a className="btn" href={project.links.code} target="_blank" rel="noreferrer">Code</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Projects




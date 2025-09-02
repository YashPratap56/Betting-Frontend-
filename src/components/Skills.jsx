function Skills() {
  const skills = [
    'JavaScript',
    'TypeScript',
    'React',
    'Vite',
    'HTML5',
    'CSS3',
    'Tailwind',
    'Node.js',
    'Git',
    'REST APIs',
  ]

  return (
    <div className="container">
      <h2 className="section-title">Skills</h2>
      <p className="section-subtitle">Tools and technologies I use</p>
      <div className="skills-list">
        {skills.map((skill) => (
          <span className="skill" key={skill}>{skill}</span>
        ))}
      </div>
    </div>
  )
}

export default Skills




import AboutPanel from './panels/AboutPanel'
import ContactPanel from './panels/ContactPanel'
import ExperiencePanel from './panels/ExperiencePanel'
import ProjectsPanel from './panels/ProjectsPanel'
import SkillsPanel from './panels/SkillsPanel'

// Map blade ids to their content. Blades without one get a placeholder.
const panels = {
  about: AboutPanel,
  projects: ProjectsPanel,
  experience: ExperiencePanel,
  skills: SkillsPanel,
  contact: ContactPanel,
}

// `param` is the optional part of the URL after the blade, e.g. "rei" in #projects/rei
export default function Panel({ blade, isOpen, param }) {
  const Content = panels[blade.id]
  return Content
    ? <Content isOpen={isOpen} param={param} />
    : <p className="placeholder">Content for {blade.title} goes here.</p>
}

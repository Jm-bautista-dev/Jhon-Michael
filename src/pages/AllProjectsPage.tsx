import { allProjects } from '../data/profile'
import { ListPageShell } from '../components/layout/ListPageShell'
import { ProjectsGallery } from '../components/projects/ProjectsGallery'

export function AllProjectsPage() {
  return (
    <ListPageShell title="All Projects">
      <ProjectsGallery projects={allProjects} columns={2} />
    </ListPageShell>
  )
}

import { allSkillCategories } from '../data/profile'
import { ListPageShell } from '../components/layout/ListPageShell'
import { TechnicalStackShowcase } from '../components/profile/TechnicalStackShowcase'

export function AllTechStackPage() {
  return (
    <ListPageShell title="Technical Stack">
      <TechnicalStackShowcase categories={allSkillCategories} />
    </ListPageShell>
  )
}

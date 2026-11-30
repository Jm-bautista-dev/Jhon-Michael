import { certifications } from '../data/certifications'
import { CertificationsGallery } from '../components/certifications/CertificationsGallery'
import { ListPageShell } from '../components/layout/ListPageShell'

export function AllCertificationsPage() {
  return (
    <ListPageShell title="Certifications">
      <CertificationsGallery certifications={certifications} />
    </ListPageShell>
  )
}

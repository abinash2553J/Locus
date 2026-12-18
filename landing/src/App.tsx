import { OrbitHero } from '@/components/ui/orbit-cards-hero'
import RidgelineDitherFooter from '@/components/ui/ridgeline-dither-footer'
import { WorkspaceShowcase } from '@/components/WorkspaceShowcase'
import { FeaturesAndInstall } from '@/components/FeaturesAndInstall'
import { SupportSection } from '@/components/SupportSection'
import { LINKS } from '@/config'

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#fbfaf7] text-[#141414]">
      <OrbitHero
        brand="Locus"
        titleLine1="A calmer place"
        titleLine2="on every new tab."
        subtitle={
          'Locus turns every new tab into a quiet home for bookmark boards,\nquick notes, tasks, habits, and focus — 100% local in your browser.'
        }
        primaryCta="Download Free"
        primaryHref={LINKS.release}
        secondaryCta="See workspace"
        secondaryHref="#preview"
        appCta="Get Extension"
        appHref={LINKS.release}
        ringSeconds={46}
      />

      <main>
        <WorkspaceShowcase />
        <FeaturesAndInstall />
        <SupportSection />
      </main>

      <RidgelineDitherFooter
        preset="glacier"
        seed={23}
        ridges={7}
        name="Locus"
        brandHref="#"
        tagline="A calm, local-first home on every new tab — bookmark boards, notes, tasks, habits, and focus in one place."
        columns={[
          {
            title: 'Workspace',
            links: [
              { label: 'Live Preview', href: '#preview' },
              { label: 'Features', href: '#features' },
              { label: 'Local-First Privacy', href: '#privacy' },
            ],
          },
          {
            title: 'Get Locus',
            links: [
              { label: 'Download Zip', href: LINKS.release, badge: 'v0.1.1' },
              { label: '30s Install Guide', href: '#install' },
              { label: 'Source Code', href: LINKS.github },
            ],
          },
          {
            title: 'Community',
            links: [
              { label: 'Buy Me a Coffee', href: '#support', badge: 'Razorpay' },
              { label: 'GitHub Releases', href: LINKS.release },
              { label: 'MIT License', href: LINKS.github },
            ],
          },
        ]}
        socials={[{ icon: 'github', href: LINKS.github, label: 'Locus on GitHub' }]}
        copyright="© 2026 Locus. Open-source under the MIT License."
        credit={{ label: 'abinash2553J', href: LINKS.author }}
      />
    </div>
  )
}

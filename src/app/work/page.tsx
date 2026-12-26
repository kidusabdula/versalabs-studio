import WorkIndex from '@/components/work/WorkIndex';
import CallToAction from '@/components/sections/CallToAction';
import PageHero from '@/components/sections/PageHero';
import { pageTiles } from '@/content/home';
import { getProjectsInSection, toCard } from '@/content/projects';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Client Work',
  description:
    'Software VersaLabs Studio has delivered for businesses: online stores, ordering and ticketing, event and sports websites, and more. See what each client needed and what we delivered.',
  path: '/work',
});

export default function WorkPage() {
  const cards = getProjectsInSection('work').map(toCard);

  return (
    <>
      <PageHero
        eyebrow="Proof That We Ship"
        title="Client"
        accent="Work"
        text="The businesses we've built for, what they needed and what we delivered. The few that are our own builds are marked Studio Build, so they never read as a client's."
        tiles={pageTiles('work')}
      />

      <WorkIndex cards={cards} />

      <CallToAction
        show="pavilion-360"
        title="Have Something Like This in Mind?"
        text="Tell us about your business and what you want to change. We'll reply with how we would approach it."
      />
    </>
  );
}

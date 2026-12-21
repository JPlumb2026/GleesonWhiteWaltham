import type { Metadata } from 'next';
import Link from 'next/link';
import { FactTiles, PageHeader, Prose, Section } from '@/components/consult/Sections';
import { Tbc, TbcNote } from '@/components/Tbc';

export const metadata: Metadata = {
  title: 'Why new homes',
  description: 'Why Buckinghamshire needs more homes, including more affordable homes, and what that means for Stoke Hammond.',
};

export default function WhyNewHomesPage() {
  return (
    <>
      <PageHeader title="Buckinghamshire needs more homes" />

      <Section narrow>
        <Prose>
          <p className="lead">Buckinghamshire Council has said it cannot currently show a five year supply of land for new homes. That means there is not enough land available to build the homes the area needs.</p>
        </Prose>
      </Section>

      <Section tone="mist" label="figures">
        <h2 id="figures" className="visually-hidden">Housing figures</h2>
        <FactTiles items={[
          { value: <><Tbc>3.62</Tbc> years</>, label: <>of housing land supply, against the five years required <TbcNote>Nexus to confirm 3.62 and the area it applies to. The questionnaire gives 3.73 at Q1.4</TbcNote></> },
          { value: '4,332', label: <>homes a year needed in Buckinghamshire under the Government&apos;s standard method <TbcNote>Nexus to verify</TbcNote></> },
          { value: 'About 2,600', label: <>homes a year built over the ten years to 2023/24 <TbcNote>Nexus to verify</TbcNote></> },
        ]} />
      </Section>

      <Section narrow>
        <Prose>
          <h2>What this means for local people</h2>
          <p>For local people, the shortage shows up as higher house prices and rents, fewer affordable homes, and younger people and families unable to stay in the villages where they grew up.</p>

          <h2>How this site could help</h2>
          <p>The proposals would provide up to 200 new homes, with 25% of them affordable. That is 50 affordable homes if 200 are built. The greatest focus would be on rented homes, and more than half of all the homes would be two or three bedroom homes, as the Stoke Hammond Neighbourhood Plan asks. At least 15% of homes would be designed to be accessible and adaptable, so that older residents can stay in the community.</p>
          <p>Find out more about <Link href="/the-proposals#homes">the homes we are proposing</Link>.</p>

          <p><TbcNote>Page is short by design, after the team removed the local evidence and policy paragraphs from Board 1. The team can decide whether to add Housing Needs Assessment findings.</TbcNote></p>
        </Prose>
      </Section>
    </>
  );
}

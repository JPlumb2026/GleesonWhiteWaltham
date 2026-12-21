import { ButtonLink } from '@/components/ds/Button';
import { PageHeader } from '@/components/consult/Sections';

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" lede="The page you were looking for doesn't exist or has moved." />
      <section style={{ padding: '72px 0 96px' }}>
        <div className="wrap"><ButtonLink href="/">Go to the consultation home</ButtonLink></div>
      </section>
    </>
  );
}

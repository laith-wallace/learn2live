import Link from 'next/link';
import PageHeader from '../components/ui/PageHeader';

export default function NotFound() {
  return (
    <PageHeader
      note="Error 404"
      title={<>Page <span className="text-accent">not found</span></>}
      lede="This page may have moved. You can explore our programmes or return to the homepage."
    >
      <Link className="btn-primary" href="/programmes">Explore programmes</Link>
      <Link className="btn-ghost" href="/">Back to home</Link>
    </PageHeader>
  );
}

import PageHeader from '../../components/ui/PageHeader';
import Tbc, { orTbc } from '../../components/ui/Tbc';
import { SITE } from '../../lib/site';

export const metadata = {
  title: 'Privacy notice · Learn 2 Live Legacy',
  description: 'How we collect, use and protect your personal information.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  const email = SITE.email ? (
    <a className="inline-link" href={`mailto:${SITE.email}`}>{SITE.email}</a>
  ) : (
    <Tbc>email</Tbc>
  );

  return (
    <>
      <PageHeader
        title="Privacy notice"
        lede="This notice explains how Learn 2 Live Legacy collects and uses personal information when you use this website, enquire about our work or join our mailing list."
      >
        <p className="text-muted">Last updated: <Tbc>date</Tbc></p>
      </PageHeader>

      <section className="section">
        <div className="container container--narrow prose">
          <h2 className="display-md">Who we are</h2>
          <p>
            Learn 2 Live Legacy is a programme of {SITE.companyName}, registered in England and Wales, company number{' '}
            {orTbc(SITE.companyNumber, 'number')}, {orTbc(SITE.registeredAddress, 'registered address')}. Final Call
            Productions Ltd is the data controller for the information described here. Contact: {email}.
          </p>

          <h2 className="display-md">What we collect</h2>
          <ul>
            <li>
              When you enquire or book: your name, role, organisation, email, phone number, location, and the details
              you give us about your group, including any SEND or safeguarding considerations.
            </li>
            <li>When you join the mailing list: your email address.</li>
            <li>When you visit the site: basic technical information needed for the site to work.</li>
          </ul>
          <p>
            We do not collect information about young people through this website. Information about young people who
            take part in our programmes, such as evaluation responses, is handled under a separate agreement with the
            school or organisation that books us.
          </p>

          <h2 className="display-md">Why we use it, and our lawful basis</h2>
          <ul>
            <li>
              To respond to your enquiry and arrange a booking: because it is necessary to take steps towards, or to
              carry out, a contract with you, or because we have a legitimate interest in replying to people who
              contact us.
            </li>
            <li>
              To send our mailing list: only with your consent, which you can withdraw at any time using the link in
              every email.
            </li>
            <li>To keep accounts and meet legal duties: because the law requires it.</li>
          </ul>

          <h2 className="display-md">Who we share it with</h2>
          <p>
            We never sell your information. We share it only with services that help us run our work, such as our
            email, booking and website providers <Tbc>name them, e.g. Google Workspace, Calendly, Vercel, Resend</Tbc>,
            and with our accountant. Where these services are outside the UK, we make sure your information is
            protected to UK standards.
          </p>

          <h2 className="display-md">How long we keep it</h2>
          <p>
            We keep enquiry and booking records for <Tbc>six years</Tbc> after our last contact, for accounting
            purposes. We keep mailing list details until you unsubscribe.
          </p>

          <h2 className="display-md">Your rights</h2>
          <p>
            You have the right to see the information we hold about you, to ask us to correct or delete it, to object
            to or restrict how we use it, and to withdraw consent at any time. To do any of these, email {email}. If
            you’re unhappy with how we’ve handled your information, you can complain to the Information
            Commissioner’s Office at{' '}
            <a className="inline-link" href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">ico.org.uk</a>.
          </p>

          <h2 className="display-md">Cookies</h2>
          <p>
            This site uses only the cookies it needs to work. Videos stay off until you press play. When you do, the
            video loads from YouTube&apos;s privacy-enhanced mode, and YouTube&apos;s own privacy policy applies to it.
          </p>
        </div>
      </section>
    </>
  );
}

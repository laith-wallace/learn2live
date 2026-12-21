import { SITE } from '../../lib/site';
import Link from 'next/link';
import PageHeader from '../../components/ui/PageHeader';
import s from '../inner.module.css';

export const metadata = {
  title: 'Safeguarding and FAQs · Learn 2 Live Legacy',
  description:
    'How we keep young people safe, our booking terms, and answers to common questions from schools and partners.',
  alternates: { canonical: '/safeguarding-and-faqs' },
};

const FAQS = [
  [
    'Is the content suitable for younger pupils?',
    <p key="a">
      Our main programmes are for ages 13 and up. For primary schools, we offer a Year 6 to Year 7 transition
      programme that uses STEPS to help pupils start secondary school well.
    </p>,
  ],
  [
    'Will the performance distress young people who have experienced loss?',
    <p key="a">
      It may stir things up, and we plan for that. We&apos;ll ask you beforehand about anyone recently bereaved or
      affected by violence, brief staff on what to expect, and make sure support is in place on the day.
    </p>,
  ],
  [
    'Do you work with pupils who find school difficult?',
    <p key="a">
      Yes. Jermaine spent nearly 30 years working with pupils at risk of exclusion, and with those with SEND and
      social, emotional and mental health needs. Our sessions are structured and scaffolded, and they work well in
      alternative provision.
    </p>,
  ],
  [
    'Is this religious?',
    <p key="a">
      No. Our programmes in schools and public settings are not religious and don&apos;t promote any faith.
      Forgiveness is presented as a human choice that anyone can make. Jermaine&apos;s faith shapes his life and he
      speaks about it openly in faith settings, but it is never part of school delivery unless a faith school asks
      for it.
    </p>,
  ],
  [
    'How much space do you need?',
    <p key="a">
      A hall or drama studio for the performance, and a classroom or studio for workshops. We&apos;ll send a short
      technical sheet once you book.
    </p>,
  ],
  [
    'How far do you travel?',
    <p key="a">
      We&apos;re based in Peterborough and work across England. Travel is included within 40 miles of Peterborough and within Greater London. Beyond that, it’s charged at cost, as set out in our booking terms.
    </p>,
  ],
  [
    'How do you invoice?',
    <p key="a">
      Commissioned work is contracted and invoiced through {SITE.companyName} (company number {SITE.companyNumber}), which trades as Final Call Productions.
    </p>,
  ],
  [
    'Can we film or photograph the sessions?',
    <p key="a">
      Only with prior agreement and your school&apos;s consent process in place. Any film made by young people in The
      Full Framework is licensed for agreed use under an agreement that protects them.
    </p>,
  ],
];

const TERMS = [
  [
    'How do I confirm a booking?',
    <p key="a">
      Once we’ve agreed dates and a price, we send a short booking agreement. Your date is confirmed when we receive
      the signed agreement and a 50% deposit, or an official purchase order if your school or council works that way.
    </p>,
  ],
  [
    'When is the rest paid?',
    <p key="a">
      We invoice the balance after delivery, payable within 30 days. For programmes that run over a term, we can
      split the invoice into stages. If your booking is grant-funded, we’re happy to match invoices to the grant’s
      payment schedule.
    </p>,
  ],
  [
    'What if we need to cancel or postpone?',
    <>
      <p>
        We know school life changes. Because we book actors, venues and crew well in advance, our terms are:
      </p>
      <ul>
        <li>
          More than 8 weeks before the first date: you can move to a new date within 12 months at no charge, or cancel
          and we’ll refund your deposit, less a £150 administration fee.
        </li>
        <li>Between 4 and 8 weeks before: we keep the deposit, or carry it over in full to a new date within 12 months.</li>
        <li>Less than 4 weeks before: the full fee is due, because costs we’ve committed to can no longer be recovered.</li>
      </ul>
      <p>
        If the school has to close unexpectedly, for example for bad weather, we’ll rearrange at no extra cost. If we
        ever have to cancel, you’ll receive a full refund or a new date of your choice.
      </p>
    </>,
  ],
  [
    'Do you charge for travel?',
    <p key="a">
      Travel is included within 40 miles of Peterborough and within Greater London. Beyond that,
      we charge travel at cost: standard-class rail or 45p a mile, plus accommodation where an early start
      or late finish makes it necessary. We’ll always quote this in advance, so there are no surprises on the invoice.
    </p>,
  ],
  [
    'Do your prices include VAT?',
    <p key="a">
      Please ask about VAT when requesting your quote.
    </p>,
  ],
];

function Faq({ items }) {
  return (
    <div className={s.faq}>
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <div className={s.faqBody}>{a}</div>
        </details>
      ))}
    </div>
  );
}

export default function SafeguardingPage() {
  return (
    <>
      <PageHeader
        note="For schools and families"
        title={<><span className="text-accent">Safeguarding</span> and FAQs</>}
      >
        <a href="#faq" className="btn-primary">Frequently asked questions</a>
        <a href="#booking-terms" className="btn-ghost">Booking terms</a>
      </PageHeader>

      <section className="section" aria-labelledby="commitment-title">
        <div className="container container--narrow">
          <h2 id="commitment-title" className="display-lg" style={{ marginBottom: 24 }}>Our safeguarding commitment</h2>
          <div className="prose text-lg">
            <p>
              Our work touches grief, conflict and violence, so we take care of the young people in the room as
              seriously as the story on the stage. Everyone who delivers our programmes holds an enhanced DBS check.
              We work within your safeguarding policies and agree a named contact with you before delivery. Sessions
              are trauma-aware: young people are never pressed to share personal experiences, and there is always a
              way to step out. Where a disclosure is made, we follow your procedures immediately.
            </p>
            <p>
              Our safeguarding policy is available on request.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--surface" id="faq" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <h2 id="faq-title" className="display-lg" style={{ marginBottom: 24 }}>Frequently asked questions</h2>
          <Faq items={FAQS} />
        </div>
      </section>

      <section className="section" id="booking-terms" aria-labelledby="terms-title">
        <div className="container container--narrow">
          <h2 id="terms-title" className="display-lg" style={{ marginBottom: 24 }}>Booking terms</h2>
          <Faq items={TERMS} />
          <p className={s.note}>
            Have a question that isn&apos;t here? <Link href="/book" className="inline-link">Send us an enquiry</Link>.
          </p>
        </div>
      </section>
    </>
  );
}

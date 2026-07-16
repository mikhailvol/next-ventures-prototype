interface Member {
  key: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  image: string;
  imageAlt: string;
}

const MEMBERS: Member[] = [
  {
    key: '0',
    name: 'Lance Armstrong',
    role: 'General Partner',
    focus: 'Developer tools, infrastructure, and the technical founders building them.',
    bio: "Lance Armstrong, a former professional cyclist, achieved early success in endurance sports and became the Road Race World Champion at the age of 21. More recently as a cancer survivor, he founded Livestrong and helped raise $500 million, serving over 3 million people. He also created the Cancer Prevention and Research Institute of Texas through a $3 billion bond initiative and made a $50 million donation to the Dell Medical School at the University of Texas, Austin. These contributions have had a significant impact on the fight against cancer.\n\nIn 2019, he co-founded Next Ventures. Prior to this he was an active angel investor and LP in funds that invested in companies such as Uber, DocuSign and Active.com. Through his creation of the media platform WEDU, he hosts two chart-topping podcasts, THEMOVE and The Forward, with over 10 million annual listeners.",
    image: '/assets/2d5dd345b0.png',
    imageAlt: 'Smiling man with short gray hair in a black button-down shirt against a white background',
  },
  {
    key: '1',
    name: 'Mel Strong',
    role: 'General Partner',
    focus: 'Health, wellness, and sports technology, plus go-to-market, marketing, and executive leadership across the portfolio.',
    bio: "Melanie Strong is a Founding Partner of Next Ventures, where she focuses on innovative technology investments across health, wellness and sports. She is passionate about creating positive culture change through all her work. This includes contributing to the removal of the many barriers preventing communities, families, and individuals from accessing all they need to live healthy, fulfilled lives.\n\nSince co-founding Next Ventures in 2019, Mel has led investments in Oura, Momentous and Outside and supports the rest of the portfolio with go-to-market strategy, marketing, talent planning and executive leadership. Mel recently served as interim Chief Marketing Officer for Oura ring, launching the Gen 3 ring while sourcing and onboarding the company's first full-time CMO.\n\nPrior to NV, she spent 17 years at Nike where she led several international businesses including Nike Women and Football/Soccer, and the launch of the Nike Running and Training Club apps and the Nike+ FuelBand. Mel started her career as a first grade teacher in Philadelphia, and a journalist working at both The Center for Public Integrity and Runner's World magazine.",
    image: '/assets/0d35242363.png',
    imageAlt: 'Smiling woman with long dark hair in a black short-sleeve top against a white background',
  },
  {
    key: '2',
    name: 'Jordan Pascasio',
    role: 'Partner',
    focus: 'The intersection of consumer and healthcare innovation, shifting engagement and access upstream for proactive, interconnected care.',
    bio: 'Jordan Pascasio is a Partner at Next Ventures, where he invests at the intersection of consumer and healthcare innovation. He is passionate about shifting engagement and access upstream to enable a more proactive and interconnected care delivery system. Since joining Next Ventures in 2021, Jordan has been responsible for investments in select companies such as Pair Team, Trial Library, BranchLab, Evergreen, Cofertility, Eternal, and Vital Bio. He also leads the content creation effort at the fund.\n\nPrior to working at Next Ventures, Jordan worked on the Debt Capital Markets desk at Deutsche Bank & MUFG Securities, in a Financial Strategy role at venture-backed startup, Inspire (acq. by Shell), and as the founder of sports betting startup, TRNDS Sports, which sold to Fansure.\n\nJordan earned his BBA in Finance from the Villanova School of Business.\n\nBased in NYC, he spends his free time running long-distance races and training at athletic training facility, Tonehouse.',
    image: '/assets/40c4fb0392.png',
    imageAlt: 'Smiling man with short dark hair in a black t-shirt against a white background',
  },
  {
    key: '3',
    name: 'Felix Kim',
    role: 'Principal',
    focus: 'Technology and technology-enabled services across patients, payors, providers, and pharmaceutical manufacturers, with a focus on access.',
    bio: 'Felix Kim is a Principal at Next Ventures, focused on addressing access challenges by investing in technology and technology-enabled services businesses that serve patients, payors, providers, and pharmaceutical manufacturers.\n\nBefore joining Next Ventures, Felix was an investor at Longitude Capital and held various operating roles at Transcarent and Truepill. Prior to that, Felix was a Healthcare Investment Associate at GI Partners and an Investment Banking Analyst at Evercore Partners.\n\nFelix holds a BA in Philosophy, Political Science, and Economics from the University of Pennsylvania.\n\nBased in San Francisco, Felix enjoys spending time outdoors with his wife and french bulldog (Cashew).',
    image: '/assets/05bf00dd23.png',
    imageAlt: 'Smiling man with dark hair in a navy sweater against a white background',
  },
  {
    key: '4',
    name: 'Dani Kolkebeck',
    role: 'MBA Associate',
    focus: 'Early-stage investment research, diligence, and founder support across more accessible, proactive care.',
    bio: "Dani Kolkebeck is an MBA Associate at Next Ventures, where she supports early-stage investment research, diligence, and founder support shaping more accessible, proactive care.\n\nPrior to Next Ventures, Dani worked at Kaufman Hall, a healthcare advisory firm, in the Mergers & Acquisitions practice, advising healthcare organizations and strategic buyers on complex transactions.\n\nDani earned her BBA from the University of Notre Dame and is currently pursuing her MBA at the University of Texas at Austin's McCombs School of Business. At McCombs, Dani is a Hildebrand Scholar and is actively involved in Venture Fellows.\n\nBased in Austin, Dani enjoys exploring Austin's food scene, CorePower yoga, and runs around Lady Bird Lake.",
    image: '/assets/a9cdc0156b.png',
    imageAlt: 'Smiling woman with long brown hair in a green sweater against a white background',
  },
];

const MemberRow = ({ member }: { member: Member }) => {
  return (
    <article
      id={`team-member-${member.key}`}
      className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-16 lg:py-20 border-t border-default'
    >
      <div id={`team-member-${member.key}-media`} className='lg:col-span-3'>
        <div className='w-32 h-32 md:w-40 md:h-40 overflow-hidden rounded-full bg-subtle'>
          <img
            src={member.image}
            alt={member.imageAlt}
            className='w-full h-full object-cover'
            style={{ filter: 'grayscale(1)' }}
            loading='lazy'
          />
        </div>
      </div>

      <div
        id={`team-member-${member.key}-head`}
        className='lg:col-span-3 flex flex-col gap-2'
      >
        <h2
          className='text-strong'
          style={{ fontSize: 'clamp(22px, 2.2vw, 28px)', fontWeight: 500, lineHeight: 1.15 }}
        >
          {member.name}
        </h2>
        <span className='palette-small-text uppercase tracking-[0.14em] text-accent'>
          {member.role}
        </span>
        <p
          className='mt-4 text-muted'
          style={{ fontSize: '15px', lineHeight: 1.5 }}
        >
          {member.focus}
        </p>
      </div>

      <div id={`team-member-${member.key}-bio`} className='lg:col-span-6'>
        <p
          className='text-default whitespace-pre-line'
          style={{ fontSize: '16px', lineHeight: 1.6 }}
        >
          {member.bio}
        </p>
      </div>
    </article>
  );
};

export const TeamSection = () => {
  return (
    <section
      id='team-section'
      className='relative w-full bg-canvas'
      style={{ paddingTop: '160px', paddingBottom: '128px' }}
    >
      <div
        id='team-inner'
        className='w-full max-w-[1100px] mx-auto px-6 md:px-12 lg:px-16'
      >
        <span className='palette-small-text uppercase tracking-[0.18em] text-muted'>
          The team
        </span>
        <h1
          className='mt-6 max-w-[18ch] text-strong leading-[1.08] tracking-[-0.02em] text-[36px] sm:text-[52px] lg:text-[64px]'
          style={{ fontWeight: 500 }}
        >
          The people behind every conviction bet
        </h1>
        <p
          className='mt-8 max-w-[56ch] text-muted'
          style={{ fontSize: 'clamp(16px, 1.6vw, 19px)', lineHeight: 1.5 }}
        >
          A small, senior partnership that has built, scaled, and operated companies before backing them. Expand any name to see the path that informs the work.
        </p>

        <div id='team-list' className='mt-20 lg:mt-28'>
          {MEMBERS.map(member => (
            <MemberRow key={member.key} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface Block {
  text: string;
  type: 'doc-title' | 'updated' | 'heading' | 'subheading' | 'paragraph';
}

const blocks: Block[] = [
  { text: 'Privacy Policy', type: 'doc-title' },
  { text: 'Last Updated May 1, 2023', type: 'updated' },

  { text: 'I. Introduction', type: 'heading' },
  {
    text: 'ATTENTION: PLEASE READ CAREFULLY THIS NEXT VENTŪRES (“WE” or “OUR”) PRIVACY POLICY (“PRIVACY POLICY”), BEFORE YOU (“YOU”) ACCESS, DOWNLOAD ANY CONTENT FROM, OR OTHERWISE USE THE WEBSITE, located at 595 Pacific Ave, 4th Floor, San Francisco, CA 94133 ACCESSING, DOWNLOADING OR OTHERWISE USING THE SITE INDICATES THAT YOU ACCEPT AND AGREE TO BE BOUND BY THIS PRIVACY POLICY IN FULL. IF YOU DO NOT ACCEPT THIS PRIVACY POLICY, DO NOT ACCESS, DOWNLOAD OR OTHERWISE USE THE SITE. You acknowledge (a) that You have read and understood this Privacy Policy;',
    type: 'paragraph',
  },
  {
    text: 'The SITE is operated by NEXT VENTŪRES, located at 595 Pacific Ave, 4th Floor, San Francisco, CA 94133. This Privacy Policy describes the information collected through Your use of the SITE, how We use it, how We share it, how We protect it, and the choices You can make about Your information. Unless explicitly stated otherwise, any new features that augment or enhance the current SITE shall be subject to this Privacy Policy.',
    type: 'paragraph',
  },
  {
    text: 'Please review the Privacy Policy each time You use the SITE. If We materially change this Privacy Policy, We will update this page to reflect any changes to this Privacy Policy and notify You by email, if We have Your email address. BY USING THE SITE, YOU AGREE TO BE BOUND BY THE MOST RECENT VERSION OF THE PRIVACY POLICY.',
    type: 'paragraph',
  },

  { text: 'II. Information We Collect', type: 'heading' },
  {
    text: 'We may collect information from you when you use the SITE and when you contact or interact with us.',
    type: 'paragraph',
  },

  { text: 'A. Information You Provide to Us', type: 'subheading' },
  {
    text: 'We may collect Your first and last name; home or other physical address, including street name and name of city or town; email address or other online contact information, such as instant messaging user identifier or screen name; telephone number; credit or debit card information; date of birth; and education/training background.',
    type: 'paragraph',
  },
  {
    text: 'Information on third-party service providers is described in the Third-Party Service Providers and Business Partners section below. Your card information is not stored in NEXT VENTŪRES systems.',
    type: 'paragraph',
  },

  {
    text: 'B. Information We May Automatically Collect When You Use the SITE.',
    type: 'subheading',
  },
  {
    text: 'When You access and use the SITE, We may automatically collect information regarding You and Your device, including Your device’s IP address, the domain name of Your Internet service provider (“ISP”), Your location, Your mobile device information (e.g., device model and operating system version), Your page visits, and aggregated information that cannot be used to specifically identify You. Additional information collected is described in the Analytics and Cookies, Local Storage and Other Tracking Technologies sections below.',
    type: 'paragraph',
  },

  { text: 'Terms of Use', type: 'doc-title' },
  { text: 'Last Updated November 10, 2018', type: 'updated' },

  { text: 'I. Your Acceptance', type: 'heading' },
  {
    text: 'Welcome to the NEXT VENTŪRES Website. These Terms of Use (“TOU”) apply to your visits to the NEXT VENTŪRES website (the SITE) and your access to any associated Content (as defined below), such as email feeds, feeds through apps, and other related services provided by NEXT VENTŪRES (collectively the “Use”), but do not include other websites which are linked to/from the Site; those linked websites may be governed by different agreements.',
    type: 'paragraph',
  },
  {
    text: 'By using and/or visiting the Service, the person or entity using the Service (“You”) signify (a) that You have read and understood these Terms of Use (which include the Privacy Policy); and (b) that these Terms of Use have the same force and effect as a signed agreement. The Service is provided by NEXT VENTŪRES a company registered in Texas, with a principal place of business at 595 Pacific Ave, 4th Floor, San Francisco, CA 94133 (“NEXT VENTŪRES,” “We,” or “Our”).',
    type: 'paragraph',
  },
  {
    text: 'If you are accepting this agreement on behalf of your employer, you affirm that you have the authority to accept this agreement on its behalf. You affirm that you are either more than 18 years of age, or an emancipated minor, or possess legal parental or guardian consent, and are fully able and competent to enter into the terms, conditions, obligations, affirmations, representations, warranties, and indemnification set forth in these TOU, and to abide by and comply with these TOU.',
    type: 'paragraph',
  },
  {
    text: 'ATTENTION: PLEASE READ OUR PRIVACY POLICY, CAREFULLY BEFORE USING THE SITE. ACCESSING ANY PART OF THE SITE OR CONTENT INDICATES THAT YOU ACCEPT AND AGREE TO BE BOUND BY THESE TOU AND RELATED POLICIES IN FULL. IF YOU DO NOT ACCEPT THE TOU AND RELATED POLICIES, DO NOT USE, ACCESS, OR DOWNLOAD MATERIALS FROM THE SITE AND LEAVE THE SITE IMMEDIATELY.',
    type: 'paragraph',
  },
  {
    text: 'We reserve the right to modify or discontinue the SITE (or any portion of the SITE), temporarily or permanently, with or without notice to you, and are not obligated to support or update the SITE. YOU AGREE THAT [NEXT VENTŪRES] SHALL NOT BE LIABLE TO YOU OR TO ANY THIRD PARTY IN THE EVENT THAT WE EXERCISE OUR RIGHT TO MODIFY OR DISCONTINUE THE SITE (OR ANY PORTION OF THE SITE). Unless explicitly stated otherwise, any new features that augment or enhance the current SITE shall be subject to these TOU',
    type: 'paragraph',
  },
  {
    text: 'BY USING THE SITE, YOU AGREE TO BE BOUND BY THE MOST RECENT VERSION OF THE TOU. We may change these TOU at any time. Please review the TOU each time you visit the SITE. If We have Your email address, We will notify You of material changes to the TOU via email. If we do not have your email address, We will update this page to reflect any changes to the TOU.',
    type: 'paragraph',
  },
  {
    text: 'These TOU include a disclaimer of warranties, a disclaimer of liability, a class action waiver, as well as a release and indemnification by you. Please review those sections (and all other terms) carefully.',
    type: 'paragraph',
  },

  { text: 'II. Privacy Policy', type: 'heading' },
  {
    text: 'Our Privacy Policy describes the information NEXT VENTŪRES collects when you and others use the SITE. It also describes how NEXT VENTŪRES uses any personal information you share with it. The Privacy Policy is part of these TOU. By agreeing to these TOU, you are also consenting to our use of your personal information in accordance with our Privacy Policy. Please click here to review our Privacy Policy.',
    type: 'paragraph',
  },

  { text: 'VIII. Warranties', type: 'heading' },
  {
    text: 'You warrant and represent to NEXT VENTŪRES as set out below:',
    type: 'paragraph',
  },
  {
    text: 'A. The information provided to NEXT VENTŪRES in any registration screen, profile, email, telephone call or through other means including all personal details, contact details and all other data provided to NEXT VENTŪRES is true in all respects, up-to-date and not misleading.',
    type: 'paragraph',
  },
  {
    text: 'B. You will keep the information referred to in paragraph (a) up to date.',
    type: 'paragraph',
  },
  {
    text: "C. You will not access the SITE under false identity or pretext and will not use it to falsify your or any other person's identity.",
    type: 'paragraph',
  },
  { text: 'D. You will use the SITE lawfully and in good faith.', type: 'paragraph' },
];

const renderBlock = (block: Block, index: number) => {
  switch (block.type) {
    case 'doc-title':
      return (
        <h2
          key={index}
          className='text-strong mt-16 first:mt-0'
          style={{
            fontSize: 'clamp(28px, 3.6vw, 40px)',
            fontWeight: 360,
            lineHeight: 1.15,
            letterSpacing: '0',
          }}
        >
          {block.text}
        </h2>
      );
    case 'updated':
      return (
        <p
          key={index}
          className='palette-small-text uppercase tracking-[0.18em] text-muted mt-3'
        >
          {block.text}
        </p>
      );
    case 'heading':
      return (
        <h3
          key={index}
          className='text-strong mt-12 border-t border-default pt-10'
          style={{
            fontSize: 'clamp(22px, 2.4vw, 28px)',
            fontWeight: 480,
            lineHeight: 1.2,
          }}
        >
          {block.text}
        </h3>
      );
    case 'subheading':
      return (
        <h4
          key={index}
          className='text-strong mt-8'
          style={{
            fontSize: 'clamp(18px, 1.8vw, 22px)',
            fontWeight: 480,
            lineHeight: 1.25,
          }}
        >
          {block.text}
        </h4>
      );
    case 'paragraph':
    default:
      return (
        <p
          key={index}
          className='text-default/90 mt-5'
          style={{
            fontSize: '17px',
            lineHeight: 1.6,
            letterSpacing: '0.01em',
          }}
        >
          {block.text}
        </p>
      );
  }
};

export const ContentSection = () => {
  return (
    <section
      id='privacy-policy-content-section'
      className='relative bg-canvas overflow-hidden'
      style={{ paddingTop: '160px', paddingBottom: '128px' }}
    >
      <div
        id='privacy-policy-content-mesh-field'
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 opacity-15'
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgb(var(--fg-default)) 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }}
      />

      <div
        id='privacy-policy-content-container'
        className='relative mx-auto w-full max-w-[1200px] px-6 md:px-12 lg:px-[8.3%]'
      >
        <article
          id='privacy-policy-content-article'
          className='w-full flex flex-col'
        >
          {blocks.map(renderBlock)}
        </article>
      </div>
    </section>
  );
};

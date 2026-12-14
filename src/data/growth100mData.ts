export interface CaseStudy100M {
  slug: string;
  clientName: string;
  role: string;
  company: string;
  metric: string;
  metricLabel: string;
  summary: string;
  linkedinUrl: string;
  category: string;
  sourceLabel: string;
  avatarInitials: string;
  challenge: string;
  approach: string[];
  transformation: string;
  beforeAfter: { label: string; before: string; after: string }[];
  takeaways: string[];
}

export interface PricingTier100M {
  id: string;
  name: string;
  price: string;
  period: string;
  tagline: string;
  popular?: boolean;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
}

export interface ResourceItem100M {
  slug: string;
  category: 'guides' | 'templates' | 'buying-guides' | 'insights' | 'tools';
  categoryLabel: string;
  title: string;
  description: string;
  readTime: string;
  date: string;
  tags: string[];
  copyableTemplate?: string;
  sections: { heading: string; body: string }[];
}

export const HERO_CLIENT_LOGOS = [
  'Founders Club',
  'Platter',
  'Default',
  'Haven',
  'Skio',
  'Pearl Talent',
  'DoorSpot',
  'Caspian',
];

export const CASE_STUDIES_100M: CaseStudy100M[] = [
  {
    slug: 'aaron-spivak-founders-club',
    clientName: 'Aaron Spivak',
    role: 'Co-Founder',
    company: 'Founders Club',
    metric: '31K',
    metricLabel: 'followers on a founder-led account',
    summary: 'The audience behind Founders Club, a private network for 7–9 figure entrepreneurs.',
    linkedinUrl: 'https://www.linkedin.com/in/aaron-spivak1',
    category: 'EXECUTIVE COMMUNITY',
    sourceLabel: 'Public Reference Case Benchmark',
    avatarInitials: 'AS',
    challenge: 'Founders scaling high-revenue organizations filter out generic networking pitches. Trust comes strictly from relatable operational stories shared consistently in the feed.',
    approach: [
      'Centered positioning around candid tradeoffs of building 8-figure operator communities.',
      'Replaced abstract quotes with real lessons from founder roundtables and peer rooms.',
      'Linked profile attention directly to curated member application pathways.',
    ],
    transformation: 'Grew to 31K+ followers across operator and founder demographics, establishing a compounding inbound member engine.',
    beforeAfter: [
      { label: 'Audience Scale', before: 'Foundational base', after: '31K+ followers' },
      { label: 'Positioning', before: 'General founder commentary', after: 'Authority for 7–9 figure operators' },
    ],
    takeaways: [
      'Narrow peer specificity automatically filters out low-intent noise.',
      'Unvarnished operational tradeoffs build faster credibility than motivational threads.',
    ],
  },
  {
    slug: 'ben-sharf-platter',
    clientName: 'Ben Sharf',
    role: 'Co-Founder',
    company: 'Platter',
    metric: '$479K',
    metricLabel: 'in revenue traced to LinkedIn',
    summary: 'Plus a $250K angel round raised directly through inbound LinkedIn conversations.',
    linkedinUrl: 'https://www.linkedin.com/in/ben-sharf',
    category: 'B2B SAAS & COMMERCE',
    sourceLabel: 'Public Reference Case Benchmark',
    avatarInitials: 'BS',
    challenge: 'Treating LinkedIn as an irregular chore made ROI impossible to measure and left inbound sales, investor interest, and recruiting untapped.',
    approach: [
      'Installed a repeatable editorial cadence anchored around live customer outcomes and ecommerce architecture insights.',
      'Rebuilt profile conversion touchpoints so incoming traffic understood Platter in seconds.',
      'Paired consistent organic publishing with targeted outbound engagement and follow-ups.',
    ],
    transformation: 'Over 12 months, LinkedIn moved from an inconsistent side task into Platter’s central growth channel—tracing ~$479K in direct revenue, a $250K angel investment round, and strategic hires.',
    beforeAfter: [
      { label: 'LinkedIn Followers', before: '~3,000', after: '~13,000 (~4× increase)' },
      { label: 'Attributed Revenue', before: 'Minimal / irregular', after: '~$479K traced to LinkedIn' },
      { label: 'Angel Capital', before: 'Ad-hoc outreach', after: '$250K via inbound DMs' },
      { label: 'Strategic Hiring', before: 'Sparse / reactive', after: 'Multiple key hires sourced' },
    ],
    takeaways: [
      'Treat LinkedIn as a commercial revenue channel rather than an obligation.',
      'Visible consistency compounds across three fronts at once: clients, capital, and recruiting.',
    ],
  },
  {
    slug: 'david-johnston-doorspot',
    clientName: 'David Johnston',
    role: 'Founder',
    company: 'DoorSpot & CodeGuild AI',
    metric: '1.6M',
    metricLabel: 'impressions in twelve months',
    summary: 'Followers grew 398% on an account that started quiet with almost no organic reach.',
    linkedinUrl: 'https://www.linkedin.com/in/davidjohnston05',
    category: 'PROPTECH & AI',
    sourceLabel: 'Public Reference Case Benchmark',
    avatarInitials: 'DJ',
    challenge: 'Building active products left minimal founder bandwidth to test formats or maintain a weekly posting streak.',
    approach: [
      'Streamlined extraction interviews so real product insights became crisp posts without blank-page stress.',
      'Focused editorial themes on practical AI engineering and industry realities.',
    ],
    transformation: 'Achieved 1.6M impressions over 12 months alongside a 398% follower increase while preserving authentic founder voice.',
    beforeAfter: [
      { label: '12-Month Impressions', before: 'Quiet profile baseline', after: '1.6M impressions' },
      { label: 'Follower Growth', before: 'Flat baseline', after: '+398% increase' },
    ],
    takeaways: [
      'You do not need to write full-time to cross 1M+ annual impressions.',
      'Concrete product build notes reliably outperform generic commentary.',
    ],
  },
  {
    slug: 'isaac-kassab-pearl-talent',
    clientName: 'Isaac Kassab',
    role: 'Co-Founder',
    company: 'Pearl Talent',
    metric: '$500K',
    metricLabel: 'ARR added in six months',
    summary: 'LinkedIn became Pearl Talent’s third-largest inbound acquisition channel.',
    linkedinUrl: 'https://www.linkedin.com/in/isaac-kassab/',
    category: 'TALENT & B2B SERVICES',
    sourceLabel: 'Public Reference Case Benchmark',
    avatarInitials: 'IK',
    challenge: 'Executives lacked hours to master distribution nuances while needing consistent inbound buyer DMs from scaling startups.',
    approach: [
      'Structured dual-founder storytelling around global hiring economics and operational leverage.',
      'Connected high-engagement threads directly into qualified DM conversations.',
    ],
    transformation: 'Added $500K in ARR within six months, establishing LinkedIn as a durable top-three inbound channel.',
    beforeAfter: [
      { label: 'Added ARR (6 Mo)', before: 'Baseline', after: '$500K ARR added' },
      { label: 'Channel Rank', before: 'Ad-hoc', after: '#3 inbound channel' },
    ],
    takeaways: [
      'Inbound DMs from right-fit founders correlate far stronger with ARR than vanity reach.',
    ],
  },
  {
    slug: 'james-van-elswyk-dosable',
    clientName: 'James Van Elswyk',
    role: 'Founder',
    company: 'Dosable',
    metric: '$285K',
    metricLabel: 'in SaaS deals, five months',
    summary: 'Followers grew 6× from 400 to 2,500, returning roughly 10× on marketing spend.',
    linkedinUrl: 'https://www.linkedin.com/in/james-van-elswyk/',
    category: 'B2B SAAS',
    sourceLabel: 'Public Reference Case Benchmark',
    avatarInitials: 'JE',
    challenge: 'Starting at just 400 followers made meaningful six-figure SaaS deal flow seem far off.',
    approach: [
      'Focused tightly on narrow ICP problems rather than broad viral gimmicks.',
      'Paired consistent technical breakdowns with respectful buyer-signal DM sequences.',
    ],
    transformation: 'Closed $285K in inbound SaaS deals across five months while growing from 400 to 2,500 high-fit followers.',
    beforeAfter: [
      { label: 'Follower Base', before: '400 followers', after: '2,500 followers (6×)' },
      { label: 'Closed SaaS Revenue', before: '$0 from LinkedIn', after: '$285K in 5 months' },
    ],
    takeaways: [
      'A dense audience of 2,500 real buyers beats 50,000 unrelated eyeballs every single quarter.',
    ],
  },
  {
    slug: 'nana-delrey-contentflowz',
    clientName: 'Nana DelRey',
    role: 'Founder',
    company: 'ContentFlowz',
    metric: '30M',
    metricLabel: 'impressions, started from zero',
    summary: '0 → 7,000 followers in four months—followed rapidly by invitations and inbound leads.',
    linkedinUrl: 'https://www.linkedin.com/in/nanadelrey/',
    category: 'CREATIVE & SAAS',
    sourceLabel: 'Public Reference Case Benchmark',
    avatarInitials: 'ND',
    challenge: 'Breaking through from literally zero followers without leaning on robotic growth templates.',
    approach: [
      'Built recognizable editorial storytelling anchored in real workflow craft and visual hooks.',
    ],
    transformation: 'Crossed 30M organic impressions and scaled 0 → 7,000 followers in 4 months.',
    beforeAfter: [
      { label: 'Organic Views', before: '0 baseline', after: '30M impressions' },
      { label: 'Followers (4 Months)', before: '0', after: '7,000+' },
    ],
    takeaways: [
      'Momentum compounds fastest when point-of-view clarity leads every visual and hook.',
    ],
  },
  {
    slug: 'frances-hughes-starch',
    clientName: 'Frances Hughes',
    role: 'Founder',
    company: 'Starch',
    metric: '4 clients',
    metricLabel: 'in her first month posting',
    summary: 'Four new clients closed in month one—including a $10B enterprise company. Now her #1 channel.',
    linkedinUrl: 'https://www.linkedin.com/in/frances-hughes-5a7637114/',
    category: 'ENTERPRISE CONSULTING',
    sourceLabel: 'Public Reference Case Benchmark',
    avatarInitials: 'FH',
    challenge: 'Earning immediate buyer trust with large enterprise stakeholders right from launch.',
    approach: [
      'Published sharp, specific industry perspectives immediately on day one.',
      'Engaged directly on high-signal buyer threads in core target verticals.',
    ],
    transformation: 'Signed 4 clients in the first month (including a $10B enterprise logo), making LinkedIn her primary channel.',
    beforeAfter: [
      { label: 'Month 1 Wins', before: 'New posting cadence', after: '4 clients (incl. $10B company)' },
      { label: 'Acquisition Rank', before: 'Untapped', after: '#1 revenue channel' },
    ],
    takeaways: [
      'Senior enterprise buyers convert quickly when your posts articulate their internal reality accurately.',
    ],
  },
  {
    slug: 'blaine-davis-stealth',
    clientName: 'Blaine Davis',
    role: 'Founder',
    company: 'Stealth Mode',
    metric: '14 days',
    metricLabel: 'to the first inbound deal',
    summary: '700,000+ organic impressions and live commercial deals while the venture was still unannounced.',
    linkedinUrl: 'https://www.linkedin.com/in/blainerdavis/',
    category: 'STEALTH VENTURE',
    sourceLabel: 'Public Reference Case Benchmark',
    avatarInitials: 'BD',
    challenge: 'Closing early customers and generating demand before a formal public launch or brand announcement.',
    approach: [
      'Shared clear teardowns of the acute market pain point rather than waiting for website polish.',
    ],
    transformation: 'Secured first inbound deal within 14 days and crossed 700K+ pre-launch impressions.',
    beforeAfter: [
      { label: 'First Inbound Deal', before: 'Stealth mode', after: '14 days' },
      { label: 'Reach', before: 'Pre-launch', after: '700,000+ impressions' },
    ],
    takeaways: [
      'Start talking about the market problem before you ever announce the company name.',
    ],
  },
  {
    slug: 'damian-tenuta-contente',
    clientName: 'Damian Tenuta',
    role: 'Founder',
    company: 'Contente & Founders Common',
    metric: '1.1M',
    metricLabel: 'impressions on one post',
    summary: 'Multiple strategic business partnerships emerged from a single focused afternoon of writing.',
    linkedinUrl: 'https://www.linkedin.com/in/damian-tenuta/',
    category: 'MEDIA & PARTNERSHIPS',
    sourceLabel: 'Public Reference Case Benchmark',
    avatarInitials: 'DT',
    challenge: 'Turning real founder insight into breakout distribution without draining week-long schedules.',
    approach: [
      'Distilled firsthand experience from a single afternoon session into an authentic, narrative-driven post.',
    ],
    transformation: 'Cleared 1.1M+ impressions on one post and opened immediate commercial partnership threads.',
    beforeAfter: [
      { label: 'Peak Post Reach', before: 'Routine reach', after: '1.1M+ impressions' },
      { label: 'Outcome', before: 'Cold outreach', after: 'Inbound strategic partnerships' },
    ],
    takeaways: [
      'Depth of truth outperforms volume of forgettable filler every single time.',
    ],
  },
  {
    slug: 'ross-cohen-brinc',
    clientName: 'Ross Cohen',
    role: 'Managing Partner',
    company: 'Brinc Search Partners',
    metric: '350K+',
    metricLabel: 'impressions in two months',
    summary: '350,919 impressions (+10,714%), 2,569 engagements, and immediate search mandates.',
    linkedinUrl: 'https://www.linkedin.com/in/',
    category: 'EXECUTIVE SEARCH',
    sourceLabel: 'Public Reference Case Benchmark',
    avatarInitials: 'RC',
    challenge: 'High-trust advisory firms win deals when existing decision-makers remember their judgment at the exact moment a search opens.',
    approach: [
      'Published tactical executive hiring insights and market breakdowns.',
      'Re-engaged warm 1st-degree network connections directly in the feed.',
    ],
    transformation: 'Delivered 350,919 impressions (+10,714%), 2,569 engagements (+3,852%), 997 new followers, and live search inquiries.',
    beforeAfter: [
      { label: '2-Month Impressions', before: 'Baseline', after: '350,919 (+10,714%)' },
      { label: 'Audience Growth', before: 'Static', after: '+997 followers (+16%)' },
    ],
    takeaways: [
      'Top-of-mind presence activates existing contacts who already trust you.',
    ],
  },
];

export const AI_SLOP_TELLS = [
  { num: 1, phrase: '🚀', label: 'The launch emoji' },
  { num: 2, phrase: "Here's the thing", label: '"Here\'s the thing"' },
  { num: 3, phrase: '—', label: 'The em dash cadence' },
  { num: 4, phrase: "it's not X, it's Y", label: "It's not X, it's Y" },
  { num: 5, phrase: 'Let that sink in.', label: '"Let that sink in"' },
  { num: 6, phrase: '👇', label: 'The pointing finger' },
];

export const FOUR_STAGE_PROCESS = [
  {
    id: '2.1',
    shortLabel: 'Your voice',
    headline: 'We study how you think before drafting a single sentence.',
    description: 'Past LinkedIn posts, podcast interviews, press features, YouTube talks, Substack notes, and personal war stories—we absorb everything before onboarding.',
    highlights: ['Podcast & video transcript mining', 'Vocabulary & cadence fingerprinting', 'Zero-cliché editorial guardrails', 'Signature contrarian POV catalog'],
  },
  {
    id: '2.2',
    shortLabel: 'Your market',
    headline: 'Next, we research your Ideal Customer Profile & buyer triggers.',
    description: 'We isolate exact target industries, company stages, buyer job titles, urgent operational pain points, and active market conversations.',
    highlights: ['VP / C-Suite / Founder ICP tiers', 'Buying-signal trigger taxonomy', 'Category positioning whitespace', 'Objection-busting content themes'],
  },
  {
    id: '2.3',
    shortLabel: 'Your writer',
    headline: 'Matched with a specialist writer fluent in your industry.',
    description: 'Zero junior generalists. Your editorial strategist and senior writer are chosen for domain fluency—whether B2B SaaS, AI tooling, FinTech, or Enterprise services.',
    highlights: ['Domain-matched senior strategist', 'Weekly 30-min voice extraction', 'Notion & Slack async approval flow', 'Strict human-crafted final pass'],
  },
  {
    id: '2.4',
    shortLabel: 'Your outbound',
    headline: 'Identify active buying signals and start real pipeline conversations.',
    description: 'We monitor decision-makers engaging with relevant category threads and your content, build verified ICP prospect lists, and run personalized outreach that books meetings.',
    highlights: ['Engagement & intent monitoring', 'Verified ICP prospect qualification', 'Context-first non-spam messaging', 'Direct calendar meeting booking'],
  },
];

export const SPECIALIST_WRITERS = [
  {
    name: 'Rocky Jacob',
    role: 'Founder & Lead Executive Strategist',
    specialty: 'B2B SaaS · Series A–B GTM',
    background: 'Direct 1:1 voice extraction & category positioning architect. Personally leads flagship accounts with zero handoffs to junior staff.',
    matched: true,
    avatar: '/rocky-jacob.jpg',
  },
  {
    name: 'Arjun Nair',
    role: 'Senior Technical Ghostwriter',
    specialty: 'AI Infrastructure · DevTools · Cloud',
    background: 'Translates engineering tradeoffs, latency benchmarks, and product build stories into authoritative executive essays.',
    matched: false,
    avatar: '',
  },
  {
    name: 'Elena Vance',
    role: 'Enterprise Editorial Director',
    specialty: 'FinTech · RevOps · Enterprise',
    background: 'Former B2B financial journalist shaping investor-grade thought leadership for institutional founders and COOs.',
    matched: false,
    avatar: '',
  },
  {
    name: 'Marcus Cole',
    role: 'Outbound & Signal Architect',
    specialty: 'ABM · Buying Signals · Pipeline',
    background: 'Builds buying-signal prospecting workflows connecting high-performing narrative posts to qualified enterprise demos.',
    matched: false,
    avatar: '',
  },
];

export const FOUNDER_OS_MODULES = [
  {
    num: '01',
    title: 'Brand strategy',
    desc: "Deciding clearly what you're known for in your market—and holding that commercial positioning line.",
    state: 'POSITIONED',
  },
  {
    num: '02',
    title: 'Weekly interview',
    desc: '30 minutes once a week. You talk through live deals and insights; it is the only time commitment required.',
    state: 'CAPTURED',
  },
  {
    num: '03',
    title: '5 posts a week',
    desc: 'Written strictly from what you actually said on the call—never robotic templates or hollow AI fluff.',
    state: 'WRITTEN',
  },
  {
    num: '04',
    title: 'Profile optimization',
    desc: 'Headline, visual banner, Featured conversion modules, and About rebuilt so decision-makers book.',
    state: 'CONVERTING',
  },
  {
    num: '05',
    title: 'ICP outreach',
    desc: 'Targeted connection requests and personalized messages triggered from verified buying signals.',
    state: 'OUTBOUND',
  },
  {
    num: '06',
    title: 'Inbox management',
    desc: 'We monitor replies, handle early qualification gracefully, and put qualified meetings on your calendar.',
    state: 'BOOKED',
  },
];

// Editable 4-Tier Pricing Architecture (reference values per CMS schema)
export const PRICING_TIERS_100M: PricingTier100M[] = [
  {
    id: 'growth',
    name: 'GROWTH',
    price: '$650',
    period: '/month',
    tagline: 'For founders starting to build consistent visibility and reach in their market.',
    ctaLabel: 'Book a Strategy Call',
    ctaHref: '/100m/book-a-call',
    features: [
      'Inbound engagement (strategic likes and comments)',
      'Outbound engagement inside ICP feeds',
      'Dedicated success manager via Slack',
      'Monthly performance analytics',
    ],
  },
  {
    id: 'outbound',
    name: 'LINKEDIN OUTBOUND',
    price: '$999',
    period: '/month',
    tagline: 'Turn LinkedIn activity and market intent into qualified sales conversations.',
    ctaLabel: 'Book a Strategy Call',
    ctaHref: '/100m/book-a-call',
    features: [
      'LinkedIn lead generation campaigns',
      'ICP targeting and lead qualification',
      'Buying-signal prospecting',
      'Personalized outreach that books meetings',
    ],
  },
  {
    id: 'founder-os',
    name: 'FOUNDER OS',
    price: '$3,999',
    period: '/month',
    tagline: 'The complete channel — content, strategy, profile, outbound, and inbox.',
    popular: true,
    ctaLabel: 'Book a Strategy Call',
    ctaHref: '/100m/founder-os',
    features: [
      'Everything in Growth',
      'Up to 5 human-written posts a week (plus visuals)',
      'Personal branding strategy & weekly interview',
      'Full LinkedIn profile optimization',
      'ICP outreach campaigns',
      'DM inbox management & meeting scheduling',
    ],
  },
  {
    id: 'enterprise',
    name: 'ENTERPRISE',
    price: 'Custom',
    period: 'pricing',
    tagline: 'For organizations putting multiple founders and executives on the channel.',
    ctaLabel: 'Contact For Custom Scope',
    ctaHref: '/100m/book-a-call',
    features: [
      'Everything in Founder OS',
      'Multi-founder executive content systems',
      'Full multi-profile channel management',
      'Dedicated editorial pod & executive reporting',
    ],
  },
];

// Authorized verified ACQSA AI testimonials
export const VERIFIED_TESTIMONIALS_100M = [
  {
    quote: 'ACQSA AI revolutionized our marketing efforts, generating over 7,000 verified leads and doubling our monthly demo bookings within 60 days.',
    name: 'Volodymyr Dybenko',
    title: 'CEO',
    company: 'Salee',
    metric: '7,000+ Leads • 2× Demo Bookings',
  },
  {
    quote: 'The team secured 100+ executive webinar attendees in just 3 days without ad spend, directly resulting in 5 high-value enterprise sales opportunities.',
    name: 'Ted Fluck',
    title: 'Marketing Lead',
    company: 'IGTD Philips',
    metric: '100+ Exec Attendees • $0 Ad Spend',
  },
  {
    quote: 'Incredible copywriting and messaging support with unmatched attention to detail, positioning, and psychological nuance. Highly recommended for any B2B team.',
    name: 'Helge Hoffmann',
    title: 'Creative Director',
    company: 'Ogilvy',
    metric: 'Strategic Copywriting & Positioning',
  },
  {
    quote: 'Thanks to their multichannel distribution strategy, my LinkedIn presence saw an immediate 50,000+ view surge, establishing immediate executive credibility.',
    name: 'Maya Schmid',
    title: 'Change Management Consultant',
    company: 'Schmid Consulting',
    metric: '50K+ Decision-Maker Reach',
  },
  {
    quote: 'Their LinkedIn outreach infrastructure and conversational follow-ups helped me close a major commercial real estate transaction with zero friction.',
    name: 'Syed Sikandar',
    title: 'Sales Manager',
    company: 'Commercial Capital',
    metric: 'Closed Enterprise Deal',
  },
  {
    quote: 'We never realized the immense power of structured multichannel outbound until ACQSA AI deployed our system. It doubled our revenue in just a few months.',
    name: 'Amber Staynings',
    title: 'CEO',
    company: 'Hurricane HL Ltd',
    metric: '2× Revenue Growth in 90 Days',
  },
];

export const FAQS_100M = [
  {
    num: '01',
    q: 'How soon can LinkedIn results be expected?',
    a: 'Most founders see stronger post reach, target-account profile views, and sharper engagement in the first 30 days. Compounding inbound pipeline and qualified sales conversations generally accelerate over days 60 to 90 once voice and positioning lock in.',
  },
  {
    num: '02',
    q: 'What is included in each service package?',
    a: 'Growth ($650/mo) handles inbound/outbound engagement and reach analytics. LinkedIn Outbound ($999/mo) runs ICP targeting, buying-signal prospecting, and personalized meeting outreach. Founder OS ($3,999/mo) runs the entire channel: brand strategy, weekly 30-min interviews, up to 5 posts/week, profile rebuild, outbound, and inbox handling. Enterprise scales across multiple executives.',
  },
  {
    num: '03',
    q: 'How much time does the founder need to commit?',
    a: 'Growth adds almost zero weekly lift since it supports your existing posts. Founder OS requires one focused 30-minute conversation each week plus ~10 minutes to review and approve prepared drafts.',
  },
  {
    num: '04',
    q: 'Is the service suitable for early-stage founders?',
    a: 'Yes, provided you have a clear B2B offer and target customer. Pre-seed to Series B founders often start with Growth or focused content pilots before expanding into full Founder OS multi-channel execution.',
  },
  {
    num: '05',
    q: 'Does the client approve content before publishing?',
    a: 'Always. You approve the brand strategy, every post draft, and outbound messaging angles before anything goes live on your profile. You retain complete editorial control.',
  },
  {
    num: '06',
    q: 'How is AI used in the content creation process?',
    a: 'We use AI strictly behind the scenes for interview transcription, competitor research aggregation, and signal clustering. Senior human strategists and writers craft, edit, and QA every post so nothing sounds like generic AI.',
  },
  {
    num: '07',
    q: 'What ongoing support does the client receive?',
    a: 'Every client receives a dedicated strategist/manager, direct Slack communication, weekly or bi-weekly alignment, monthly commercial signal reporting, and continuous voice calibration.',
  },
];

export const RESOURCES_100M: ResourceItem100M[] = [
  {
    slug: 'avoid-ai-accent-linkedin',
    category: 'guides',
    categoryLabel: 'Guides & How-Tos',
    title: 'How to Write LinkedIn Posts Without Sounding Like AI',
    description: 'Strip the six telltale LLM clichés, ground hooks in dated specifics, and publish insights that sound unmistakably human.',
    readTime: '6 min read',
    date: 'Dec 2026',
    tags: ['Guides', 'Voice', 'Editorial'],
    sections: [
      {
        heading: 'Spot the Six Robotic Tells',
        body: 'Readers immediately filter out posts relying on launch emojis, rhetorical "Here is the thing" setups, symmetrical "It is not X, it is Y" lines, and "Let that sink in" endings.',
      },
      {
        heading: 'Anchor Every Claim in Real Details',
        body: 'Replace generic observations with dated lessons: the exact objection from yesterday’s sales call, the real customer metric, or the mistake your team fixed last sprint.',
      },
    ],
  },
  {
    slug: 'founder-content-pipeline-system',
    category: 'guides',
    categoryLabel: 'Guides & How-Tos',
    title: 'Founder-Led LinkedIn Strategy: Turn Authority Into Pipeline',
    description: 'Build a three-pillar publishing and signal capture system that drives recurring inbound demos rather than empty views.',
    readTime: '8 min read',
    date: 'Dec 2026',
    tags: ['Strategy', 'Pipeline', 'B2B'],
    sections: [
      {
        heading: 'Three-Pillar Balance',
        body: 'Combine wide-reach industry truths (discovery), tactical customer teardowns (trust), and direct conversion assets (email capture & strategy calls).',
      },
    ],
  },
  {
    slug: 'linkedin-profile-conversion-guide',
    category: 'guides',
    categoryLabel: 'Guides & How-Tos',
    title: 'LinkedIn Profile Optimization Guide for B2B Founders',
    description: 'Transform your headline, banner, Featured section, and About copy into a zero-friction booking funnel.',
    readTime: '5 min read',
    date: 'Nov 2026',
    tags: ['Profile', 'Conversion'],
    sections: [
      {
        heading: 'Turn Your Profile From a Resume Into a Landing Page',
        body: 'Your visitor gives you four seconds. State exactly who you help, the measurable commercial shift you drive, proof points in Featured, and a clean booking link.',
      },
    ],
  },
  {
    slug: 'signal-based-linkedin-outbound',
    category: 'guides',
    categoryLabel: 'Guides & How-Tos',
    title: 'Signal-Based LinkedIn Outbound Playbook (No Pitch Slapping)',
    description: 'Identify prospects engaging with relevant category topics and initiate natural conversations that convert.',
    readTime: '7 min read',
    date: 'Nov 2026',
    tags: ['Outbound', 'ICP'],
    sections: [
      {
        heading: 'Trigger Outreach From Verified Activity',
        body: 'Monitor decision-makers commenting on competitor posts or asking category questions, then send brief, relevant notes anchored in that context.',
      },
    ],
  },
  {
    slug: 'founder-brand-voice-template',
    category: 'templates',
    categoryLabel: 'Templates & Checklists',
    title: 'Brand Voice Template for Founder LinkedIn Ghostwriting',
    description: 'Copyable brief defining vocabulary guardrails, contrarian opinions, story bank inputs, and ICP pain points.',
    readTime: 'Template',
    date: 'Dec 2026',
    tags: ['Templates', 'Ghostwriting'],
    copyableTemplate: `FOUNDER VOICE BRIEF\n1. Banned AI Clichés: "Let that sink in", "Here's the thing", "Game-changer", 🚀👇\n2. Core Contrarian POVs:\n   - Common market belief we disagree with:\n3. Three Anchor War Stories (Numbers, Dates, Tradeoffs):\n   - Story 1:\n   - Story 2:\n4. Ideal Customer Profile (ICP) & #1 Revenue Bottleneck:\n   - Role & Stage:\n   - Acute Problem:\n5. Conversion Path (Strategy Call / Audit / Newsletter):`,
    sections: [
      {
        heading: 'How to Complete This Brief',
        body: 'Answer each prompt honestly in 10 minutes or record a voice note. Strong inputs guarantee strong first drafts.',
      },
    ],
  },
  {
    slug: 'linkedin-content-calendar-template',
    category: 'templates',
    categoryLabel: 'Templates & Checklists',
    title: '5-Day Weekly LinkedIn Content Calendar & Approval Checklist',
    description: 'Editable weekly publishing structure balancing reach hooks, buyer teardowns, and direct commercial offers.',
    readTime: 'Checklist',
    date: 'Nov 2026',
    tags: ['Templates', 'Workflow'],
    copyableTemplate: `MON (Problem Teardown): Break down 1 costly ICP bottleneck & real fix.\nTUE (Contrarian POV): Challenge an outdated playbook in your space.\nWED (Founder Lesson): Honest story from hiring, shipping, or closing.\nTHU (Framework / Playbook): Visual breakdown buyers save & share internally.\nFRI (Offer & Social Proof): Share client outcome + invite qualified DMs / calls.`,
    sections: [
      {
        heading: 'Editorial Balance Rules',
        body: 'Never stack five product pitches or five broad personal stories back-to-back. Rotate buyer education with human perspective.',
      },
    ],
  },
  {
    slug: 'linkedin-ghostwriter-vs-diy',
    category: 'buying-guides',
    categoryLabel: 'Buying Guides & Comparisons',
    title: 'LinkedIn Ghostwriter vs. Writing In-House: Honest Cost Comparison',
    description: 'Compare executive time value, freelancer pricing, internal hires, and full-service agency economics.',
    readTime: '9 min read',
    date: 'Dec 2026',
    tags: ['Buying Guides', 'ROI'],
    sections: [
      {
        heading: 'Decision Framework by Stage',
        body: 'Pre-product founders should write personally while finding product-market fit. Post-PMF founders whose hours are highest-leverage in sales and product benefit from managed voice capture.',
      },
    ],
  },
  {
    slug: 'linkedin-management-pricing-2026',
    category: 'buying-guides',
    categoryLabel: 'Buying Guides & Comparisons',
    title: 'B2B LinkedIn Growth Agency Pricing Guide ($650 to Custom Enterprise)',
    description: 'Break down distribution retainers, outbound lead generation, and end-to-end Founder OS packages clearly.',
    readTime: '7 min read',
    date: 'Nov 2026',
    tags: ['Pricing', 'Comparison'],
    sections: [
      {
        heading: 'Evaluate Scope Before Retainer',
        body: 'Separate distribution support ($650/mo), outbound campaigns ($999/mo), and full strategy + 5×/week human ghostwriting + inbox management ($3,999/mo).',
      },
    ],
  },
  {
    slug: 'hidden-buyers-linkedin-attribution',
    category: 'insights',
    categoryLabel: 'Blog & Insights',
    title: 'Hidden Buyers & Dark Social Attribution on LinkedIn',
    description: 'Why enterprise VPs rarely tap "like"—yet cite your posts on closed-won discovery calls.',
    readTime: '5 min read',
    date: 'Dec 2026',
    tags: ['Insights', 'Attribution'],
    sections: [
      {
        heading: 'Optimize for Silent Lurkers',
        body: 'Executive buyers read without clicking engage. Write clearly for the decision-maker holding budget rather than chasing superficial applause.',
      },
    ],
  },
  {
    slug: 'viral-vs-profitable-brand',
    category: 'insights',
    categoryLabel: 'Blog & Insights',
    title: 'Viral Brand vs. Profitable, Algorithm-Proof Brand',
    description: 'Views get reach; profitable positioning wins clients; owned assets create independence from feed shifts.',
    readTime: '4 min read',
    date: 'Oct 2026',
    tags: ['Insights', 'Founder Brand'],
    sections: [
      {
        heading: 'Why All Three Matter',
        body: 'Build attention through relatable truths, start buyer conversations via teardowns, and convert traffic into owned newsletter and CRM assets.',
      },
    ],
  },
  {
    slug: 'linkedin-profile-audit-toolkit',
    category: 'tools',
    categoryLabel: 'Tools',
    title: 'LinkedIn Profile Audit & 9-Area Scorecard Toolkit',
    description: 'Interactive 9-point scorecard + copyable AI audit prompt to evaluate buyer clarity and booking flow.',
    readTime: 'Interactive Tool',
    date: '2026',
    tags: ['Tools', 'Audit'],
    sections: [
      {
        heading: '9 Profile Conversion Areas',
        body: 'Audits Headline Clarity, Banner Fit, Portrait Trust, Featured CTA, About Hook, Experience Proof, Pin Quality, Connection Friction, and Direct Calendar Path.',
      },
    ],
  },
];

export const LINKEDIN_AUDIT_PROMPT = `Act as a senior B2B LinkedIn positioning strategist.
Audit my LinkedIn profile specifically for converting my Ideal Customer Profile: [INSERT YOUR ICP, e.g., US/UK Series A–B SaaS CEOs].

Score each of these 9 areas (1–10), quote exact weak lines, and suggest human-sounding rewrites with zero AI clichés:
1. Headline Clarity (Who + Outcome)
2. Banner Positioning & Offer Alignment
3. About Section Hook & Problem Resonance
4. Featured Section Lead / Call Conversion
5. Experience Copy (Outcomes vs Resume Bullets)
6. Post Voice & Anti-Generic Specificity
7. Credibility Proof (Clients, Case Studies, Numbers)
8. Friction-Free Next Step / CTA
9. Top 3 Priority Fixes This Week

PROFILE CONTENT:
[PASTE HEADLINE, ABOUT, FEATURED, AND LAST 3 POSTS]`;

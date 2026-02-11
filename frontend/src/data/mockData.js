export const navLinks = [
  { label: 'All Pages', href: '#', hasDropdown: true },
  { label: 'About', href: '#about' },
  { label: 'Atifiliation', href: '#attribution' },
];

export const heroData = {
  badge: { label: 'New', text: 'Upcoming version 2.0' },
  heading: 'Launch your startup idea in 48 hours.',
  subheading: 'Built for SaaS founders, solo creators, and lean agencies who need to launch fast look polished, and make a bold impression from day one.',
  cta: 'Start Building',
  reviews: {
    count: '2.4k+ Reviews',
    rating: '5.0',
    avatars: [
      'https://framerusercontent.com/images/SqNwL1Tw7L1E0WNkpyNItGDs.png?width=512&height=512',
      'https://framerusercontent.com/images/FaQR5JopfGvV9PdVkQKdqdkM4Y.png?width=512&height=512',
      'https://framerusercontent.com/images/j5beBC8E1nADaydjfFw27YLtUyQ.png?width=512&height=512',
    ],
  },
  dashboardImage: 'https://framerusercontent.com/images/HMM78V7QyElZ1rgeuwTqXVh2r4.png?width=4080&height=2959',
};

export const benefitsData = {
  badge: 'Benefits',
  heading: 'Your entire team, in one AI.',
  subheading: 'Stop hiring expensive agencies. Urman gives you every role you need to launch',
  items: [
    {
      icon: 'Zap',
      title: 'Instant Strategy',
      description: 'Chat with AI to refine your idea, analyze competitors, and find your ideal customer profile in minutes.',
    },
    {
      icon: 'Code',
      title: 'Production Code',
      description: 'Urman generates clean Next.js & Supabase code. Auth, payments, and database—already set up.',
    },
    {
      icon: 'Layout',
      title: 'High-Converting UI',
      description: 'Get beautiful, responsive landing pages tailored to your niche. Designed to sell, not just look good.',
    },
    {
      icon: 'Send',
      title: 'Marketing Autopilot',
      description: 'Generate 30 days of social content, email sequences, and ad copy to get your first users.',
    },
    {
      icon: 'Rocket',
      title: 'Lightning-Fast Export',
      description: 'No bloated code. Get a lightweight, SEO-optimized Next.js repository that scores 100 on PageSpeed Insights the moment you deploy.',
    },
  ],
};

export const featuresData = {
  badge: 'Features',
  heading: 'AI-driven features',
  subheading: 'AI-driven features crafted to launch faster, and help you grow without slowing down.',
  items: [
    {
      badge: 'Strategy first',
      title: 'Stop overthinking. Start validating.',
      description: 'Most startups fail because they build without a plan. Urman\'s AI brainstorms with you to validate your concept before you write a single line of code. Get a clear roadmap and market insights instantly.',
      cta: 'Try Brainstorming',
      image: 'https://framerusercontent.com/images/fJMMzQWbchAcNrvxPyjySeQcU.png?width=1260&height=1170',
      imagePosition: 'left',
    },
    {
      badge: 'No-code required',
      title: 'A CTO in your pocket. No equity required.',
      description: 'Don\'t let a lack of coding skills stop you. Urman generates production-ready features for your MVP. From user authentication to Stripe payments, simply copy-paste the code and deploy.',
      cta: 'Generate Code',
      image: 'https://framerusercontent.com/images/6rjXtbd8E2FHwFV3zjojDd9QI.png?width=840&height=780',
      imagePosition: 'right',
    },
  ],
};

export const howToLaunchData = {
  badge: 'How it works',
  heading: 'How to launch',
  subheading: 'The fastest path from napkin scribble to paying customers.',
  steps: [
    {
      number: '01',
      title: 'Describe your idea',
      description: 'Type your startup concept into Urman. The more details, the better.',
    },
    {
      number: '02',
      title: 'Generate MVP',
      description: 'Watch AI build your landing page, strategy, and backend code instantly.',
    },
    {
      number: '03',
      title: 'Deploy & Scale',
      description: 'Export your code, paste your content, and launch to the world.',
    },
  ],
};

export const testimonialsData = {
  badge: 'Testimonials',
  heading: 'Trusted by Founders',
  subheading: 'See how SaaS founders and lean teams are using our AI tools to launch smarter.',
  items: [
    {
      avatar: 'https://framerusercontent.com/images/JOhZVi7Rr2ElH4vABwcakPIraM.svg?width=48&height=49',
      name: 'Alex Carter',
      role: 'Founder at LaunchWise',
      rating: 5.0,
      quote: '"I built a site for my SaaS launch in one evening. the AI suggestions saved hours, and the design looked like I hired a top agency."',
    },
    {
      avatar: 'https://framerusercontent.com/images/ynCRDN2xYfbCsVzPbOzu71Olj9Y.svg?width=48&height=49',
      name: 'Ayaan Malik',
      role: 'Growth Strategist at StartPilot',
      rating: 5.0,
      quote: '"Finally, a site builder that doesn\'t look generic. the templates are sharp, fast, to convert. my startup\'s landing page was live in a day."',
    },
    {
      avatar: 'https://framerusercontent.com/images/2YnnO7XytYzigybgVjeGB0qsvzo.svg?width=49&height=49',
      name: 'Rajiv Sharma',
      role: 'QuickFlow Solo SaaS Builder',
      rating: 5.0,
      quote: '"This helped me look like a legit brand from day one. clients were impressed and 3 calls right after site launching. Great work!"',
    },
  ],
};

export const pricingData = {
  badge: 'Pricing',
  heading: 'Pick a plan. build smarter',
  subheading: 'Choose a plan that scales with your vision built for solo founders, much cheaper than a co-founder. Cancel anytime',
  plans: [
    {
      name: 'Starter',
      price: '$29',
      period: '/ month',
      description: 'Perfect for validating one idea.',
      cta: 'Get Started Now',
      highlighted: false,
      features: [
        '1 Active Startup Project',
        '5 AI Concept Generations',
        'Standard Landing Page',
        'Essential Export',
        'Urman Watermark',
        'Community Support',
      ],
    },
    {
      name: 'Pro',
      price: '$59',
      period: '/ month',
      description: 'Launching a functional MVP.',
      cta: 'Get Started Now',
      highlighted: true,
      saveBadge: 'Save 20%',
      features: [
        '3 Active Startup Projects',
        'Unlimited AI Brainstorming',
        '2 Full MVP Generations',
        'Watermark removed',
        '30-Day Marketing Pack',
        'Priority Email Support 24/24h',
      ],
    },
    {
      name: 'Agency',
      price: '$149',
      period: '/ month',
      description: 'Speed and scale for power users.',
      cta: 'Get Started Now',
      highlighted: false,
      features: [
        'Unlimited Projects',
        'Unlimited MVP Generations',
        'Custom Tech Stack',
        'Advanced AI Features',
        '1-on-1 Setup Call',
        'Early Access to new AI models',
      ],
    },
  ],
};

export const faqData = {
  badge: 'FAQs',
  heading: 'Frequently Asked Questions',
  subheading: 'From setup to support, here are the answers you need to launch faster with confidence.',
  cta: 'Get Started',
  items: [
    {
      question: 'Do I need design or coding experience to use this?',
      answer: 'More than just SaaS—perfect for creators, freelancers, and agencies who want sleek, high-performing sites fast.',
    },
    {
      question: 'Can I customize everything in the template?',
      answer: 'Yes, every element is fully customizable. Change colors, fonts, layouts, and content to match your brand perfectly.',
    },
    {
      question: 'Is this template only for SaaS founders?',
      answer: 'Not at all. While it\'s optimized for SaaS, it works great for agencies, freelancers, and any digital product launch.',
    },
    {
      question: 'How fast can I get my site live?',
      answer: 'Most users launch within 48 hours. With AI-assisted content and pre-built sections, you can go live even faster.',
    },
    {
      question: 'Can I use this for client projects?',
      answer: 'Absolutely. Our Agency plan is specifically designed for teams managing multiple client projects simultaneously.',
    },
    {
      question: 'Is Framer free to use with this template?',
      answer: 'Framer offers a free plan that works with this template. For custom domains and advanced features, you\'ll need a Framer paid plan.',
    },
  ],
};

export const ctaData = {
  heading: 'Let AI take the busywork off your team\'s plate',
  subheading: 'From dispatching and documents to messages and reports automate the tasks your team shouldn\'t be doing manually.',
  cta: 'Build My Site',
  image: 'https://framerusercontent.com/images/LjoxM75Qd30oQtgpVAY3zPBwI.png',
};

export const footerData = {
  brand: 'Urman',
  tagline: 'AI-powered content template designed to help you create sleek, high-performing sites fast.',
  columns: [
    {
      title: 'Company',
      links: ['Team', 'About', 'Pricing', 'Blog', 'Data Privacy'],
    },
    {
      title: 'Product',
      links: ['Features', 'Pricing', 'Customers', 'Changelog', 'Privacy Policy'],
    },
  ],
  newsletter: {
    title: 'Newsletter',
    description: 'Get weekly product updates, real builders and tips delivered straight to your inbox.',
    placeholder: 'Email address',
    cta: 'Subscribe',
  },
  copyright: '© 2025 Urman. All rights reserved.',
  poweredBy: 'Powered by Framer',
};

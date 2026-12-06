// Site-wide settings. Change these here and every page picks them up.
export const SITE = {
  url: 'https://ruth-dm.co.uk',
  name: 'Ruth Dillon-Mansfield',
  shortName: 'Ruth',
  tagline: 'Growth partner to tech start-ups and scale-ups.',
  linkedin: 'https://www.linkedin.com/in/ruthdillonmansfield/',
  ga4: 'G-G2TJKB5RYW',
  adsenseClient: 'ca-pub-9909375514975052',
  // The display ad unit used inside posts ("ruth-dm posts" in AdSense). Leave empty to show no ads in posts.
  adsenseSlot: '6693465388',
  postsPerPage: 12,
};

// The seven categories. Colours are the dot/text colour and the tint behind it.
export const TOPICS = {
  Philosophy: { slug: 'philosophy', color: '#BA2B4A', tint: '#FBE9EC' },
  Science: { slug: 'science', color: '#A8366A', tint: '#F8E6EF' },
  Business: { slug: 'business', color: '#96501F', tint: '#FBEDE3' },
  Tech: { slug: 'tech', color: '#4A585D', tint: '#E9EEEF' },
  // listed: false keeps the page and its posts live, but leaves it out of the category chips
  Equality: { slug: 'equality', color: '#1E6B5C', tint: '#E2F2EC', listed: false },
  Careers: { slug: 'careers', color: '#5B3F72', tint: '#EEE8F3', listed: false },
  General: { slug: 'general', color: '#5E6E74', tint: '#F0F3F2', listed: false },
} as const;
export type Topic = keyof typeof TOPICS;

// The line under each category page title. {n} becomes the number of posts.
export const TOPIC_INTROS: Record<string, string> = {
  Philosophy: '{n} posts on metaphysics, mind, logic and the odd paradox. The rabbit hole I fall down most often.',
  Science: '{n} posts on the universe, the very small and the very big, and everything in between that I find hard to stop reading about.',
  Business: '{n} posts on growth, start-ups, SEO and the metrics that actually matter.',
  Tech: '{n} posts on code, the web and building things, mostly from my engineering days.',
  Equality: '{n} posts on inclusion, representation, identity and doing better by each other, at work and beyond.',
  Careers: '{n} posts on managing people, being managed, getting into tech and finding your way once you\'re there.',
  General: '{n} posts that refused to fit anywhere else in my corner of curiosity, but that I still wanted to keep.',
};
export const TOPIC_NAMES = Object.keys(TOPICS) as Topic[];
// The categories offered as chips on the home page, the writing page and category pages.
export const LISTED_TOPICS = TOPIC_NAMES.filter((t) => (TOPICS[t] as { listed?: boolean }).listed !== false);

// "Surprise me" picks one of these at random. Post slugs; the build fails if one doesn't exist.
export const SURPRISE = [
  'why-you-should-read-black-and-british-by-david-olusoga',
  'the-ship-of-theseus',
  'how-to-argue-numbers-dont-exist',
  'the-special-composition-question',
  'meaning-and-truthmakers-in-existence-monism',
  'what-is-consciousness',
  'what-is-art',
  'what-is-paraconsistent-logic',
  'virtues-and-vices-of-ockhams-razor-philosophy',
  'is-photography-really-art-scruton',
  'do-objects-exist-independently-of-spacetime-supersubstantivalism',
  'what-is-the-buddhist-concept-of-emptiness',
  'quine-on-de-re-modality',
  'do-numbers-exist',
  'what-is-an-object',
  'celebrating-david-lewis-modal-realism',
  'anything-follows-from-a-contradiction',
  'welcome-to-the-multiverse',
  'book-review-immune-philipp-dettmer',
  'what-will-happen-when-betelgeuse-goes-supernova',
  'what-is-antimatter',
  'integrated-information-theory',
  'how-long-will-life-be-possible-for',
  'the-optimal-stopping-problem',
];

// "Currently wondering" questions. Each points at a post by its slug.
export const WONDERING = [
  { text: 'Is a ship with every plank replaced still the same ship?', slug: 'the-ship-of-theseus', label: 'The Ship of Theseus' },
  { text: 'Do numbers actually exist?', slug: 'how-to-argue-numbers-dont-exist', label: "How to Argue Numbers Don't Exist" },
  { text: 'Where has all the antimatter gone?', slug: 'what-is-antimatter', label: 'What Is Antimatter?' },
  { text: 'What are things actually empty of?', slug: 'what-is-the-buddhist-concept-of-emptiness', label: 'An Introduction to Emptiness' },
  { text: 'When do lots of little things make one big thing?', slug: 'the-special-composition-question', label: 'The Special Composition Question' },
  { text: 'Does anything really follow from a contradiction?', slug: 'anything-follows-from-a-contradiction', label: 'The Principle of Explosion' },
  { text: "Why is there something it's like to be you?", slug: 'what-is-consciousness', label: 'What Does it Really Mean to be Conscious?' },
  { text: 'Is the multiverse sci-fi or science?', slug: 'welcome-to-the-multiverse', label: 'Welcome to the Multiverse' },
  { text: 'Could we ever create consciousness in a machine?', slug: 'could-ai-ever-be-sentient', label: 'Could AI Ever Be Sentient?' },
  { text: 'When should you stop looking and start leaping?', slug: 'the-optimal-stopping-problem', label: 'Optimal Stopping' },
];

// "Popular" list on the home page, in order. Slugs of posts.
export const POPULAR = [
  'how-to-ask-about-gender-in-forms-respectfully',
  'what-is-the-buddhist-concept-of-emptiness',
  'what-is-art',
  'the-ship-of-theseus',
  'welcome-to-the-multiverse',
];

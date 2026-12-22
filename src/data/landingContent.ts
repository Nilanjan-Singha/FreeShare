import paperbackBooksImg from '../assets/landing/paperback-books.jpg';
import teddyBearsImg from '../assets/landing/teddy-bears.jpg';
import ceramicPlatesImg from '../assets/landing/ceramic-plates.jpg';
import bicycleImg from '../assets/landing/bicycle.jpg';
import assortedToysImg from '../assets/landing/assorted-toys.jpg';
import pottedPlantImg from '../assets/landing/potted-plant.jpg';

import hardbackBooksImg from '../assets/landing/hardback-books.jpg';
import woodenFurnitureImg from '../assets/landing/wooden-furniture.jpg';
import potsAndPansImg from '../assets/landing/pots-and-pans.jpg';
import sportsKitImg from '../assets/landing/sports-kit.jpg';
import electronicsImg from '../assets/landing/electronics.jpg';
import boardGamesImg from '../assets/landing/board-games.jpg';

import communityNeighbourhoodsImg from '../assets/landing/community-neighbourhoods.jpg';
import communityCollegesImg from '../assets/landing/community-colleges.jpg';
import communityWorkplacesImg from '../assets/landing/community-workplaces.jpg';
import communityClubsImg from '../assets/landing/community-clubs.jpg';

import moreWaysKarmaImg from '../assets/landing/more-ways-karma.jpg';
import moreWaysHelpingHandsImg from '../assets/landing/more-ways-helping-hands.jpg';
import moreWaysCommunityDrivesImg from '../assets/landing/more-ways-community-drives.jpg';
import moreWaysImpactTrackingImg from '../assets/landing/more-ways-impact-tracking.jpg';

import problemForgottenThingsImg from '../assets/landing/problem-forgotten-things.jpg';
import problemUnmetNeedsImg from '../assets/landing/problem-unmet-needs.jpg';
import problemUnnecessaryWasteImg from '../assets/landing/problem-unnecessary-waste.jpg';

import howShareImg from '../assets/landing/how-share.jpg';
import howDiscoverImg from '../assets/landing/how-discover.jpg';
import howPassItOnImg from '../assets/landing/how-pass-it-on.jpg';
import impactCommunityImg from '../assets/landing/impact-community.jpg';
import impactPlanetImg from '../assets/landing/impact-planet.jpg';

export type IllustrationTone = 'green' | 'warm' | 'blue';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeroStripImage {
  src: string;
  alt: string;
  height: number;
}

export interface IllustrationCardItem {
  id: string;
  title: string;
  description: string;
  illustrationLabel: string;
  tone: IllustrationTone;
  wide?: boolean;
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
}

export interface StepItem {
  id: string;
  title: string;
  description: string;
  photoLabel: string;
  image?: string;
  imageAlt?: string;
}

export interface CommunityItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  examples: string[];
  image: string;
  alt: string;
}

export interface ImpactStepItem {
  id: string;
  label: string;
  value: string;
  title: string;
  description: string;
  tone: IllustrationTone;
  image?: string;
  imageAlt?: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'How it works', href: '#how' },
  { label: 'Communities', href: '#communities' },
  { label: 'Our impact', href: '#impact' },
  { label: 'About', href: '#about' },
];

export const HERO_GROUPS: string[] = [
  'Neighbourhoods',
  'Societies',
  'Campuses',
  'Hostels',
  'Workplaces',
  'Clubs',
];

export const HERO_STRIP_IMAGES: HeroStripImage[] = [
  { src: paperbackBooksImg, alt: 'Paperback books', height: 250 },
  { src: teddyBearsImg, alt: 'Teddy bears', height: 210 },
  { src: ceramicPlatesImg, alt: 'Ceramic plates', height: 230 },
  { src: bicycleImg, alt: 'A bicycle', height: 280 },
  { src: assortedToysImg, alt: 'Assorted toys', height: 220 },
  { src: pottedPlantImg, alt: 'A potted plant', height: 250 },
];

export const PROBLEM_CARDS: IllustrationCardItem[] = [
  {
    id: 'forgotten-things',
    title: 'Forgotten things',
    description: 'Useful possessions sit unused in homes, hostels and offices.',
    illustrationLabel: 'Illustration: a box in an attic',
    tone: 'green',
    image: problemForgottenThingsImg,
    imageAlt: 'Cardboard boxes stacked in a wooden attic',
    imageFit: 'cover',
  },
  {
    id: 'unmet-needs',
    title: 'Unmet needs',
    description: 'Someone nearby needs what another person no longer uses.',
    illustrationLabel: 'Illustration: a neighbour searching',
    tone: 'warm',
    image: problemUnmetNeedsImg,
    imageAlt: 'People placing their hands together in support',
    imageFit: 'cover',
  },
  {
    id: 'unnecessary-waste',
    title: 'Unnecessary waste',
    description: 'Things get thrown away while they still have life in them.',
    illustrationLabel: 'Illustration: a full bin',
    tone: 'blue',
    image: problemUnnecessaryWasteImg,
    imageAlt: 'Overflowing waste bins lined up outdoors',
    imageFit: 'cover',
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    id: 'share',
    title: '1. Share',
    description: 'List things you no longer need and make them available to others.',
    photoLabel: 'Photographing items to list',
    image: howShareImg,
    imageAlt: 'Person photographing a wooden stool and books at home to list on FreeShare',
  },
  {
    id: 'discover',
    title: '2. Discover',
    description: 'Find useful things from people, neighbourhoods and communities.',
    photoLabel: 'Browsing nearby items',
    image: howDiscoverImg,
    imageAlt: 'Person relaxing on a sofa browsing items on a smartphone',
  },
  {
    id: 'pass-it-on',
    title: '3. Pass it on',
    description: 'Connect, arrange a handover and give an item another life.',
    photoLabel: 'A handover at the door',
    image: howPassItOnImg,
    imageAlt: 'Two smiling people handing over a gift box',
  },
];

export const CATEGORY_ITEMS: CategoryItem[] = [
  {
    id: 'books',
    name: 'Books and learning',
    examples: ['Textbooks', 'Novels', 'Notebooks', 'Study lamp'],
    image: hardbackBooksImg,
    alt: 'Stacked hardback books',
  },
  {
    id: 'furniture',
    name: 'Furniture',
    examples: ['Chairs', 'Study table', 'Shelves', 'Mattress'],
    image: woodenFurnitureImg,
    alt: 'Wooden chairs and a dresser',
  },
  {
    id: 'home-essentials',
    name: 'Home essentials',
    examples: ['Kettle', 'Cookware', 'Cooler', 'Buckets'],
    image: potsAndPansImg,
    alt: 'Pots and pans hanging on a rail',
  },
  {
    id: 'sports',
    name: 'Sports and outdoors',
    examples: ['Cycle', 'Rackets', 'Cricket bat', 'Backpack'],
    image: sportsKitImg,
    alt: 'Football boots, ball and kit',
  },
  {
    id: 'electronics',
    name: 'Electronics',
    examples: ['Monitor', 'Speakers', 'Keyboard', 'Chargers'],
    image: electronicsImg,
    alt: 'Headphones, phone and camera',
  },
  {
    id: 'toys',
    name: 'Toys and games',
    examples: ['Board games', 'Soft toys', 'Puzzles', 'Building blocks'],
    image: boardGamesImg,
    alt: 'A stack of board games',
  },
];

export const COMMUNITY_ITEMS: CommunityItem[] = [
  {
    id: 'neighbourhoods',
    tag: 'Neighbourhoods',
    title: 'Neighbourhoods and societies',
    description: 'Appliances, furniture, books and everyday essentials, from residents nearby.',
    image: communityNeighbourhoodsImg,
    alt: 'Residents relaxing together in a sunlit courtyard garden',
  },
  {
    id: 'colleges',
    tag: 'Campuses',
    title: 'Colleges and campuses',
    description: 'Pass on books, cycles, coolers and hostel essentials.',
    image: communityCollegesImg,
    alt: 'Students studying and sketching together on a college campus lawn',
  },
  {
    id: 'workplaces',
    tag: 'Workplaces',
    title: 'Workplaces and organisations',
    description: 'Redistribute useful supplies and use resources responsibly.',
    image: communityWorkplacesImg,
    alt: 'Colleagues gathered around a meeting table during a workplace session',
  },
  {
    id: 'clubs',
    tag: 'Clubs',
    title: 'Clubs and interest groups',
    description: 'Exchange equipment, books and more with people who share your interests.',
    image: communityClubsImg,
    alt: 'Friends and club members playing a card game together around a table',
  },
];

export const IMPACT_STEPS: ImpactStepItem[] = [
  {
    id: 'items',
    label: 'Items',
    value: '—',
    title: 'Items given another life',
    description: 'It starts with one handover.',
    tone: 'green',
  },
  {
    id: 'people',
    label: 'People',
    value: '—',
    title: 'People taking part',
    description: 'Each one brings in givers and receivers.',
    tone: 'warm',
  },
  {
    id: 'community',
    label: 'Community',
    value: '—',
    title: 'Communities involved',
    description: 'Sharing spreads across campuses and societies.',
    tone: 'blue',
    image: impactCommunityImg,
    imageAlt: 'Illustration of neighborhood houses around a shared tree',
  },
  {
    id: 'planet',
    label: 'Planet',
    value: '—',
    title: 'Estimated waste avoided',
    description: 'Together, less ends up thrown away.',
    tone: 'green',
    image: impactPlanetImg,
    imageAlt: 'Illustration of a green globe sprouting botanical leaves',
  },
];

export const MORE_WAYS_CARDS: IllustrationCardItem[] = [
  {
    id: 'helping-hands',
    title: 'Helping hands',
    description: 'Optional logistics partners for bulky items.',
    illustrationLabel: 'Illustration: two people lifting a sofa',
    tone: 'warm',
    wide: true,
    image: moreWaysHelpingHandsImg,
    imageAlt: 'Two people lifting a sofa together',
    imageFit: 'cover',
  },
  {
    id: 'karma',
    title: 'Karma and recognition',
    description: 'Celebrate the people who make sharing happen.',
    illustrationLabel: 'Illustration: a thank-you badge',
    tone: 'green',
    image: moreWaysKarmaImg,
    imageAlt: 'Mobile leaderboard showing top community sharers',
    imageFit: 'cover',
    imageBg: '#FDF3CC',
  },
  {
    id: 'impact-tracking',
    title: 'Impact tracking',
    description: 'See the difference your community makes.',
    illustrationLabel: 'Illustration: a growing tree',
    tone: 'green',
    image: moreWaysImpactTrackingImg,
    imageAlt: 'Green fingerprint tree representing community impact',
    imageFit: 'contain',
    imageBg: '#F6F5E8',
  },
  {
    id: 'community-drives',
    title: 'Community drives',
    description: 'Organise local sharing events and collections.',
    illustrationLabel: 'Illustration: a collection table',
    tone: 'blue',
    wide: true,
    image: moreWaysCommunityDrivesImg,
    imageAlt: 'Volunteers participating in a local community collection drive',
    imageFit: 'cover',
  },
];

export const FOOTER_LINKS: NavLinkItem[] = [
  { label: 'How it works', href: '#how' },
  { label: 'Communities', href: '#communities' },
  { label: 'About', href: '#about' },
  { label: 'Safety', href: '#' },
  { label: 'Contact', href: '#' },
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
];

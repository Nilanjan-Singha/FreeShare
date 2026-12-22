import paperbackBooksImg from '../assets/landing/paperback-books.jpg';
import hardbackBooksImg from '../assets/landing/hardback-books.jpg';
import woodenFurnitureImg from '../assets/landing/wooden-furniture.jpg';
import potsAndPansImg from '../assets/landing/pots-and-pans.jpg';
import sportsKitImg from '../assets/landing/sports-kit.jpg';
import electronicsImg from '../assets/landing/electronics.jpg';
import boardGamesImg from '../assets/landing/board-games.jpg';
import teddyBearsImg from '../assets/landing/teddy-bears.jpg';
import ceramicPlatesImg from '../assets/landing/ceramic-plates.jpg';
import bicycleImg from '../assets/landing/bicycle.jpg';
import assortedToysImg from '../assets/landing/assorted-toys.jpg';
import pottedPlantImg from '../assets/landing/potted-plant.jpg';
import howShareImg from '../assets/landing/how-share.jpg';
import communityNeighbourhoodsImg from '../assets/landing/community-neighbourhoods.jpg';
import communityCollegesImg from '../assets/landing/community-colleges.jpg';

export type AppTab = 'home' | 'chat' | 'community' | 'profile' | 'settings';

export type HomeCategoryId =
  | 'all'
  | 'books'
  | 'furniture'
  | 'home-essentials'
  | 'sports'
  | 'electronics'
  | 'toys'
  | 'plants'
  | 'kitchen'
  | 'study'
  | 'clothing'
  | 'stationery'
  | 'pet-care';

export interface HomeCategoryTab {
  id: HomeCategoryId;
  label: string;
}

export interface SharedItem {
  id: string;
  title: string;
  category: Exclude<HomeCategoryId, 'all'>;
  condition: 'Like new' | 'Gently used' | 'Good condition';
  distance: string;
  community: string;
  giver: string;
  postedAgo: string;
  image: string;
  imageAlt: string;
  section: 'new' | 'featured' | 'nearby';
  isFeaturedCard?: boolean;
  isNew?: boolean;
}

export interface ChatThread {
  id: string;
  name: string;
  item: string;
  preview: string;
  time: string;
  unread?: number;
  community: string;
}

export const POPULAR_CATEGORIES: {
  id: Exclude<HomeCategoryId, 'all'>;
  label: string;
  count: string;
  tone: 'green' | 'warm' | 'blue' | 'plum';
  image: string;
}[] = [
  {
    id: 'books',
    label: 'Books & learning',
    count: '38 items nearby',
    tone: 'green',
    image: paperbackBooksImg,
  },
  {
    id: 'kitchen',
    label: 'Kitchen & dining',
    count: '24 items nearby',
    tone: 'warm',
    image: ceramicPlatesImg,
  },
  {
    id: 'furniture',
    label: 'Furniture',
    count: '16 items nearby',
    tone: 'blue',
    image: woodenFurnitureImg,
  },
  {
    id: 'sports',
    label: 'Sports & outdoors',
    count: '19 items nearby',
    tone: 'plum',
    image: sportsKitImg,
  },
];

export const HOME_CATEGORY_TABS: HomeCategoryTab[] = [
  { id: 'all', label: 'All items' },
  { id: 'books', label: 'Books & learning' },
  { id: 'furniture', label: 'Furniture' },
  { id: 'home-essentials', label: 'Home essentials' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'study', label: 'Study & desk' },
  { id: 'sports', label: 'Sports & outdoors' },
  { id: 'electronics', label: 'Electronics' },
  { id: 'toys', label: 'Toys & games' },
  { id: 'plants', label: 'Plants' },
  { id: 'clothing', label: 'Clothing' },
  { id: 'stationery', label: 'Stationery' },
  { id: 'pet-care', label: 'Pet care' },
];

export const SHARED_ITEMS: SharedItem[] = [
  {
    id: 'paperback-bundle',
    title: 'Fiction paperback bundle (6 books)',
    category: 'books',
    condition: 'Gently used',
    distance: '0.6 km',
    community: 'Greenwood Society',
    giver: 'Ananya R.',
    postedAgo: '18m ago',
    image: paperbackBooksImg,
    imageAlt: 'Paperback books stacked together',
    section: 'new',
    isNew: true,
  },
  {
    id: 'wooden-dining-chairs',
    title: 'Pair of solid wood chairs',
    category: 'furniture',
    condition: 'Good condition',
    distance: '1.1 km',
    community: 'Indiranagar',
    giver: 'Rohan M.',
    postedAgo: '42m ago',
    image: woodenFurnitureImg,
    imageAlt: 'Wooden chairs and a dresser',
    section: 'new',
    isNew: true,
  },
  {
    id: 'city-bicycle',
    title: 'Commuter city bicycle',
    category: 'sports',
    condition: 'Gently used',
    distance: '1.4 km',
    community: 'North Campus',
    giver: 'Kabir S.',
    postedAgo: '1h ago',
    image: bicycleImg,
    imageAlt: 'City bicycle outdoors',
    section: 'featured',
    isFeaturedCard: true,
  },
  {
    id: 'ceramic-plate-set',
    title: 'Ceramic dinner plates (set of 6)',
    category: 'kitchen',
    condition: 'Like new',
    distance: '0.8 km',
    community: 'Palm Meadows',
    giver: 'Meera K.',
    postedAgo: '2h ago',
    image: ceramicPlatesImg,
    imageAlt: 'Ceramic plates arranged neatly',
    section: 'featured',
    isFeaturedCard: true,
  },
  {
    id: 'desk-electronics',
    title: 'Wired headphones & camera strap',
    category: 'electronics',
    condition: 'Good condition',
    distance: '2.0 km',
    community: 'Design Club',
    giver: 'Dev P.',
    postedAgo: '3h ago',
    image: electronicsImg,
    imageAlt: 'Headphones, phone and camera gear',
    section: 'new',
    isNew: true,
  },
  {
    id: 'board-game-stack',
    title: 'Family board games pack',
    category: 'toys',
    condition: 'Like new',
    distance: '0.9 km',
    community: 'Greenwood Society',
    giver: 'Neha T.',
    postedAgo: '4h ago',
    image: boardGamesImg,
    imageAlt: 'Stack of family board games',
    section: 'nearby',
  },
  {
    id: 'monstera-pot',
    title: 'Healthy potted indoor plant',
    category: 'plants',
    condition: 'Like new',
    distance: '0.4 km',
    community: 'Indiranagar',
    giver: 'Tara D.',
    postedAgo: '5h ago',
    image: pottedPlantImg,
    imageAlt: 'A green potted indoor plant',
    section: 'new',
    isNew: true,
  },
  {
    id: 'stainless-cookware',
    title: 'Pots & pans rail starter set',
    category: 'kitchen',
    condition: 'Gently used',
    distance: '1.7 km',
    community: 'Hostel Block C',
    giver: 'Vikram N.',
    postedAgo: '6h ago',
    image: potsAndPansImg,
    imageAlt: 'Pots and pans hanging on a kitchen rail',
    section: 'nearby',
  },
  {
    id: 'study-corner-bundle',
    title: 'Wooden stool & reading stack',
    category: 'study',
    condition: 'Like new',
    distance: '0.5 km',
    community: 'Greenwood Society',
    giver: 'Aditi P.',
    postedAgo: '25m ago',
    image: howShareImg,
    imageAlt: 'Wooden stool and neatly stacked books',
    section: 'featured',
    isFeaturedCard: true,
  },
  // Second items grid ("Fresh from nearby communities")
  {
    id: 'hardback-classics',
    title: 'Hardback novels & reference set',
    category: 'books',
    condition: 'Gently used',
    distance: '0.5 km',
    community: 'Library Circle',
    giver: 'Priya V.',
    postedAgo: '1d ago',
    image: hardbackBooksImg,
    imageAlt: 'Stacked hardback books',
    section: 'nearby',
  },
  {
    id: 'football-kit',
    title: 'Football boots & training ball',
    category: 'sports',
    condition: 'Good condition',
    distance: '1.2 km',
    community: 'Sports Club',
    giver: 'Arjun B.',
    postedAgo: '1d ago',
    image: sportsKitImg,
    imageAlt: 'Football boots, ball and kit',
    section: 'nearby',
  },
  {
    id: 'teddy-collection',
    title: 'Freshly washed soft toys',
    category: 'toys',
    condition: 'Like new',
    distance: '0.7 km',
    community: 'Maple Heights',
    giver: 'Sana A.',
    postedAgo: '2d ago',
    image: teddyBearsImg,
    imageAlt: 'Plush teddy bears',
    section: 'nearby',
  },
  {
    id: 'assorted-kids-toys',
    title: 'Building toys & play box',
    category: 'toys',
    condition: 'Gently used',
    distance: '1.8 km',
    community: 'Greenwood Society',
    giver: 'Karan L.',
    postedAgo: '2d ago',
    image: assortedToysImg,
    imageAlt: 'Assorted children toys',
    section: 'nearby',
  },
];

export const BANNER_IMAGES = {
  featured: howShareImg,
  community: communityNeighbourhoodsImg,
  campus: communityCollegesImg,
};

export const CHAT_THREADS: ChatThread[] = [
  {
    id: 't1',
    name: 'Ananya R.',
    item: 'Fiction paperback bundle',
    preview: 'Happy to hand these over around 6 pm by the gate!',
    time: '12m',
    unread: 2,
    community: 'Greenwood Society',
  },
  {
    id: 't2',
    name: 'Kabir S.',
    item: 'Commuter city bicycle',
    preview: 'It’s still available — feel free to drop by tomorrow morning.',
    time: '2h',
    community: 'North Campus',
  },
  {
    id: 't3',
    name: 'Tara D.',
    item: 'Healthy potted indoor plant',
    preview: 'Thanks so much for passing this on, it looks lovely!',
    time: '1d',
    community: 'Indiranagar',
  },
];

export interface ProfileBadge {
  id: string;
  name: string;
  description: string;
  tone: 'purple' | 'red' | 'green' | 'orange' | 'blue' | 'forest';
  stars: 0 | 1 | 2 | 3;
  earned: boolean;
  progress: string;
}

export interface MyListingItem {
  id: string;
  title: string;
  status: 'Active' | 'Passed on';
  meta: string;
  requests: number;
  image: string;
}

export interface MyRequestItem {
  id: string;
  title: string;
  giver: string;
  community: string;
  status: 'Confirmed' | 'Pending';
  time: string;
}

export interface KarmaHistoryItem {
  id: string;
  reason: string;
  points: number;
  date: string;
}

export const PROFILE_STATS = [
  { id: 'shared', label: 'Items shared', value: '14', tone: 'green' as const },
  { id: 'received', label: 'Items received', value: '9', tone: 'warm' as const },
  { id: 'karma', label: 'Karma points', value: '420', tone: 'blue' as const },
  { id: 'communities', label: 'Communities', value: '3', tone: 'plum' as const },
];

export const PROFILE_BADGES: ProfileBadge[] = [
  {
    id: 'first-share',
    name: 'First Share',
    description: 'Passed on your very first item.',
    tone: 'purple',
    stars: 3,
    earned: true,
    progress: '3 / 3 stars',
  },
  {
    id: 'kind-neighbour',
    name: 'Kind Neighbour',
    description: 'Completed 5 smooth handovers.',
    tone: 'red',
    stars: 3,
    earned: true,
    progress: '3 / 3 stars',
  },
  {
    id: 'eco-hero',
    name: 'Eco Hero',
    description: 'Kept 10+ usable items out of waste.',
    tone: 'green',
    stars: 3,
    earned: true,
    progress: '3 / 3 stars',
  },
  {
    id: 'book-sharer',
    name: 'Bookworm',
    description: 'Shared 3+ books & learning items.',
    tone: 'orange',
    stars: 3,
    earned: true,
    progress: '3 / 3 stars',
  },
  {
    id: 'community-host',
    name: 'Drive Host',
    description: 'Host a local community sharing drive.',
    tone: 'blue',
    stars: 2,
    earned: false,
    progress: '2 / 3 stars',
  },
  {
    id: 'top-giver',
    name: 'Local Legend',
    description: 'Reach 500 karma points nearby.',
    tone: 'forest',
    stars: 1,
    earned: false,
    progress: '420 / 500 pts',
  },
];

export const MY_LISTINGS: MyListingItem[] = [
  {
    id: 'ml1',
    title: 'Fiction paperback bundle (6 books)',
    status: 'Active',
    meta: 'Greenwood Society · Posted 18m ago',
    requests: 2,
    image: paperbackBooksImg,
  },
  {
    id: 'ml2',
    title: 'Healthy potted indoor plant',
    status: 'Passed on',
    meta: 'Indiranagar · Picked up by Tara D.',
    requests: 1,
    image: pottedPlantImg,
  },
  {
    id: 'ml3',
    title: 'Family board games pack',
    status: 'Active',
    meta: 'Greenwood Society · Posted 4h ago',
    requests: 3,
    image: boardGamesImg,
  },
  {
    id: 'ml4',
    title: 'Pair of solid wood chairs',
    status: 'Passed on',
    meta: 'Indiranagar · Picked up by Rohan M.',
    requests: 4,
    image: woodenFurnitureImg,
  },
  {
    id: 'ml5',
    title: 'Freshly washed soft toys',
    status: 'Active',
    meta: 'Maple Heights · Posted 2d ago',
    requests: 1,
    image: teddyBearsImg,
  },
];

export const MY_REQUESTS: MyRequestItem[] = [
  {
    id: 'mr1',
    title: 'Commuter city bicycle',
    giver: 'Kabir S.',
    community: 'North Campus',
    status: 'Confirmed',
    time: 'Pickup tomorrow, 9 am',
  },
  {
    id: 'mr2',
    title: 'Ceramic dinner plates (set of 6)',
    giver: 'Meera K.',
    community: 'Palm Meadows',
    status: 'Pending',
    time: 'Requested 2h ago',
  },
  {
    id: 'mr3',
    title: 'Wired headphones & camera strap',
    giver: 'Dev P.',
    community: 'Design Club',
    status: 'Pending',
    time: 'Requested yesterday',
  },
  {
    id: 'mr4',
    title: 'Hardback novels & reference set',
    giver: 'Priya V.',
    community: 'Library Circle',
    status: 'Confirmed',
    time: 'Picked up last week',
  },
  {
    id: 'mr5',
    title: 'Pots & pans rail starter set',
    giver: 'Vikram N.',
    community: 'Hostel Block C',
    status: 'Pending',
    time: 'Requested 3d ago',
  },
];

export interface CommunitySpace {
  id: string;
  name: string;
  type: string;
  members: string;
  itemsShared: number;
  joined: boolean;
  isOwner?: boolean;
  inviteCode?: string;
  image: string;
}

export const COMMUNITY_SPACES: CommunitySpace[] = [
  {
    id: 'cs1',
    name: 'Greenwood Society',
    type: 'Neighbourhood',
    members: '342 neighbours',
    itemsShared: 128,
    joined: true,
    isOwner: true,
    inviteCode: 'GREENWOOD-2026',
    image: communityNeighbourhoodsImg,
  },
  {
    id: 'cs2',
    name: 'North Campus Circle',
    type: 'College & hostel',
    members: '1,240 students',
    itemsShared: 412,
    joined: true,
    image: communityCollegesImg,
  },
  {
    id: 'cs3',
    name: 'Indiranagar Makers',
    type: 'Club & hobby',
    members: '186 members',
    itemsShared: 74,
    joined: false,
    image: boardGamesImg,
  },
  {
    id: 'cs4',
    name: 'Palm Meadows Court',
    type: 'Society',
    members: '215 residents',
    itemsShared: 93,
    joined: false,
    image: pottedPlantImg,
  },
];

export const COMMUNITY_DRIVES = [
  {
    id: 'cd1',
    title: 'Weekend Book & Study Lamp Drive',
    community: 'Greenwood Society',
    when: 'Saturday · 10 am – 2 pm',
    rsvps: 28,
  },
  {
    id: 'cd2',
    title: 'Hostel Move-out Essentials Exchange',
    community: 'North Campus Circle',
    when: 'Sunday · 11 am – 4 pm',
    rsvps: 64,
  },
];

export const KARMA_HISTORY: KarmaHistoryItem[] = [
  {
    id: 'kh1',
    reason: 'Handed over Healthy potted indoor plant',
    points: 40,
    date: 'Yesterday',
  },
  {
    id: 'kh2',
    reason: 'Listed Fiction paperback bundle',
    points: 20,
    date: 'Today',
  },
  {
    id: 'kh3',
    reason: 'Joined Greenwood Society weekend drive',
    points: 60,
    date: '3 days ago',
  },
  {
    id: 'kh4',
    reason: 'Received 5-star thank you from Tara D.',
    points: 25,
    date: 'Yesterday',
  },
  {
    id: 'kh5',
    reason: 'Handed over Pair of solid wood chairs',
    points: 50,
    date: '1 week ago',
  },
  {
    id: 'kh6',
    reason: 'Verified your Indiranagar neighbourhood',
    points: 30,
    date: '2 weeks ago',
  },
];

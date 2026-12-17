export const IMAGES = {
  hero: 'https://images.pexels.com/photos/3937246/pexels-photo-3937246.jpeg?auto=compress&cs=tinysrgb&w=1920',
  heroTable: 'https://images.pexels.com/photos/32384996/pexels-photo-32384996.jpeg?auto=compress&cs=tinysrgb&w=1200',
  kitchen: 'https://images.pexels.com/photos/2977514/pexels-photo-2977514.jpeg?auto=compress&cs=tinysrgb&w=1400',
  tableDinner: 'https://images.pexels.com/photos/3937670/pexels-photo-3937670.jpeg?auto=compress&cs=tinysrgb&w=1200',
  scallops:
    'https://images.pexels.com/photos/3645126/pexels-photo-3645126.jpeg?auto=compress&cs=tinysrgb&w=1000',
  lamb: 'https://images.pexels.com/photos/36678406/pexels-photo-36678406.jpeg?auto=compress&cs=tinysrgb&w=1000',
  risotto:
    'https://images.pexels.com/photos/14537701/pexels-photo-14537701.jpeg?auto=compress&cs=tinysrgb&w=1000',
  tart: 'https://images.pexels.com/photos/11687423/pexels-photo-11687423.jpeg?auto=compress&cs=tinysrgb&w=1000',
};

export interface Package {
  name: string;
  price: string;
  blurb: string;
  features: string[];
  popular?: boolean;
}

export const PACKAGES: Package[] = [
  {
    name: '2 Course + Canapés',
    price: 'From £55 pp',
    blurb: 'A relaxed yet refined evening for smaller gatherings.',
    features: [
      'Arrival canapés',
      'Starter & main course',
      'Full table service & kitchen cleanup',
    ],
  },
  {
    name: '3 Course Dining',
    price: 'From £70 pp',
    blurb: 'Our signature experience — the classic private dinner party.',
    features: [
      'Bespoke 3-course menu tailored to your guests',
      'Fresh market ingredients',
      'Full cleanup',
    ],
    popular: true,
  },
  {
    name: '5 Course Tasting Menu',
    price: 'From £95 pp',
    blurb: 'A celebration in courses — the full fine-dining journey at home.',
    features: [
      "Chef's seasonal five-course fine dining journey",
      'Optional wine pairing guidance',
    ],
  },
];

export interface Dish {
  name: string;
  description: string;
  image: string;
}

export const DISHES: Dish[] = [
  {
    name: 'Pan-Seared Scallops',
    description: 'Caramelised king scallops, brown butter, citrus & sea herbs',
    image: IMAGES.scallops,
  },
  {
    name: 'Herb-Crusted Rack of Lamb',
    description: 'Grass-fed lamb, pistachio & herb crust, smoked aubergine, jus',
    image: IMAGES.lamb,
  },
  {
    name: 'Truffle Risotto',
    description: 'Carnaroli rice, aged parmesan, wild mushrooms, black truffle',
    image: IMAGES.risotto,
  },
  {
    name: 'Chocolate & Hazelnut Tart',
    description: 'Dark chocolate ganache, praline, salted caramel, churned cream',
    image: IMAGES.tart,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Daniel turned our dining room into a restaurant for the night. Every course was flawless and the kitchen was left spotless — we barely lifted a finger.',
    name: 'Sophie R.',
    detail: 'Dinner party, Chelmsford',
  },
  {
    quote:
      "We booked the tasting menu for our anniversary. Honestly the best meal we've had in London, and it was ten steps from our sofa.",
    name: 'James & Laura T.',
    detail: '5-course tasting, Islington',
  },
  {
    quote:
      'From the menu consultation to the last glass of wine, everything felt effortless and personal. Our guests are still talking about the lamb.',
    name: 'Priya M.',
    detail: 'Birthday dinner, Brentwood',
  },
  {
    quote:
      'Impeccable service, beautiful food and completely tailored to our dietary needs. Booking was simple and Daniel was a pleasure to deal with.',
    name: 'Ollie H.',
    detail: '3-course dining, Epping',
  },
  {
    quote:
      'We hosted clients at home instead of a restaurant — best decision. Restaurant-quality food, total privacy, no taxi home needed.',
    name: 'Marcus D.',
    detail: 'Corporate dinner, Mayfair',
  },
];

export const NAV_LINKS = [
  { label: 'Experiences', href: '#experiences' },
  { label: 'Sample Menus', href: '#menus' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Enquire', href: '#enquire' },
];

export const INSTAGRAM_URL = 'https://www.instagram.com/chefdaniel_a';

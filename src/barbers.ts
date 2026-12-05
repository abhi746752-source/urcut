export interface Barber {
  id: string
  name: string
  title: string
  specialty: string
  image: string
  experience: number
  rating: string
  price: number
  introduction: string
}

export const barbers: Barber[] = [
  {
    id: 'marcus',
    name: 'Marcus Reed',
    title: 'Master barber',
    specialty: 'Fades & detail',
    image: new URL('../images/marcus.webp', import.meta.url).href,
    experience: 12,
    rating: '4.9',
    price: 42,
    introduction: 'A steady hand, a sharp eye, and a knack for making every chair feel easy.',
  },
  {
    id: 'avery',
    name: 'Avery Vale',
    title: 'Senior barber',
    specialty: 'Scissor cuts',
    image: new URL('../images/barber-avery.webp', import.meta.url).href,
    experience: 8,
    rating: '4.9',
    price: 40,
    introduction: 'Thoughtful shape, unhurried appointments, and cuts that grow out beautifully.',
  },
  {
    id: 'riley',
    name: 'Riley Brooks',
    title: 'Barber',
    specialty: 'Classic cuts',
    image: new URL('../images/barber-riley.webp', import.meta.url).href,
    experience: 7,
    rating: '4.8',
    price: 35,
    introduction: 'Easy conversation and clean, considered cuts with a little character.',
  },
  {
    id: 'jordan',
    name: 'Jordan Parker',
    title: 'Senior barber',
    specialty: 'Skin fades',
    image: new URL('../images/barber-jordan.webp', import.meta.url).href,
    experience: 9,
    rating: '5.0',
    price: 42,
    introduction: 'Precise blends and crisp lines, finished with care rather than a rush.',
  },
  {
    id: 'casey',
    name: 'Casey Morgan',
    title: 'Barber',
    specialty: 'Texture & shape',
    image: new URL('../images/barber-casey.webp', import.meta.url).href,
    experience: 6,
    rating: '4.9',
    price: 40,
    introduction: 'Modern shapes and personal details, always built around your own style.',
  },
  {
    id: 'jamie',
    name: 'Jamie Ellis',
    title: 'Senior barber',
    specialty: 'Short cuts',
    image: new URL('../images/barber-jamie.webp', import.meta.url).href,
    experience: 11,
    rating: '4.9',
    price: 38,
    introduction: 'Confident short cuts and relaxed appointments with no fuss.',
  },
  {
    id: 'sam',
    name: 'Sam Bennett',
    title: 'Barber',
    specialty: 'Cut & beard',
    image: new URL('../images/barber-sam.webp', import.meta.url).href,
    experience: 5,
    rating: '4.8',
    price: 52,
    introduction: 'A balanced cut and beard finish, shaped to work together.',
  },
]
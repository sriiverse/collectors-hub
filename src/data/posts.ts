import type { FeedPost } from '@/types';

export const FEED_POSTS: FeedPost[] = [
  {
    id: 'p1',
    author: { id: 's1', name: 'Marcus Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', verified: true },
    caption: 'Just graded this absolute beauty — 1952 Topps Mickey Mantle SGC 4. After 3 years of searching, it is finally mine. The centering is incredible for the grade, and the colors are so vivid. Sometimes the hunt is just as exciting as the find. Who else collects vintage baseball? Drop your best pulls below!',
    images: ['https://images.unsplash.com/photo-1591696205602-2f950c417cb9?w=800&q=80','https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=800&q=80'],
    category: 'Trading Cards', tags: ['mantle','vintage','baseball','graded','topps'],
    likes: 2341, saves: 189, commentCount: 67, postedAt: '2024-03-10T14:00:00Z',
    relatedItem: { id: 'mc1', title: '1952 Topps Mickey Mantle #311 SGC 4' },
    comments: [
      { id: 'c1', author: { id: 's2', name: 'Aria Williams', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', verified: true }, text: 'Absolutely stunning. Congrats on the pickup! Those colors are incredible.', postedAt: '2024-03-10T15:00:00Z', likes: 45 },
      { id: 'c2', author: { id: 's5', name: 'Robert Tanaka', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80', verified: true }, text: 'Best card in the hobby IMO. Dream pull right there.', postedAt: '2024-03-10T16:00:00Z', likes: 32 },
    ]
  },
  {
    id: 'p2',
    author: { id: 's2', name: 'Aria Williams', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', verified: true },
    caption: "New grails dropped today. The Nike Air Jordan 1 'Chicago' 1985 OG pair is everything I dreamed of. Took 2 years to find one in this condition at a reasonable price. The leather is still incredibly supple and the sole is solid. Storing these alongside my other OG 80s pairs.",
    images: ['https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&q=80','https://images.unsplash.com/photo-1556906781-9a412961a28d?w=800&q=80'],
    category: 'Sneakers', tags: ['jordan1','chicago','1985','og','vintage','grails'],
    likes: 5102, saves: 423, commentCount: 134, postedAt: '2024-03-09T11:00:00Z',
    relatedItem: { id: 'aj1', title: "Nike Air Jordan 1 Retro High OG 'Chicago' 1985" },
    comments: [
      { id: 'c3', author: { id: 's3', name: 'David Park', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80', verified: false }, text: 'THESE ARE INSANE. Never seen a pair in this condition. How much did you pay?', postedAt: '2024-03-09T12:00:00Z', likes: 89 },
      { id: 'c4', author: { id: 's1', name: 'Marcus Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', verified: true }, text: 'The leather aging on these is unreal. True art pieces.', postedAt: '2024-03-09T13:00:00Z', likes: 67 },
    ]
  },
  {
    id: 'p3',
    author: { id: 's6', name: 'Sophie Laurent', avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=100&q=80', verified: true },
    caption: "Just acquired a pristine UK original pressing of The Beatles' White Album. Complete with all four photos, the poster, and a stunning stereo pressing that sounds absolutely incredible. These sleeves are so delicate yet this one survived 56 years in near-perfect shape.",
    images: ['https://images.unsplash.com/photo-1500673922987-e212871fec22?w=800&q=80','https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15?w=800&q=80'],
    category: 'Vinyl Records', tags: ['beatles','white-album','vinyl','1968','uk'],
    likes: 1892, saves: 201, commentCount: 45, postedAt: '2024-03-08T09:00:00Z',
    relatedItem: { id: 'vr1', title: 'The Beatles White Album 1968 UK Stereo Original' },
    comments: [
      { id: 'c5', author: { id: 's4', name: 'Elena Torres', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', verified: true }, text: 'The complete package! Those posters alone are worth a fortune.', postedAt: '2024-03-08T10:00:00Z', likes: 34 },
    ]
  },
  {
    id: 'p4',
    author: { id: 's7', name: 'James Morrison', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80', verified: true },
    caption: 'Full-set Rolex Submariner 16610 in all its glory. Box, papers, hangtag, swing tag, warranty card — all matching. The bracelet is crisp and the dial is immaculate. These are getting harder and harder to find in full-set condition. Investment of a lifetime.',
    images: ['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80','https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&q=80'],
    category: 'Watches', tags: ['rolex','submariner','full-set','investment','watches'],
    likes: 4231, saves: 512, commentCount: 98, postedAt: '2024-03-07T15:00:00Z',
    relatedItem: { id: 'w1', title: 'Rolex Submariner 16610 Full Set 2004' },
    comments: [
      { id: 'c6', author: { id: 's8', name: 'Kenji Watanabe', avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=100&q=80', verified: true }, text: 'The holy grail of sports watches. Congratulations on a perfect acquisition!', postedAt: '2024-03-07T16:00:00Z', likes: 78 },
      { id: 'c7', author: { id: 's2', name: 'Aria Williams', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', verified: true }, text: 'Full set condition is everything. Great find.', postedAt: '2024-03-07T17:00:00Z', likes: 56 },
    ]
  },
  {
    id: 'p5',
    author: { id: 's8', name: 'Kenji Watanabe', avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=100&q=80', verified: true },
    caption: "SEALED. Never thought I'd find a factory-sealed LEGO 75192 Millennium Falcon at this price. The holy grail of LEGO collecting. This set is already discontinued and appreciated 40% since release. Keeping it sealed — this is now a time capsule.",
    images: ['https://images.unsplash.com/photo-1585366119132-9e9bdf6e1c84?w=800&q=80'],
    category: 'Toys', tags: ['lego','star-wars','sealed','grail','investment'],
    likes: 3104, saves: 298, commentCount: 56, postedAt: '2024-03-06T10:00:00Z',
    relatedItem: { id: 'toy1', title: 'LEGO Star Wars Millennium Falcon 75192 Sealed' },
    comments: [
      { id: 'c8', author: { id: 's1', name: 'Marcus Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', verified: true }, text: 'Do NOT open it! That thing will be worth double in 5 years.', postedAt: '2024-03-06T11:00:00Z', likes: 123 },
    ]
  },
  {
    id: 'p6',
    author: { id: 's1', name: 'Marcus Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', verified: true },
    caption: 'The GOAT card just arrived. Tom Brady 2000 Bowman Chrome rookie auto in BGS 9.5 Gem Mint. All sub-grades at 9.5. This is unquestionably one of the most important football cards of all time and one of the most sought-after cards in the entire hobby right now.',
    images: ['https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80'],
    category: 'Sports Memorabilia', tags: ['brady','rookie','auto','bgs','football','goat'],
    likes: 8901, saves: 743, commentCount: 212, postedAt: '2024-03-05T08:00:00Z',
    relatedItem: { id: 'sp1', title: 'Tom Brady 2000 Bowman Chrome RC Auto BGS 9.5' },
    comments: [
      { id: 'c9', author: { id: 's6', name: 'Sophie Laurent', avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=100&q=80', verified: true }, text: 'The greatest card in football. Period.', postedAt: '2024-03-05T09:00:00Z', likes: 204 },
      { id: 'c10', author: { id: 's7', name: 'James Morrison', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80', verified: true }, text: 'BGS 9.5 with perfect sub-grades is essentially PSA 10. Monster card.', postedAt: '2024-03-05T10:00:00Z', likes: 167 },
    ]
  },
  {
    id: 'p7',
    author: { id: 's4', name: 'Elena Torres', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', verified: true },
    caption: "Keith Haring's Pop Shop lithograph from 1987, hand-signed and numbered. The energy and boldness in Haring's line work is timeless. Acquired directly from an estate sale. Museum provenance with full COA.",
    images: ['https://images.unsplash.com/photo-1547826039-bde7ef08bfbe?w=800&q=80','https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80'],
    category: 'Art', tags: ['haring','pop-art','signed','lithograph','1987'],
    likes: 2703, saves: 334, commentCount: 43, postedAt: '2024-03-04T12:00:00Z',
    relatedItem: { id: 'art2', title: 'Keith Haring Pop Shop Lithograph 1987 Signed' },
    comments: [
      { id: 'c11', author: { id: 's5', name: 'Robert Tanaka', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80', verified: true }, text: 'Haring is so underrated. These pieces are only going up.', postedAt: '2024-03-04T13:00:00Z', likes: 89 },
    ]
  },
  {
    id: 'p8',
    author: { id: 's5', name: 'Robert Tanaka', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80', verified: true },
    caption: 'Extremely rare 1918 Inverted Jenny airmail error stamp — block of 4. Only about 100 of these blocks are believed to survive today. This is genuinely one of the most important American philatelic items. The Jenny inverted in the center is vivid and perfectly centered.',
    images: ['https://images.unsplash.com/photo-1564419320461-6870880221ad?w=800&q=80'],
    category: 'Stamps', tags: ['inverted-jenny','error','airmail','1918','rare'],
    likes: 4120, saves: 401, commentCount: 78, postedAt: '2024-03-03T10:00:00Z',
    relatedItem: { id: 'stamp1', title: '1918 US Inverted Jenny Airmail Block of 4' },
    comments: [
      { id: 'c12', author: { id: 's1', name: 'Marcus Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', verified: true }, text: 'This is museum-level stuff. A block of 4 is almost impossible to find.', postedAt: '2024-03-03T11:00:00Z', likes: 156 },
    ]
  },
  {
    id: 'p9',
    author: { id: 's3', name: 'David Park', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80', verified: false },
    caption: "My personal copy of Batman #1 CGC 9.8 facsimile arrived today. Perfect for display — this looks absolutely identical to the original on the wall. Starting to build a display wall of key DC and Marvel issues. Would love to hear from others who display facsimiles.",
    images: ['https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=800&q=80'],
    category: 'Comics', tags: ['batman','dc','cgc','facsimile','display'],
    likes: 892, saves: 67, commentCount: 23, postedAt: '2024-03-02T14:00:00Z',
    comments: [
      { id: 'c13', author: { id: 's4', name: 'Elena Torres', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', verified: true }, text: 'Display walls are such a vibe. Tag me when yours is done!', postedAt: '2024-03-02T15:00:00Z', likes: 34 },
    ]
  },
  {
    id: 'p10',
    author: { id: 's6', name: 'Sophie Laurent', avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=100&q=80', verified: true },
    caption: 'Original 1959 Miles Davis Kind of Blue Columbia 6-eye pressing. This is the record that changed everything — not just jazz, but all music. Playing it right now and it sounds absolutely magical. The warmth of an original pressing is something digital just cannot replicate.',
    images: ['https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15?w=800&q=80'],
    category: 'Vinyl Records', tags: ['miles-davis','kind-of-blue','jazz','1959','columbia'],
    likes: 1456, saves: 178, commentCount: 34, postedAt: '2024-03-01T16:00:00Z',
    relatedItem: { id: 'vr3', title: 'Miles Davis Kind of Blue Original 1959 Columbia 6-Eye' },
    comments: [
      { id: 'c14', author: { id: 's8', name: 'Kenji Watanabe', avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=100&q=80', verified: true }, text: 'Best jazz record ever cut. The 6-eye pressing is on another level.', postedAt: '2024-03-01T17:00:00Z', likes: 78 },
    ]
  },
];
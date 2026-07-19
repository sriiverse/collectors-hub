import type { MarketplaceItem } from '@/types';

export const MARKETPLACE_ITEMS: MarketplaceItem[] = [
  {
    id: 'mc1', title: '1952 Topps Mickey Mantle #311 SGC 4', description: 'The holy grail of baseball cards. A near-perfect example of the iconic 1952 Topps Mickey Mantle card, graded SGC 4 VG/EX. Vibrant color and outstanding centering for the grade.',
    price: 38500, estimatedValue: 42000, category: 'Trading Cards', condition: 'Good', rarity: 'Legendary',
    images: ['https://images.unsplash.com/photo-1591696205602-2f950c417cb9?w=600&q=80','https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=600&q=80'],
    seller: { id: 's1', name: 'Marcus Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', rating: 4.9, reviewCount: 342, verified: true, location: 'New York, NY', bio: 'Collector for 25+ years. Specializing in vintage baseball cards and sports memorabilia.', memberSince: '2019-03-12', totalSales: 1204 },
    tags: ['mantle','topps','1952','psa','vintage','baseball'], featured: true, views: 4823, listedAt: '2024-01-15T10:00:00Z', brand: 'Topps', year: '1952', gradeCompany: 'SGC', gradeScore: '4'
  },
  {
    id: 'sc1', title: '2009 Bowman Draft Stephen Curry RC PSA 10', description: 'Gem Mint PSA 10 Steph Curry rookie card from 2009 Bowman Draft. One of the most sought-after basketball cards of the modern era.',
    price: 4200, estimatedValue: 5100, category: 'Trading Cards', condition: 'Mint', rarity: 'Ultra Rare',
    images: ['https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=80','https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=80'],
    seller: { id: 's1', name: 'Marcus Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', rating: 4.9, reviewCount: 342, verified: true, location: 'New York, NY', bio: 'Collector for 25+ years.', memberSince: '2019-03-12', totalSales: 1204 },
    tags: ['curry','rookie','bowman','basketball','psa10'], featured: false, views: 1902, listedAt: '2024-02-01T09:00:00Z', brand: 'Bowman', year: '2009', gradeCompany: 'PSA', gradeScore: '10'
  },
  {
    id: 'sn1', title: "Nike Dunk Low 'Panda' DS Size 10", description: "The iconic black and white Nike Dunk Low, deadstock condition in size 10. A staple in any sneaker collection.",
    price: 180, estimatedValue: 210, category: 'Sneakers', condition: 'Mint', rarity: 'Common',
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80','https://images.unsplash.com/photo-1605408499391-6368c628ef42?w=600&q=80'],
    seller: { id: 's2', name: 'Aria Williams', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', rating: 4.8, reviewCount: 89, verified: true, location: 'Los Angeles, CA', bio: 'Sneakerhead since 2010. Over 300 pairs in rotation.', memberSince: '2021-06-01', totalSales: 234 },
    tags: ['nike','dunk','panda','ds','deadstock'], featured: false, views: 1234, listedAt: '2024-03-05T14:00:00Z', brand: 'Nike', year: '2023'
  },
  {
    id: 'so1', title: 'Shohei Ohtani Topps Chrome Auto Blue Refractor #/150', description: 'Stunning Shohei Ohtani auto Blue Refractor numbered to just 150. On-card autograph with bold ink.',
    price: 3400, estimatedValue: 4200, category: 'Trading Cards', condition: 'Near Mint', rarity: 'Ultra Rare',
    images: ['https://images.unsplash.com/photo-1471295253337-3ceaaedca402?w=600&q=80'],
    seller: { id: 's1', name: 'Marcus Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', rating: 4.9, reviewCount: 342, verified: true, location: 'New York, NY', bio: 'Collector for 25+ years.', memberSince: '2019-03-12', totalSales: 1204 },
    tags: ['ohtani','topps','chrome','auto','refractor'], featured: false, views: 1410, listedAt: '2024-02-20T11:00:00Z', brand: 'Topps', year: '2022'
  },
  {
    id: 'bm1', title: 'Batman #1 Facsimile Edition CGC 9.8', description: 'CGC 9.8 White Pages facsimile edition of the iconic Batman #1. Perfect for display collectors who want near-perfect condition.',
    price: 145, estimatedValue: 190, category: 'Comics', condition: 'Mint', rarity: 'Uncommon',
    images: ['https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=600&q=80'],
    seller: { id: 's3', name: 'David Park', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80', rating: 4.6, reviewCount: 55, verified: false, location: 'Seattle, WA', bio: 'Comic collector and art enthusiast.', memberSince: '2022-01-15', totalSales: 78 },
    tags: ['batman','dc','cgc','facsimile','comics'], featured: false, views: 432, listedAt: '2024-03-10T16:00:00Z', brand: 'DC Comics', year: '2023'
  },
  {
    id: 'cam1', title: 'Fujifilm X-T5 Mirrorless Camera Body', description: 'Lightly used Fujifilm X-T5 body in excellent condition. Less than 2,000 actuations. Complete with original box, straps, and charger.',
    price: 1550, estimatedValue: 1700, category: 'Art', condition: 'Excellent', rarity: 'Common',
    images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80','https://images.unsplash.com/photo-1452780212461-a4b6e9a7b74e?w=600&q=80'],
    seller: { id: 's4', name: 'Elena Torres', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', rating: 5.0, reviewCount: 12, verified: true, location: 'Chicago, IL', bio: 'Professional photographer selling gear.', memberSince: '2023-05-20', totalSales: 18 },
    tags: ['fujifilm','camera','xt5','mirrorless','photo'], featured: true, views: 3102, listedAt: '2024-03-01T08:00:00Z', brand: 'Fujifilm', year: '2022'
  },
  {
    id: 'coin1', title: '1964 Silver Kennedy Half Dollar Roll (20 Coins)', description: 'Complete original roll of 1964 Kennedy Half Dollars, all in near-mint condition. First year of issue, 90% silver. Bank-wrapped.',
    price: 320, estimatedValue: 380, category: 'Coins', condition: 'Near Mint', rarity: 'Uncommon',
    images: ['https://images.unsplash.com/photo-1599809275671-b5942cabc7a2?w=600&q=80'],
    seller: { id: 's5', name: 'Robert Tanaka', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80', rating: 4.8, reviewCount: 201, verified: true, location: 'San Francisco, CA', bio: 'Numismatist with a focus on US silver coins.', memberSince: '2020-08-14', totalSales: 612 },
    tags: ['kennedy','silver','half-dollar','1964','numismatic'], featured: false, views: 687, listedAt: '2024-01-28T13:00:00Z', brand: 'US Mint', year: '1964'
  },
  {
    id: 'aj1', title: "Nike Air Jordan 1 Retro High OG 'Chicago' 1985", description: "Original 1985 Nike Air Jordan 1 in Chicago colorway. A true relic of basketball history. Wear: 7/10 with original laces.",
    price: 12500, estimatedValue: 15000, category: 'Sneakers', condition: 'Good', rarity: 'Legendary',
    images: ['https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&q=80','https://images.unsplash.com/photo-1556906781-9a412961a28d?w=600&q=80'],
    seller: { id: 's2', name: 'Aria Williams', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', rating: 4.8, reviewCount: 89, verified: true, location: 'Los Angeles, CA', bio: 'Sneakerhead since 2010.', memberSince: '2021-06-01', totalSales: 234 },
    tags: ['jordan','chicago','1985','og','vintage','nike'], featured: true, views: 8921, listedAt: '2024-01-05T10:00:00Z', brand: 'Nike', year: '1985'
  },
  {
    id: 'lbj1', title: '2003 LeBron James Rookie Patch Auto PSA 9', description: "LeBron's highly coveted rookie patch auto in PSA 9 MINT. One of the most iconic rookie cards in the hobby.",
    price: 22000, estimatedValue: 26500, category: 'Trading Cards', condition: 'Mint', rarity: 'Legendary',
    images: ['https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=80'],
    seller: { id: 's1', name: 'Marcus Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', rating: 4.9, reviewCount: 342, verified: true, location: 'New York, NY', bio: 'Collector for 25+ years.', memberSince: '2019-03-12', totalSales: 1204 },
    tags: ['lebron','rookie','auto','patch','psa9','basketball'], featured: true, views: 11432, listedAt: '2024-01-10T12:00:00Z', brand: 'Upper Deck', year: '2003', gradeCompany: 'PSA', gradeScore: '9'
  },
  {
    id: 'vr1', title: 'The Beatles White Album 1968 UK Stereo Original', description: 'Original 1968 UK Stereo pressing of the White Album, complete with all inserts, poster, and photos. Side 1-4 grade VG++/NM.',
    price: 850, estimatedValue: 1100, category: 'Vinyl Records', condition: 'Near Mint', rarity: 'Rare',
    images: ['https://images.unsplash.com/photo-1500673922987-e212871fec22?w=600&q=80'],
    seller: { id: 's6', name: 'Sophie Laurent', avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=100&q=80', rating: 4.7, reviewCount: 156, verified: true, location: 'Nashville, TN', bio: 'Music historian and vinyl collector.', memberSince: '2020-02-28', totalSales: 428 },
    tags: ['beatles','white-album','vinyl','1968','uk-pressing'], featured: true, views: 2341, listedAt: '2024-02-10T15:00:00Z', brand: 'Apple Records', year: '1968'
  },
  {
    id: 'w1', title: 'Rolex Submariner 16610 Full Set 2004', description: 'Full set Rolex Submariner 16610, 2004, with box, papers, hangtags, and original bracelet. 40mm case, black dial, excellent condition.',
    price: 14500, estimatedValue: 16000, category: 'Watches', condition: 'Excellent', rarity: 'Rare',
    images: ['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&q=80','https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&q=80'],
    seller: { id: 's7', name: 'James Morrison', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80', rating: 5.0, reviewCount: 87, verified: true, location: 'Miami, FL', bio: 'Luxury watch dealer with 15 years of experience.', memberSince: '2018-11-03', totalSales: 892 },
    tags: ['rolex','submariner','16610','watch','full-set'], featured: true, views: 7823, listedAt: '2024-01-20T10:00:00Z', brand: 'Rolex', year: '2004'
  },
  {
    id: 'art1', title: 'Basquiat "SAMO" Street Art Print Signed', description: 'Rare signed limited-edition Basquiat print, hand-numbered 47/250. Museum quality giclée on archival paper.',
    price: 3800, estimatedValue: 5200, category: 'Art', condition: 'Mint', rarity: 'Ultra Rare',
    images: ['https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&q=80'],
    seller: { id: 's4', name: 'Elena Torres', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', rating: 5.0, reviewCount: 12, verified: true, location: 'Chicago, IL', bio: 'Art collector and gallery owner.', memberSince: '2023-05-20', totalSales: 18 },
    tags: ['basquiat','samo','print','signed','limited','art'], featured: false, views: 4102, listedAt: '2024-02-15T09:00:00Z', brand: 'Basquiat Estate', year: '1982'
  },
  {
    id: 'sn2', title: "Nike Air Force 1 '07 Triple White Size 11", description: 'Deadstock Nike Air Force 1 Low Triple White in size 11. The most classic sneaker of all time.',
    price: 95, estimatedValue: 110, category: 'Sneakers', condition: 'Mint', rarity: 'Common',
    images: ['https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=600&q=80'],
    seller: { id: 's2', name: 'Aria Williams', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', rating: 4.8, reviewCount: 89, verified: true, location: 'Los Angeles, CA', bio: 'Sneakerhead since 2010.', memberSince: '2021-06-01', totalSales: 234 },
    tags: ['air-force-1','nike','ds','white','af1'], featured: false, views: 312, listedAt: '2024-03-12T12:00:00Z', brand: 'Nike', year: '2023'
  },
  {
    id: 'toy1', title: 'LEGO Star Wars Millennium Falcon 75192 Sealed', description: 'Brand new, factory sealed LEGO Star Wars Ultimate Collectors Series Millennium Falcon. The crown jewel of LEGO collecting.',
    price: 1200, estimatedValue: 1500, category: 'Toys', condition: 'Mint', rarity: 'Rare',
    images: ['https://images.unsplash.com/photo-1585366119132-9e9bdf6e1c84?w=600&q=80'],
    seller: { id: 's8', name: 'Kenji Watanabe', avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=100&q=80', rating: 4.9, reviewCount: 67, verified: true, location: 'Portland, OR', bio: 'LEGO and vintage toy collector since childhood.', memberSince: '2021-03-08', totalSales: 145 },
    tags: ['lego','star-wars','millennium-falcon','sealed','ucs'], featured: false, views: 2890, listedAt: '2024-02-25T11:00:00Z', brand: 'LEGO', year: '2017'
  },
  {
    id: 'vr2', title: 'Pink Floyd Dark Side of the Moon UK 1st Press 1973', description: 'First UK pressing on Harvest Records with original posters and stickers intact. Matrix: SHVL 804 A-2/B-2.',
    price: 680, estimatedValue: 900, category: 'Vinyl Records', condition: 'Near Mint', rarity: 'Rare',
    images: ['https://images.unsplash.com/photo-1614613535308-eb5fbd847f5e?w=600&q=80'],
    seller: { id: 's6', name: 'Sophie Laurent', avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=100&q=80', rating: 4.7, reviewCount: 156, verified: true, location: 'Nashville, TN', bio: 'Music historian and vinyl collector.', memberSince: '2020-02-28', totalSales: 428 },
    tags: ['pink-floyd','dark-side','vinyl','1973','first-press'], featured: false, views: 1654, listedAt: '2024-02-28T14:00:00Z', brand: 'Harvest Records', year: '1973'
  },
  {
    id: 'sn3', title: "Jordan 1 Retro High 'Bred Toe' 2018 Size 12", description: 'Lightly worn Jordan 1 Retro High Bred Toe in size 12, 9/10 condition. Comes with original box, laces, and tags.',
    price: 320, estimatedValue: 380, category: 'Sneakers', condition: 'Excellent', rarity: 'Uncommon',
    images: ['https://images.unsplash.com/photo-1556906781-9a412961a28d?w=600&q=80'],
    seller: { id: 's2', name: 'Aria Williams', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', rating: 4.8, reviewCount: 89, verified: true, location: 'Los Angeles, CA', bio: 'Sneakerhead since 2010.', memberSince: '2021-06-01', totalSales: 234 },
    tags: ['jordan-1','bred-toe','2018','nike'], featured: false, views: 876, listedAt: '2024-03-08T10:00:00Z', brand: 'Nike', year: '2018'
  },
  {
    id: 'sp1', title: 'Tom Brady 2000 Bowman Chrome RC Auto BGS 9.5', description: 'Tom Brady rookie card auto in BGS 9.5 Gem Mint condition. Sub-grades: 9.5/9.5/9.5/9.5. The GOAT.',
    price: 34500, estimatedValue: 40000, category: 'Sports Memorabilia', condition: 'Mint', rarity: 'Legendary',
    images: ['https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&q=80'],
    seller: { id: 's1', name: 'Marcus Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', rating: 4.9, reviewCount: 342, verified: true, location: 'New York, NY', bio: 'Collector for 25+ years.', memberSince: '2019-03-12', totalSales: 1204 },
    tags: ['brady','rookie','auto','bgs','football','2000'], featured: true, views: 15230, listedAt: '2024-01-02T08:00:00Z', brand: 'Bowman', year: '2000', gradeCompany: 'BGS', gradeScore: '9.5'
  },
  {
    id: 'w2', title: 'Omega Speedmaster Professional Moonwatch 1970s', description: '1970s Omega Speedmaster Professional Moonwatch with original Calibre 321 movement. Tropical dial with stunning patina.',
    price: 8500, estimatedValue: 9800, category: 'Watches', condition: 'Good', rarity: 'Rare',
    images: ['https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=600&q=80'],
    seller: { id: 's7', name: 'James Morrison', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80', rating: 5.0, reviewCount: 87, verified: true, location: 'Miami, FL', bio: 'Luxury watch dealer with 15 years of experience.', memberSince: '2018-11-03', totalSales: 892 },
    tags: ['omega','speedmaster','moonwatch','vintage','70s'], featured: false, views: 3412, listedAt: '2024-02-05T10:00:00Z', brand: 'Omega', year: '1973'
  },
  {
    id: 'coin2', title: '1916-D Mercury Dime PCGS AU-55', description: 'The key date 1916-D Mercury Dime in PCGS AU-55 condition. Strong details with light wear on the high points.',
    price: 1850, estimatedValue: 2200, category: 'Coins', condition: 'Excellent', rarity: 'Ultra Rare',
    images: ['https://images.unsplash.com/photo-1561414927-6d86591d0c4f?w=600&q=80'],
    seller: { id: 's5', name: 'Robert Tanaka', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80', rating: 4.8, reviewCount: 201, verified: true, location: 'San Francisco, CA', bio: 'Numismatist.', memberSince: '2020-08-14', totalSales: 612 },
    tags: ['mercury-dime','1916','pcgs','key-date','au55'], featured: false, views: 1230, listedAt: '2024-03-03T09:00:00Z', brand: 'US Mint', year: '1916', gradeCompany: 'PCGS', gradeScore: 'AU-55'
  },
  {
    id: 'art2', title: 'Keith Haring Pop Shop Lithograph 1987 Signed', description: 'Original Keith Haring Pop Shop limited edition lithograph signed and numbered. Museum provenance, with COA.',
    price: 5800, estimatedValue: 7500, category: 'Art', condition: 'Mint', rarity: 'Ultra Rare',
    images: ['https://images.unsplash.com/photo-1547826039-bde7ef08bfbe?w=600&q=80'],
    seller: { id: 's4', name: 'Elena Torres', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', rating: 5.0, reviewCount: 12, verified: true, location: 'Chicago, IL', bio: 'Art collector.', memberSince: '2023-05-20', totalSales: 18 },
    tags: ['haring','pop-art','lithograph','signed','1987'], featured: false, views: 2901, listedAt: '2024-02-18T11:00:00Z', brand: 'Keith Haring Estate', year: '1987'
  },
  {
    id: 'toy2', title: 'Kenner Original Star Wars 1977 Luke Skywalker MOC', description: 'MOC (Mint on Card) Kenner Star Wars 1977 Luke Skywalker 12-back figure. Extremely rare unpunched card.',
    price: 4500, estimatedValue: 6000, category: 'Toys', condition: 'Near Mint', rarity: 'Legendary',
    images: ['https://images.unsplash.com/photo-1585366119132-9e9bdf6e1c84?w=600&q=80'],
    seller: { id: 's8', name: 'Kenji Watanabe', avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=100&q=80', rating: 4.9, reviewCount: 67, verified: true, location: 'Portland, OR', bio: 'Vintage toy collector.', memberSince: '2021-03-08', totalSales: 145 },
    tags: ['star-wars','kenner','1977','luke-skywalker','moc','vintage'], featured: true, views: 6234, listedAt: '2024-01-25T10:00:00Z', brand: 'Kenner', year: '1977'
  },
  {
    id: 'sp2', title: 'Michael Jordan 1996-97 Fleer Ultra Scoring Kings PSA 10', description: 'PSA 10 Gem Mint Jordan Scoring Kings insert. One of the most beautiful Jordan inserts ever produced.',
    price: 2800, estimatedValue: 3400, category: 'Trading Cards', condition: 'Mint', rarity: 'Ultra Rare',
    images: ['https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=80'],
    seller: { id: 's1', name: 'Marcus Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', rating: 4.9, reviewCount: 342, verified: true, location: 'New York, NY', bio: 'Collector for 25+ years.', memberSince: '2019-03-12', totalSales: 1204 },
    tags: ['jordan','fleer','scoring-kings','psa10','basketball'], featured: false, views: 4501, listedAt: '2024-02-08T10:00:00Z', brand: 'Fleer', year: '1996', gradeCompany: 'PSA', gradeScore: '10'
  },
  {
    id: 'sn4', title: "Adidas Yeezy Boost 350 V2 'Zebra' DS Size 9.5", description: 'Brand new in box Yeezy Boost 350 V2 Zebra in size 9.5. One of the most classic Yeezy colorways, never worn.',
    price: 280, estimatedValue: 320, category: 'Sneakers', condition: 'Mint', rarity: 'Uncommon',
    images: ['https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=600&q=80'],
    seller: { id: 's2', name: 'Aria Williams', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', rating: 4.8, reviewCount: 89, verified: true, location: 'Los Angeles, CA', bio: 'Sneakerhead since 2010.', memberSince: '2021-06-01', totalSales: 234 },
    tags: ['yeezy','350v2','zebra','adidas','ds'], featured: false, views: 987, listedAt: '2024-03-07T10:00:00Z', brand: 'Adidas', year: '2017'
  },
  {
    id: 'stamp1', title: '1918 US Inverted Jenny Airmail Block of 4', description: 'Ultra rare Inverted Jenny error stamp, block of 4, XXXF-98 condition. Position 32-33, 42-43 from Plate 1.',
    price: 185000, estimatedValue: 210000, category: 'Stamps', condition: 'Near Mint', rarity: 'Legendary',
    images: ['https://images.unsplash.com/photo-1564419320461-6870880221ad?w=600&q=80'],
    seller: { id: 's5', name: 'Robert Tanaka', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80', rating: 4.8, reviewCount: 201, verified: true, location: 'San Francisco, CA', bio: 'Philatelist and numismatist.', memberSince: '2020-08-14', totalSales: 612 },
    tags: ['inverted-jenny','error','airmail','1918','ultra-rare'], featured: true, views: 22100, listedAt: '2024-01-01T08:00:00Z', brand: 'US Post Office', year: '1918'
  },
  {
    id: 'vr3', title: 'Miles Davis Kind of Blue Original 1959 Columbia 6-Eye', description: '1959 first pressing Columbia 6-eye label. VG+ with slight surface noise on side 1. The greatest jazz album ever recorded.',
    price: 420, estimatedValue: 550, category: 'Vinyl Records', condition: 'Good', rarity: 'Rare',
    images: ['https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15?w=600&q=80'],
    seller: { id: 's6', name: 'Sophie Laurent', avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=100&q=80', rating: 4.7, reviewCount: 156, verified: true, location: 'Nashville, TN', bio: 'Music historian.', memberSince: '2020-02-28', totalSales: 428 },
    tags: ['miles-davis','kind-of-blue','jazz','1959','columbia'], featured: false, views: 1102, listedAt: '2024-03-04T09:00:00Z', brand: 'Columbia Records', year: '1959'
  },
];
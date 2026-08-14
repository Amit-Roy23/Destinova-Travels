import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { env } from './config/env';
import { Admin } from './models/Admin';
import { Package } from './models/Package';
import { Blog } from './models/Blog';

const seedData = async () => {
  try {
    console.log('[Seed Script] Connecting to MongoDB...');
    await mongoose.connect(env.MONGO_URI);

    console.log('[Seed Script] Clearing existing collections...');
    await Admin.deleteMany({});
    await Package.deleteMany({});
    await Blog.deleteMany({});

    // Seed Admin
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('admin123', salt);
    const admin = await Admin.create({
      name: 'Destinova Lead Admin',
      email: 'admin@destinova.com',
      passwordHash,
      role: 'admin',
    });
    console.log(`[Seed Script] Seed Admin Created: ${admin.email} / admin123`);

    // Seed Packages
    const packages = await Package.insertMany([
      {
        title: 'Bali Tropical Paradise & Cultural Journey',
        slug: 'bali-tropical-paradise-cultural-journey',
        destination: 'Bali, Indonesia',
        category: 'international',
        description: 'Immerse yourself in lush rice terraces, sacred temples, crystal clear beaches, and vibrant Balinese culture with our premiere 7-day luxury tour.',
        itinerary: [
          { day: 1, title: 'Arrival in Denpasar & Ubud Transfer', description: 'Meet and greet at airport, check-in to jungle resort.' },
          { day: 2, title: 'Ubud Rice Terraces & Monkey Forest', description: 'Explore Tegallalang rice paddies and sacred monkey sanctuary.' },
          { day: 3, title: 'Mount Batur Sunrise Trek', description: 'Early morning volcano hike with panoramic breakfast view.' },
          { day: 4, title: 'Nusa Penida Island Excursion', description: 'Speedboat to Kelingking Beach and Broken Beach.' },
          { day: 5, title: 'Seminyak Beach & Sunset at Tanah Lot', description: 'Relax at beach clubs and visit sea temple.' },
          { day: 6, title: 'Balinese Spa & Cooking Class', description: 'Traditional massage and authentic culinary workshop.' },
          { day: 7, title: 'Souvenir Shopping & Departure', description: 'Final shopping at local markets and airport drop-off.' }
        ],
        inclusions: ['5-Star Luxury Resort Stay', 'Daily Breakfast & 4 Dinners', 'Speedboat Tickets & Transfers', 'English Speaking Private Guide'],
        exclusions: ['International Airfare', 'Personal Expenses & Tipping', 'Travel Insurance'],
        price: 1299,
        discountPrice: 1099,
        duration: { days: 7, nights: 6 },
        images: [
          'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1000&q=80'
        ],
        featured: true,
        rating: 4.9,
      },
      {
        title: 'Majestic Swiss Alps & Lakes Explorer',
        slug: 'majestic-swiss-alps-lakes-explorer',
        destination: 'Interlaken & Zurich, Switzerland',
        category: 'international',
        description: 'Experience majestic snow-capped peaks, scenic train rides on the Glacier Express, and pristine alpine lakes across Switzerland.',
        itinerary: [
          { day: 1, title: 'Arrive Zurich & Scenic Train to Interlaken', description: 'Check-in to mountain view chalet.' },
          { day: 2, title: 'Jungfraujoch - Top of Europe', description: 'Cogwheel train to Europe highest railway station.' },
          { day: 3, title: 'Lake Brienz Cruise & Grindelwald First', description: 'Boating and Cliff Walk thrills.' },
          { day: 4, title: 'Lucerne Chapel Bridge & Mount Pilatus', description: 'Golden round trip cable car adventure.' },
          { day: 5, title: 'Departure from Zurich', description: 'Free morning shopping before flight home.' }
        ],
        inclusions: ['Swiss Travel Pass (First Class)', 'Boutique Hotel Accommodation', 'Jungfraujoch Cable Car Ticket'],
        exclusions: ['Flights', 'Visa Fees'],
        price: 2499,
        discountPrice: 2299,
        duration: { days: 5, nights: 4 },
        images: [
          'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1476514525535-ce74f45814d0?auto=format&fit=crop&w=1000&q=80'
        ],
        featured: true,
        rating: 4.95,
      },
      {
        title: 'Royal Rajasthan Heritage & Desert Safari',
        slug: 'royal-rajasthan-heritage-desert-safari',
        destination: 'Jaipur, Udaipur & Jaisalmer, India',
        category: 'domestic',
        description: 'Walk like royalty through grand palaces, ancient forts, romantic lake palaces, and golden sand dunes under starry night skies.',
        itinerary: [
          { day: 1, title: 'Welcome to Jaipur - The Pink City', description: 'Visit Amber Fort & Hawa Mahal.' },
          { day: 2, title: 'Jaipur City Palace & Jantar Mantar', description: 'Explore royal museum and heritage markets.' },
          { day: 3, title: 'Transfer to Jodhpur - Blue City', description: 'Mehrangarh Fort tour.' },
          { day: 4, title: 'Jaisalmer Thar Desert Camp', description: 'Camel safari, folk dance, and luxury tent stay.' },
          { day: 5, title: 'Udaipur City of Lakes', description: 'Lake Pichola sunset boat ride.' },
          { day: 6, title: 'Departure from Udaipur', description: 'Transfer to airport.' }
        ],
        inclusions: ['Heritage Haveli & Luxury Desert Camp', 'Private AC Vehicle with Chauffeur', 'Cultural Folk Show & Camel Safari'],
        exclusions: ['Monument Camera Fees', 'Personal Items'],
        price: 799,
        discountPrice: 699,
        duration: { days: 6, nights: 5 },
        images: [
          'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=80',
          'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80'
        ],
        featured: true,
        rating: 4.85,
      }
    ]);
    console.log(`[Seed Script] Seeded ${packages.length} Packages.`);

    // Seed Blogs
    const blogs = await Blog.insertMany([
      {
        title: 'Top 10 Hidden Gems in Bali You Must Visit in 2026',
        slug: 'top-10-hidden-gems-in-bali-2026',
        coverImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
        content: `Bali is far more than just bustling Seminyak and crowded Kuta beaches. If you venture off the beaten path, you will discover pristine waterfalls hidden in deep ravines, ancient water palaces, and quiet coastal villages where traditional life carries on undisturbed.`,
        author: 'Aria Thorne',
        tags: ['Travel Tips', 'Asia', 'Bali', 'Adventure'],
      },
      {
        title: 'Ultimate Packing Guide for Autumn in the Swiss Alps',
        slug: 'ultimate-packing-guide-autumn-swiss-alps',
        coverImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1000&q=80',
        content: `Autumn is one of the most breathtaking times to explore Switzerland. As golden foliage blankets alpine valleys and crisp mountain air settles in, packing smartly ensures comfort across shifting mountain temperatures.`,
        author: 'Julian Vance',
        tags: ['Packing Guide', 'Europe', 'Switzerland', 'Trekking'],
      }
    ]);
    console.log(`[Seed Script] Seeded ${blogs.length} Blog Posts.`);

    console.log('[Seed Script] Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('[Seed Script Error]:', error);
    process.exit(1);
  }
};

seedData();

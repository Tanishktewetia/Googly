import supabase from '../config/supabase.js';

/**
 * Initialize home page tables in Supabase
 * This script checks if tables exist and inserts default data if needed
 */

export async function initializeHomePageTables() {
  try {
    console.log('🔧 Initializing home page tables...');

    // Insert default data if tables are empty
    await insertDefaultHomePageData();

    console.log('✅ Home page tables initialized successfully!');
    return { success: true, message: 'Tables initialized' };
  } catch (error) {
    console.error('❌ Error initializing home page tables:', error);
    // Don't throw - allow server to continue even if initialization fails
    return { success: false, message: error.message };
  }
}

async function insertDefaultHomePageData() {
  try {
    console.log('📝 Inserting default home page data...');

    // Check if stats have data
    const { data: statsData } = await supabase
      .from('home_page_stats')
      .select('id')
      .limit(1);

    if (!statsData || statsData.length === 0) {
      console.log('Inserting default stats...');
      const { error: statsError } = await supabase
        .from('home_page_stats')
        .insert([
          {
            stat_key: 'pets_served',
            label: '500+',
            icon: 'Heart',
            color: 'red',
            gradient_from: 'pink-500',
            gradient_to: 'rose-500'
          },
          {
            stat_key: 'client_retention',
            label: '97%',
            icon: 'Star',
            color: 'yellow',
            gradient_from: 'yellow-500',
            gradient_to: 'amber-500'
          },
          {
            stat_key: 'emergency_care',
            label: '24/7',
            icon: 'Shield',
            color: 'blue',
            gradient_from: 'blue-500',
            gradient_to: 'cyan-500'
          },
          {
            stat_key: 'years_experience',
            label: '8+',
            icon: 'Award',
            color: 'purple',
            gradient_from: 'violet-500',
            gradient_to: 'purple-500'
          }
        ]);

      if (statsError) console.error('Error inserting stats:', statsError);
      else console.log('✅ Default stats inserted');
    }

    // Check if services have data
    const { data: servicesData } = await supabase
      .from('home_page_services')
      .select('id')
      .limit(1);

    if (!servicesData || servicesData.length === 0) {
      console.log('Inserting default services...');
      const { error: servicesError } = await supabase
        .from('home_page_services')
        .insert([
          {
            title: 'Bath & Brush',
            subtitle: 'Essential grooming — quick & thorough',
            description: 'Our Bath & Brush service provides essential grooming to keep your pet clean, fresh, and comfortable. Includes professional shampooing, conditioning, thorough drying, and a basic haircut to maintain their coat.',
            image_url: 'https://images.unsplash.com/photo-1597603413826-cd1c06b05222?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBiYXRoJTIwZ3Jvb21pbmd8ZW58MXx8fHwxNzYwODA1NzU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            icon: 'Shield',
            old_price: '₹999',
            price: '₹699',
            display_order: 1
          },
          {
            title: 'Full Grooming',
            subtitle: 'Complete salon-style grooming',
            description: 'Experience our comprehensive Full Grooming package that includes everything your pet needs for a complete makeover. From luxurious bath and conditioning to professional full-body haircut, hygiene trimming, and nail care.',
            image_url: 'https://images.unsplash.com/photo-1730403257848-a38a393f1b60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBmdWxsJTIwZ3Jvb21pbmclMjBzYWxvbnxlbnwxfHx8fDE3NjA4MDU3NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            icon: 'Star',
            old_price: '₹1499',
            price: '₹999',
            display_order: 2
          },
          {
            title: 'Hair Cut',
            subtitle: 'Simple haircut & tidy-up',
            description: 'Quick and professional haircut service that keeps your pet looking neat and tidy. Includes precision cutting, nail clipping, ear cleaning, and detailed attention to face and paw grooming.',
            image_url: 'https://images.unsplash.com/photo-1590503347339-ccd768ad83d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBoYWlyY3V0JTIwdHJpbW1pbmd8ZW58MXx8fHwxNzYwODA1NzU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            icon: 'Users',
            old_price: '₹999',
            price: '₹799',
            display_order: 3
          },
          {
            title: 'Pet Park',
            subtitle: 'Safe outdoor play area',
            description: 'Let your pet enjoy our secure, supervised outdoor play area. Perfect for exercise, socialization, and fun in a safe environment with trained staff supervision and complimentary refreshments.',
            image_url: 'https://images.unsplash.com/photo-1681541017597-ebc9051f8b28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBwYXJrJTIwcGxheWluZ3xlbnwxfHx8fDE3NjA4MDU3NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            icon: 'Heart',
            old_price: '₹699',
            price: '₹499',
            display_order: 4
          },
          {
            title: 'Night Stay',
            subtitle: 'Comfortable overnight care',
            description: 'Comfortable overnight boarding with cozy bedding and personalized care. Your pet will enjoy evening walks, comfortable sleeping arrangements, and you\'ll receive regular photo updates for peace of mind.',
            image_url: 'https://images.unsplash.com/photo-1554745006-8b25b7aeb7cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBzbGVlcGluZyUyMGNvbWZvcnRhYmxlJTIwYmVkfGVufDF8fHx8MTc2MDgwNTc1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            icon: 'Clock',
            old_price: '₹999',
            price: '₹799',
            display_order: 5
          },
          {
            title: 'Day Care',
            subtitle: 'Long-term care in a home-like setting',
            description: 'Professional day care services providing a home-like environment for your pet. Includes personalized daily routines, regular exercise, play time, and comfortable resting areas with loving care throughout the day.',
            image_url: 'https://images.unsplash.com/photo-1743763959056-41bbb557272d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBib2FyZGluZyUyMGNhcmV8ZW58MXx8fHwxNzYwODA1NzU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            icon: 'Award',
            old_price: '₹1299',
            price: '₹899',
            display_order: 6
          }
        ]);

      if (servicesError) console.error('Error inserting services:', servicesError);
      else console.log('✅ Default services inserted');
    }

    // Check if memberships have data
    const { data: membershipsData } = await supabase
      .from('home_page_memberships')
      .select('id')
      .limit(1);

    if (!membershipsData || membershipsData.length === 0) {
      console.log('Inserting default memberships...');
      const { error: membershipsError } = await supabase
        .from('home_page_memberships')
        .insert([
          {
            title: 'Monthly Plan',
            price: '₹10,000',
            duration: '1 Month',
            is_popular: false,
            gradient_from: 'violet-500',
            gradient_to: 'purple-500',
            display_order: 1
          },
          {
            title: 'Quarterly Plan',
            price: '₹20,000',
            duration: '3 Months',
            is_popular: true,
            gradient_from: 'cyan-500',
            gradient_to: 'blue-500',
            display_order: 2
          },
          {
            title: 'Half-Yearly Plan',
            price: '₹35,000',
            duration: '6 Months',
            is_popular: false,
            gradient_from: 'pink-500',
            gradient_to: 'rose-500',
            display_order: 3
          },
          {
            title: 'Boarding Special',
            price: '₹1,500/day',
            duration: 'Flexible',
            is_popular: false,
            gradient_from: 'orange-500',
            gradient_to: 'amber-500',
            display_order: 4
          }
        ]);

      if (membershipsError) console.error('Error inserting memberships:', membershipsError);
      else console.log('✅ Default memberships inserted');

      // Now insert membership features (need membership IDs)
      const { data: memberships } = await supabase
        .from('home_page_memberships')
        .select('id');

      if (memberships && memberships.length === 4) {
        const membershipFeatures = [
          // Monthly Plan features (membership 1)
          ...Array.from(
            { length: 5 },
            (_, i) => ({
              membership_id: memberships[0].id,
              feature_text: ['4 Full Grooming Sessions', '8 Park Visits', 'Daily Updates', 'Priority Booking', '10% Discount on Add-ons'][i],
              display_order: i + 1
            })
          ),
          // Quarterly Plan features (membership 2)
          ...Array.from(
            { length: 6 },
            (_, i) => ({
              membership_id: memberships[1].id,
              feature_text: ['12 Full Grooming Sessions', 'Unlimited Park Visits', 'Daily Photo/Video Updates', 'Priority Booking', '15% Discount on Add-ons', 'Free Health Check'][i],
              display_order: i + 1
            })
          ),
          // Half-Yearly Plan features (membership 3)
          ...Array.from(
            { length: 7 },
            (_, i) => ({
              membership_id: memberships[2].id,
              feature_text: ['24 Full Grooming Sessions', 'Unlimited Park Visits', '24/7 Photo/Video Access', 'VIP Priority Booking', '20% Discount on All Services', 'Free Monthly Health Check', 'Complimentary Training Sessions'][i],
              display_order: i + 1
            })
          ),
          // Boarding Special features (membership 4)
          ...Array.from(
            { length: 6 },
            (_, i) => ({
              membership_id: memberships[3].id,
              feature_text: ['24/7 Supervision', 'Climate Controlled Room', '3 Meals + Snacks', 'Daily Exercise', 'Photo Updates', 'Emergency Vet Access'][i],
              display_order: i + 1
            })
          )
        ];

        const { error: featuresError } = await supabase
          .from('home_page_membership_features')
          .insert(membershipFeatures);

        if (featuresError) console.error('Error inserting membership features:', featuresError);
        else console.log('✅ Membership features inserted');
      }

      // Now insert service features (need service IDs)
      const { data: services } = await supabase
        .from('home_page_services')
        .select('id');

      if (services && services.length === 6) {
        const serviceFeatures = [
          // Bath & Brush features (service 1)
          { service_id: services[0].id, feature_text: 'Bath With Shampoo', display_order: 1 },
          { service_id: services[0].id, feature_text: 'Conditioning', display_order: 2 },
          { service_id: services[0].id, feature_text: 'Blow Drying', display_order: 3 },
          { service_id: services[0].id, feature_text: 'Basic Haircut', display_order: 4 },
          // Full Grooming features (service 2)
          { service_id: services[1].id, feature_text: 'Bath With Shampoo & Conditioner', display_order: 1 },
          { service_id: services[1].id, feature_text: 'Full Body Haircut', display_order: 2 },
          { service_id: services[1].id, feature_text: 'Hygiene Haircut', display_order: 3 },
          { service_id: services[1].id, feature_text: 'Nail Trimming', display_order: 4 },
          // Hair Cut features (service 3)
          { service_id: services[2].id, feature_text: 'Dog Hair Cut', display_order: 1 },
          { service_id: services[2].id, feature_text: 'Nail Clipping', display_order: 2 },
          { service_id: services[2].id, feature_text: 'Ear Cleaning', display_order: 3 },
          { service_id: services[2].id, feature_text: 'Face & Paws Haircut', display_order: 4 },
          // Pet Park features (service 4)
          { service_id: services[3].id, feature_text: 'Supervised Play', display_order: 1 },
          { service_id: services[3].id, feature_text: 'Secure Fenced Area', display_order: 2 },
          { service_id: services[3].id, feature_text: 'Refreshments', display_order: 3 },
          // Night Stay features (service 5)
          { service_id: services[4].id, feature_text: 'Cozy Bedding', display_order: 1 },
          { service_id: services[4].id, feature_text: 'Daily Walks', display_order: 2 },
          { service_id: services[4].id, feature_text: 'Photo Updates', display_order: 3 },
          // Day Care features (service 6)
          { service_id: services[5].id, feature_text: 'Personalized Routines', display_order: 1 },
          { service_id: services[5].id, feature_text: 'Daily Exercise', display_order: 2 },
          { service_id: services[5].id, feature_text: 'Comfortable Stays', display_order: 3 }
        ];

        const { error: featuresError } = await supabase
          .from('home_page_service_features')
          .insert(serviceFeatures);

        if (featuresError) console.error('Error inserting service features:', featuresError);
        else console.log('✅ Service features inserted');
      }
    }

    console.log('✅ Default home page data insertion complete');
  } catch (error) {
    console.error('Error inserting default data:', error);
    throw error;
  }
}

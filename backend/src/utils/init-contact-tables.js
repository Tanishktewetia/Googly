import supabase from '../config/supabase.js';

/**
 * Initialize contact page tables in Supabase
 * This script checks if tables exist and inserts default data if needed
 */

export async function initializeContactTables() {
  try {
    console.log('🔧 Initializing contact page tables...');

    // Insert default data if tables are empty
    await insertDefaultData();

    console.log('✅ Contact page tables initialized successfully!');
    return { success: true, message: 'Tables initialized' };
  } catch (error) {
    console.error('❌ Error initializing tables:', error);
    // Don't throw - allow server to continue even if initialization fails
    return { success: false, message: error.message };
  }
}

async function insertDefaultData() {
  try {
    console.log('📝 Inserting default data...');

    // Check if contact_methods has data
    const { data: methodsData } = await supabase
      .from('contact_methods')
      .select('id')
      .limit(1);

    if (!methodsData || methodsData.length === 0) {
      console.log('Inserting default contact methods...');
      const { error: methodsError } = await supabase
        .from('contact_methods')
        .insert([
          {
            method_type: 'phone',
            title: 'Call Us',
            primary_text: '+91 8265838679',
            secondary_text: 'Mon-Sun: 7AM - 7PM',
            tertiary_text: '24/7 Emergency Available',
            button_text: 'Call Now',
            button_link: 'tel:+918265838679',
            icon_color: 'from-blue-500 to-cyan-500',
            display_order: 1,
            is_active: true
          },
          {
            method_type: 'email',
            title: 'Email Us',
            primary_text: 'goooglypetboarding@gmail.com',
            secondary_text: 'Quick Response',
            tertiary_text: 'We reply within 24 hours',
            button_text: 'Send Email',
            button_link: 'mailto:goooglypetboarding@gmail.com',
            icon_color: 'from-violet-500 to-purple-500',
            display_order: 2,
            is_active: true
          },
          {
            method_type: 'location',
            title: 'Visit Us',
            primary_text: 'UPSIDC Site C, Surajpur',
            secondary_text: 'Greater Noida, Tilpata Karanwas',
            tertiary_text: 'Uttar Pradesh 201311',
            button_text: 'Get Directions',
            button_link: 'https://www.google.com/maps/place/Googlypet/@28.522009,77.533879,16z/data=!4m6!3m5!1s0x390cebdee1fb682b:0x9822d36f82241f7!8m2!3d28.5220092!4d77.5338793!16s%2Fg%2F11ykh84_kn!5m1!1e1?hl=en&entry=ttu&g_ep=EgoyMDI1MTAyMC4wIKXMDSoASAFQAw%3D%3D',
            icon_color: 'from-pink-500 to-rose-500',
            display_order: 3,
            is_active: true
          }
        ]);

      if (methodsError) console.error('Error inserting contact methods:', methodsError);
      else console.log('✅ Default contact methods inserted');
    }

    // Check if hours has data
    const { data: hoursData } = await supabase
      .from('hours_of_operation')
      .select('id')
      .limit(1);

    if (!hoursData || hoursData.length === 0) {
      console.log('Inserting default hours...');
      const { error: hoursError } = await supabase
        .from('hours_of_operation')
        .insert([
          {
            day: 'Monday - Friday',
            opening_time: '07:00:00',
            closing_time: '19:00:00',
            status: 'Open',
            display_order: 1,
            is_active: true
          },
          {
            day: 'Saturday',
            opening_time: '08:00:00',
            closing_time: '18:00:00',
            status: 'Open',
            display_order: 2,
            is_active: true
          },
          {
            day: 'Sunday',
            opening_time: '09:00:00',
            closing_time: '17:00:00',
            status: 'Open',
            display_order: 3,
            is_active: true
          },
          {
            day: 'Holidays',
            opening_time: '10:00:00',
            closing_time: '16:00:00',
            status: 'Call',
            display_order: 4,
            is_active: true
          }
        ]);

      if (hoursError) console.error('Error inserting hours:', hoursError);
      else console.log('✅ Default hours inserted');
    }

    // Check if FAQs have data
    const { data: faqData } = await supabase
      .from('contact_faq')
      .select('id')
      .limit(1);

    if (!faqData || faqData.length === 0) {
      console.log('Inserting default FAQs...');
      const { error: faqError } = await supabase
        .from('contact_faq')
        .insert([
          {
            question: "What should I bring for my pet's first visit?",
            answer: "Please bring current vaccination records (rabies, DHPP, bordetella), any medications, your pet's favorite toy or blanket, and emergency contact information.",
            display_order: 1,
            is_active: true
          },
          {
            question: "How do you handle pets with special dietary needs?",
            answer: "We create custom meal plans and can accommodate any dietary restrictions or special feeding schedules. Our staff is trained in nutrition management and medication administration.",
            display_order: 2,
            is_active: true
          },
          {
            question: "What's your cancellation policy?",
            answer: "We require 24 hours notice for cancellations. Same-day cancellations may incur a fee unless it's an emergency situation.",
            display_order: 3,
            is_active: true
          },
          {
            question: "Do you offer tours of the facility?",
            answer: "Absolutely! We encourage all new clients to tour our facility. Free tours are available during business hours, and we can schedule special appointments for your convenience.",
            display_order: 4,
            is_active: true
          },
          {
            question: "What safety protocols do you have in place?",
            answer: "We maintain strict safety protocols including 24/7 monitoring, secure facility access, health screenings, emergency procedures, and certified staff training.",
            display_order: 5,
            is_active: true
          }
        ]);

      if (faqError) console.error('Error inserting FAQs:', faqError);
      else console.log('✅ Default FAQs inserted');
    }

    console.log('✅ Default data insertion complete');
  } catch (error) {
    console.error('Error inserting default data:', error);
  }
}

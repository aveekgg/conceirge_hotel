import { FormData } from '../types';

export interface ResponseTemplate {
  type: 'text' | 'form' | 'cart' | 'products' | 'confirmation';
  content: string;
  data?: any;
}

export class ResponseTemplates {
  // Form templates for luxury hotel services
  static roomReservation(): FormData {
    return {
      title: 'Reserve Your Suite',
      description: 'Experience unparalleled luxury at Taj Hotels. Let us create your perfect stay.',
      fields: [
        {
          id: 'guest_name',
          type: 'text',
          label: 'Full Name',
          required: true,
          placeholder: 'Enter your full name'
        },
        {
          id: 'email',
          type: 'email',
          label: 'Email Address',
          required: true,
          placeholder: 'your.email@example.com'
        },
        {
          id: 'phone',
          type: 'phone',
          label: 'Phone Number',
          required: true,
          placeholder: '+91 98765 43210'
        },
        {
          id: 'check_in_date',
          type: 'date',
          label: 'Check-in Date',
          required: true,
          minDate: new Date().toISOString().split('T')[0]
        },
        {
          id: 'check_out_date',
          type: 'date',
          label: 'Check-out Date',
          required: true,
          minDate: new Date().toISOString().split('T')[0]
        },
        {
          id: 'suite_type',
          type: 'select',
          label: 'Suite Preference',
          required: true,
          options: [
            'Deluxe Room - City View',
            'Executive Suite - Premium Amenities',
            'Presidential Suite - Ultimate Luxury',
            'Heritage Room - Colonial Charm',
            'Pool Villa - Private Paradise'
          ]
        },
        {
          id: 'special_requests',
          type: 'textarea',
          label: 'Special Requests',
          required: false,
          placeholder: 'Any special arrangements, celebrations, or preferences?'
        }
      ],
      submitLabel: 'Reserve Suite'
    };
  }

  static diningReservation(): FormData {
    return {
      title: 'Dining Reservation',
      description: 'Indulge in culinary excellence at our award-winning restaurants.',
      fields: [
        {
          id: 'guest_name',
          type: 'text',
          label: 'Full Name',
          required: true,
          placeholder: 'Enter your full name'
        },
        {
          id: 'party_size',
          type: 'select',
          label: 'Party Size',
          required: true,
          options: ['1', '2', '3', '4', '5', '6', '7', '8', '9+']
        },
        {
          id: 'reservation_date',
          type: 'date',
          label: 'Reservation Date',
          required: true,
          minDate: new Date().toISOString().split('T')[0]
        },
        {
          id: 'reservation_time',
          type: 'select',
          label: 'Preferred Time',
          required: true,
          options: [
            '7:00 PM - 8:00 PM',
            '8:00 PM - 9:00 PM',
            '9:00 PM - 10:00 PM',
            '10:00 PM - 11:00 PM'
          ]
        },
        {
          id: 'restaurant',
          type: 'select',
          label: 'Restaurant',
          required: true,
          options: [
            'Masque - Fine Dining',
            'Bombay Canteen - Modern Indian',
            'The Table - All-Day Dining',
            'Southern Spice - Regional Cuisine',
            'The Bar - Cocktails & Light Bites'
          ]
        },
        {
          id: 'dietary_requirements',
          type: 'textarea',
          label: 'Dietary Requirements',
          required: false,
          placeholder: 'Any allergies, preferences, or special dietary needs?'
        },
        {
          id: 'special_occasion',
          type: 'text',
          label: 'Special Occasion',
          required: false,
          placeholder: 'Birthday, anniversary, or other celebration?'
        }
      ],
      submitLabel: 'Reserve Table'
    };
  }

  static spaBooking(): FormData {
    return {
      title: 'Spa & Wellness Experience',
      description: 'Rejuvenate your senses with our world-class spa treatments.',
      fields: [
        {
          id: 'guest_name',
          type: 'text',
          label: 'Full Name',
          required: true,
          placeholder: 'Enter your full name'
        },
        {
          id: 'treatment_date',
          type: 'date',
          label: 'Treatment Date',
          required: true,
          minDate: new Date().toISOString().split('T')[0]
        },
        {
          id: 'treatment_time',
          type: 'select',
          label: 'Preferred Time',
          required: true,
          options: [
            '9:00 AM - 10:00 AM',
            '10:00 AM - 11:00 AM',
            '11:00 AM - 12:00 PM',
            '2:00 PM - 3:00 PM',
            '3:00 PM - 4:00 PM',
            '4:00 PM - 5:00 PM',
            '5:00 PM - 6:00 PM'
          ]
        },
        {
          id: 'treatment_type',
          type: 'select',
          label: 'Treatment Type',
          required: true,
          options: [
            'Signature Ayurvedic Massage (90 min)',
            'Couples Spa Ritual (120 min)',
            'Anti-Aging Facial (60 min)',
            'Stress Relief Therapy (75 min)',
            'Wellness Package (180 min)'
          ]
        },
        {
          id: 'therapist_preference',
          type: 'select',
          label: 'Therapist Preference',
          required: false,
          options: ['Male', 'Female', 'No Preference']
        },
        {
          id: 'additional_requests',
          type: 'textarea',
          label: 'Additional Requests',
          required: false,
          placeholder: 'Any specific areas of focus or special requirements?'
        }
      ],
      submitLabel: 'Book Treatment'
    };
  }

  static conciergeRequest(): FormData {
    return {
      title: 'Concierge Request',
      description: 'Our expert concierge team is here to fulfill your every need.',
      fields: [
        {
          id: 'guest_name',
          type: 'text',
          label: 'Full Name',
          required: true,
          placeholder: 'Enter your full name'
        },
        {
          id: 'request_type',
          type: 'select',
          label: 'Service Type',
          required: true,
          options: [
            'Airport Transfer',
            'City Tour & Transportation',
            'Event Tickets & Reservations',
            'Personal Shopping Assistance',
            'Special Occasion Arrangements',
            'Business Meeting Setup',
            'Medical Appointments',
            'Pet Care Services',
            'Other'
          ]
        },
        {
          id: 'request_date',
          type: 'date',
          label: 'Service Date',
          required: true,
          minDate: new Date().toISOString().split('T')[0]
        },
        {
          id: 'party_size',
          type: 'select',
          label: 'Number of Guests',
          required: false,
          options: ['1', '2', '3', '4', '5', '6', '7', '8', '9+']
        },
        {
          id: 'budget_range',
          type: 'select',
          label: 'Budget Range',
          required: false,
          options: ['Under ₹5,000', '₹5,000-₹15,000', '₹15,000-₹50,000', '₹50,000+']
        },
        {
          id: 'specific_details',
          type: 'textarea',
          label: 'Specific Details',
          required: true,
          placeholder: 'Please provide details about your request...'
        }
      ],
      submitLabel: 'Submit Request'
    };
  }

  static guestProfile(): FormData {
    return {
      title: 'Guest Profile & Preferences',
      description: 'Help us personalize your Taj experience with your preferences.',
      fields: [
        {
          id: 'full_name',
          type: 'text',
          label: 'Full Name',
          required: true,
          placeholder: 'Enter your full name'
        },
        {
          id: 'email',
          type: 'email',
          label: 'Email Address',
          required: true,
          placeholder: 'your.email@example.com'
        },
        {
          id: 'phone',
          type: 'phone',
          label: 'Phone Number',
          required: true,
          placeholder: '+91 98765 43210'
        },
        {
          id: 'inner_circle_number',
          type: 'text',
          label: 'Taj InnerCircle Number (Optional)',
          required: false,
          placeholder: 'Your loyalty program number'
        },
        {
          id: 'room_preferences',
          type: 'select',
          label: 'Room Preferences',
          required: false,
          options: [
            'City View',
            'Garden View',
            'Pool View',
            'High Floor',
            'Quiet Room',
            'Connecting Rooms'
          ]
        },
        {
          id: 'dietary_restrictions',
          type: 'textarea',
          label: 'Dietary Restrictions & Preferences',
          required: false,
          placeholder: 'Any allergies, preferences, or special dietary needs?'
        },
        {
          id: 'special_interests',
          type: 'textarea',
          label: 'Special Interests & Hobbies',
          required: false,
          placeholder: 'Art, culture, sports, wellness, or other interests?'
        }
      ],
      submitLabel: 'Save Profile'
    };
  }

  // Response text templates for luxury concierge
  static getTextTemplates() {
    return {
      greeting: "🏨 Welcome to Taj Hotels. I'm your personal concierge, here to ensure your stay is nothing short of extraordinary. Whether you need dining reservations, spa treatments, or exclusive experiences, I'm at your service. How may I assist you today?",

      formIntroduction: "I'd be delighted to arrange that for you. To provide the most personalized service, I'll need some details from you. Please fill out this information:",

      reservationConfirmation: (service: string, date: string) =>
        `✅ Your ${service} has been confirmed for ${date}. You'll receive a detailed confirmation via email and SMS. We're excited to serve you!`,

      conciergeRequestReceived: "✅ Your concierge request has been received. Our team will personally attend to your needs and follow up within the next hour. Is there anything else we can arrange for you?",

      profileSaved: "✅ Your guest profile has been saved. We'll use this information to personalize every aspect of your stay. Thank you for choosing Taj Hotels.",

      diningRecommendation: (cuisine: string, restaurant: string) =>
        `🍽️ For ${cuisine} cuisine, I highly recommend ${restaurant}. Our chef has crafted an exquisite menu featuring the finest ingredients. Would you like me to make a reservation?`,

      spaRecommendation: (treatment: string) =>
        `🧘‍♀️ Our ${treatment} is renowned for its therapeutic benefits and luxurious experience. Our certified therapists use only premium products. Shall I book this for you?`,

      experienceSuggestion: (interest: string) =>
        `✨ Based on your interest in ${interest}, I suggest our exclusive private tour of the city's cultural heritage. This VIP experience includes a personal guide and premium transportation. Would you like to arrange this?`,

      memberWelcome: (name: string, tier: string) =>
        `🌟 Welcome back, ${name}! As a valued ${tier} member of Taj InnerCircle, you're entitled to complimentary upgrades and priority service. How may I enhance your stay today?`,

      weatherBasedSuggestion: (weather: string) =>
        `🌤️ Given ${weather} weather, I recommend our indoor experiences like our award-winning spa or our private art gallery tour. Would you like me to arrange either of these?`,

      celebrationArrangement: (occasion: string) =>
        `🎉 Congratulations on your ${occasion}! I'd be honored to arrange a special celebration. Our team can create a personalized experience with champagne, flowers, and special touches. Shall we discuss the details?`,

      transportationArranged: (type: string, time: string) =>
        `🚗 Your ${type} has been arranged for ${time}. Our chauffeur will meet you in the lobby. For your comfort, we've selected our premium vehicle with all amenities. Safe travels!`,

      roomUpgrade: (currentRoom: string, upgradeRoom: string) =>
        `� As a gesture of our appreciation, we've upgraded you from ${currentRoom} to ${upgradeRoom} at no additional cost. Your new accommodations feature enhanced views and premium amenities. We hope this enhances your stay!`,

      localExpertise: (attraction: string) =>
        `🏛️ As your concierge, I can arrange exclusive access to ${attraction}. This includes skip-the-line entry and a private guide who knows the hidden stories. Would you like to arrange this VIP experience?`,

      wellnessSuggestion: (timeOfDay: string) =>
        `🧘‍♂️ ${timeOfDay} is perfect for our signature wellness experience. Our Ayurvedic treatments use ancient techniques with modern luxury. Shall I book a session for you?`,

      businessSupport: (meetingType: string) =>
        `💼 For your ${meetingType}, I've arranged our executive boardroom with high-speed connectivity and premium catering. Our business center manager will assist with any technical requirements. Is there anything else needed?`,

      familyArrangement: (activity: string) =>
        `👨‍👩‍👧‍👦 For families, I recommend our ${activity} experience. We've arranged special accommodations and activities suitable for all ages. Your children will particularly enjoy the personalized touches we've added.`
    };
  }

  // Quick reply templates for concierge services
  static getQuickReplies() {
    return {
      initial: [
        "Book a room",
        "Dining reservations",
        "Spa treatments",
        "Concierge services"
      ],

      diningOptions: [
        "Fine dining",
        "Casual dining",
        "Room service",
        "Special dietary needs"
      ],

      spaOptions: [
        "Signature treatments",
        "Couples packages",
        "Wellness programs",
        "Therapist preferences"
      ],

      conciergeServices: [
        "Airport transfer",
        "City tours",
        "Event tickets",
        "Personal shopping"
      ],

      afterBooking: [
        "Add special requests",
        "View my bookings",
        "Modify reservation",
        "Explore more services"
      ],

      memberBenefits: [
        "Redeem points",
        "Exclusive offers",
        "Priority booking",
        "Personal preferences"
      ],

      transportation: [
        "Airport pickup",
        "City sightseeing",
        "Private chauffeur",
        "Special occasions"
      ],

      experiences: [
        "Cultural tours",
        "Adventure activities",
        "Culinary experiences",
        "Wellness retreats"
      ]
    };
  }
}
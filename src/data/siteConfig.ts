export interface OperatingDay {
  day: string;
  hours: string;
  isVerified: boolean;
  note?: string;
}

export interface ProgramItem {
  id: string;
  index: string;
  title: string;
  category: 'strength' | 'conditioning' | 'coaching';
  categoryLabel: string;
  summary: string;
  focusAreas: string[];
  spanClass: string;
  image?: string;
  isConfirmedByOwner: boolean;
}

export interface GalleryItem {
  id: string;
  index: string;
  title: string;
  zone: 'strength' | 'conditioning' | 'facility';
  zoneLabel: string;
  caption: string;
  image: string;
  aspectClass: string;
  isRepresentativePhoto: boolean;
}

export interface BenefitItem {
  id: string;
  index: string;
  title: string;
  description: string;
  metricLabel: string;
}

export interface MembershipTopic {
  id: string;
  index: string;
  title: string;
  description: string;
  whatsappPrompt: string;
}

export interface ConfirmedPlan {
  id: string;
  name: string;
  duration: string;
  priceText: string;
  notes: string;
}

export interface VerifiedReview {
  id: string;
  author: string;
  rating: number;
  timeframe: string;
  comment: string;
}

export interface SiteConfig {
  brandName: string;
  category: string;
  coreTagline: string;
  finalTagline: string;
  supportingStatements: string[];
  googleRating: number;
  googleReviewCount: number;
  googleMapsListingUrl: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
  phoneDisplay: string;
  phoneTel: string;
  whatsappNumber: string;
  whatsappUrl: string;
  address: {
    line1: string;
    line2: string;
    locality: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    fullAddress: string;
  };
  operatingInfo: {
    listedClosingTime: string;
    listedSundayOpening: string;
    disclaimer: string;
    schedule: OperatingDay[];
  };
  socialLinks: {
    instagram: string;
    facebook: string;
    youtube: string;
  };
  images: {
    hero: string;
    brandIntro: string;
    strengthExperience: string;
    performanceExperience: string;
    environmentWeights: string;
    environmentConditioning: string;
  };
  programs: ProgramItem[];
  gallery: GalleryItem[];
  benefits: BenefitItem[];
  membershipTopics: MembershipTopic[];
  confirmedPlans: ConfirmedPlan[];
  verifiedReviews: VerifiedReview[];
}

export const INITIAL_SITE_CONFIG: SiteConfig = {
  brandName: 'MASS FITNESS',
  category: 'Unisex Gym / Fitness Center',
  coreTagline: 'BUILT THROUGH DISCIPLINE.',
  finalTagline: 'BUILT THROUGH DISCIPLINE. POWERED BY CONSISTENCY.',
  supportingStatements: [
    'Strength Has No Shortcut.',
    'Every Rep Builds You.',
    'Train Hard. Stay Consistent.',
    'Your Limits Are Meant to Be Challenged.',
  ],
  googleRating: 3.9,
  googleReviewCount: 15,
  googleMapsListingUrl:
    'https://www.google.com/maps/search/?api=1&query=MASS+FITNESS+27+VIP+Garden+behind+Nayara+Petrol+Bunk+Sivanandhapuram+Cuddalore+Old+Town+Tamil+Nadu+607003',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=27+VIP+Garden+behind+Nayara+Petrol+Bunk+Sivanandhapuram+Cuddalore+Old+Town+Tamil+Nadu+607003',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=27%20VIP%20Garden%20Sivanandhapuram%20Cuddalore%20Old%20Town%20Tamil%20Nadu%20607003&t=&z=15&ie=UTF8&iwloc=&output=embed',
  phoneDisplay: '+91 86085 02776',
  phoneTel: 'tel:+918608502776',
  whatsappNumber: '918608502776',
  whatsappUrl: 'https://wa.me/918608502776',
  address: {
    line1: '27, VIP Garden',
    line2: 'Behind Nayara Petrol Bunk',
    locality: 'Sivanandhapuram',
    city: 'Cuddalore Old Town',
    state: 'Tamil Nadu',
    postalCode: '607003',
    country: 'India',
    fullAddress:
      '27, VIP Garden, behind Nayara Petrol Bunk, Sivanandhapuram, Cuddalore Old Town, Tamil Nadu – 607003, India',
  },
  operatingInfo: {
    listedClosingTime: '9:00 PM',
    listedSundayOpening: '7:00 AM',
    disclaimer:
      'Public listing specifies a 9:00 PM closing time and a 7:00 AM Sunday opening. Daily opening hours vary—contact the front desk or edit below as the business owner.',
    schedule: [
      {
        day: 'Sunday',
        hours: '7:00 AM – 9:00 PM',
        isVerified: true,
        note: 'Verified public listing hours',
      },
      {
        day: 'Monday',
        hours: 'Closes at 9:00 PM · Call to confirm opening',
        isVerified: false,
      },
      {
        day: 'Tuesday',
        hours: 'Closes at 9:00 PM · Call to confirm opening',
        isVerified: false,
      },
      {
        day: 'Wednesday',
        hours: 'Closes at 9:00 PM · Call to confirm opening',
        isVerified: false,
      },
      {
        day: 'Thursday',
        hours: 'Closes at 9:00 PM · Call to confirm opening',
        isVerified: false,
      },
      {
        day: 'Friday',
        hours: 'Closes at 9:00 PM · Call to confirm opening',
        isVerified: false,
      },
      {
        day: 'Saturday',
        hours: 'Closes at 9:00 PM · Call to confirm opening',
        isVerified: false,
      },
    ],
  },
  socialLinks: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
  images: {
    hero: '/src/assets/images/hero_athlete_training_1795877426905.jpg',
    brandIntro: '/src/assets/images/brand_intro_strength_1795877426876.jpg',
    strengthExperience: '/src/assets/images/experience_strength_card_1795877427141.jpg',
    performanceExperience: '/src/assets/images/experience_performance_card_1795877428769.jpg',
    environmentWeights: '/src/assets/images/environment_free_weights_1795877428158.jpg',
    environmentConditioning: '/src/assets/images/environment_conditioning_zone_1795877428397.jpg',
  },
  programs: [
    {
      id: 'strength-training',
      index: '01',
      title: 'Strength Training',
      category: 'strength',
      categoryLabel: 'Strength Discipline',
      summary:
        'Progressive resistance training focused on foundational compound lifts, muscular endurance, and structured strength development for men and women.',
      focusAreas: ['Compound Mechanics', 'Progressive Overload', 'Core Stability'],
      spanClass: 'lg:col-span-7',
      image: '/src/assets/images/experience_strength_card_1795877427141.jpg',
      isConfirmedByOwner: false,
    },
    {
      id: 'weight-training',
      index: '02',
      title: 'Weight Training',
      category: 'strength',
      categoryLabel: 'Free Weights & Machines',
      summary:
        'Dedicated free-weight and resistance work designed to help beginners and experienced lifters build lean muscle with proper form.',
      focusAreas: ['Hypertrophy Focus', 'Controlled Tempo', 'Balanced Split'],
      spanClass: 'lg:col-span-5',
      image: '/src/assets/images/environment_free_weights_1795877428158.jpg',
      isConfirmedByOwner: false,
    },
    {
      id: 'general-fitness',
      index: '03',
      title: 'General Fitness',
      category: 'conditioning',
      categoryLabel: 'Daily Conditioning',
      summary:
        'Accessible full-body workout routines built for everyday energy, mobility, posture improvement, and sustainable long-term health.',
      focusAreas: ['Full-Body Mobility', 'Daily Stamina', 'All Fitness Levels'],
      spanClass: 'lg:col-span-4',
      isConfirmedByOwner: false,
    },
    {
      id: 'cardio-training',
      index: '04',
      title: 'Cardio Training',
      category: 'conditioning',
      categoryLabel: 'Endurance & Stamina',
      summary:
        'Heart-rate conditioning and aerobic endurance sessions structured to support stamina, calorie expenditure, and cardiovascular wellness.',
      focusAreas: ['Aerobic Base', 'Interval Pacing', 'Active Recovery'],
      spanClass: 'lg:col-span-4',
      isConfirmedByOwner: false,
    },
    {
      id: 'functional-training',
      index: '05',
      title: 'Functional Training',
      category: 'conditioning',
      categoryLabel: 'Athletic Movement',
      summary:
        'Multi-planar movement patterns that develop coordination, balance, and practical athletic work capacity.',
      focusAreas: ['Dynamic Movement', 'Core Transfer', 'Work Capacity'],
      spanClass: 'lg:col-span-4',
      image: '/src/assets/images/experience_performance_card_1795877428769.jpg',
      isConfirmedByOwner: false,
    },
    {
      id: 'personal-training',
      index: '06',
      title: 'Personal Training',
      category: 'coaching',
      categoryLabel: 'Guided Coaching',
      summary:
        'Enquire directly with the gym management regarding one-on-one supervision, form correction, and goal-specific training schedules.',
      focusAreas: ['Technique Guidance', 'Accountability', 'Custom Pacing'],
      spanClass: 'lg:col-span-12',
      image: '/src/assets/images/brand_intro_strength_1795877426876.jpg',
      isConfirmedByOwner: false,
    },
  ],
  gallery: [
    {
      id: 'free-weight-floor',
      index: '01',
      title: 'Free Weight & Rack Architecture',
      zone: 'strength',
      zoneLabel: 'Strength Zone',
      caption: 'Representative visual theme — heavy iron and structured barbell stations.',
      image: '/src/assets/images/environment_free_weights_1795877428158.jpg',
      aspectClass: 'md:col-span-7',
      isRepresentativePhoto: true,
    },
    {
      id: 'focused-lifting',
      index: '02',
      title: 'Focused Lifting Atmosphere',
      zone: 'strength',
      zoneLabel: 'Barbell Preparation',
      caption: 'Representative visual theme — disciplined preparation before every set.',
      image: '/src/assets/images/brand_intro_strength_1795877426876.jpg',
      aspectClass: 'md:col-span-5',
      isRepresentativePhoto: true,
    },
    {
      id: 'conditioning-stations',
      index: '03',
      title: 'Strength & Conditioning Bay',
      zone: 'facility',
      zoneLabel: 'Training Floor',
      caption: 'Representative visual theme — open layout for multi-joint training.',
      image: '/src/assets/images/environment_conditioning_zone_1795877428397.jpg',
      aspectClass: 'md:col-span-5',
      isRepresentativePhoto: true,
    },
    {
      id: 'heavy-squat-session',
      index: '04',
      title: 'Progressive Strength Work',
      zone: 'strength',
      zoneLabel: 'Rack Training',
      caption: 'Representative visual theme — committed strength training under load.',
      image: '/src/assets/images/experience_strength_card_1795877427141.jpg',
      aspectClass: 'md:col-span-7',
      isRepresentativePhoto: true,
    },
    {
      id: 'functional-movement',
      index: '05',
      title: 'Purpose-Driven Conditioning',
      zone: 'conditioning',
      zoneLabel: 'Functional Floor',
      caption: 'Representative visual theme — dynamic movement for unisex members.',
      image: '/src/assets/images/experience_performance_card_1795877428769.jpg',
      aspectClass: 'md:col-span-6',
      isRepresentativePhoto: true,
    },
    {
      id: 'unisex-training-culture',
      index: '06',
      title: 'Unisex Training Culture',
      zone: 'facility',
      zoneLabel: 'Community Standard',
      caption: 'Representative visual theme — welcoming men and women across all fitness levels.',
      image: '/src/assets/images/hero_athlete_training_1795877426905.jpg',
      aspectClass: 'md:col-span-6',
      isRepresentativePhoto: true,
    },
  ],
  benefits: [
    {
      id: 'consistency',
      index: '01',
      title: 'Focus on Consistency',
      description:
        'Real physical change does not happen in a single workout. Our environment is structured to help you show up day after day without distraction.',
      metricLabel: 'Daily Discipline',
    },
    {
      id: 'confidence',
      index: '02',
      title: 'Build Lasting Confidence',
      description:
        'Whether you are stepping onto a gym floor for the first time or pushing past a plateau, every completed session reinforces self-belief.',
      metricLabel: 'All Levels Welcome',
    },
    {
      id: 'personal-goals',
      index: '03',
      title: 'Work Toward Personal Goals',
      description:
        'Train at your own pace toward strength, weight management, stamina, or general fitness with clear personal milestones.',
      metricLabel: 'Goal-Oriented Focus',
    },
    {
      id: 'healthy-routines',
      index: '04',
      title: 'Create Healthy Routines',
      description:
        'Conveniently located at VIP Garden in Sivanandhapuram, Cuddalore Old Town, making it practical to anchor training into your daily schedule.',
      metricLabel: 'Cuddalore Old Town',
    },
    {
      id: 'supportive-environment',
      index: '05',
      title: 'Supportive Unisex Environment',
      description:
        'A respectful, focused training space where both male and female members can train seriously and comfortably.',
      metricLabel: 'Unisex Training Floor',
    },
  ],
  membershipTopics: [
    {
      id: 'membership-options',
      index: '01',
      title: 'Membership Enquiry',
      description:
        'Request current monthly, quarterly, or annual membership options directly from the MASS FITNESS front desk.',
      whatsappPrompt:
        'Hi MASS FITNESS, I would like to enquire about current membership options and fee details.',
    },
    {
      id: 'available-timings',
      index: '02',
      title: 'Available Timings & Batch Hours',
      description:
        'Confirm morning and evening opening hours, peak training windows, and unisex batch schedules before you visit.',
      whatsappPrompt:
        'Hi MASS FITNESS, could you share the current morning and evening operating hours for weekdays and weekends?',
    },
    {
      id: 'program-availability',
      index: '03',
      title: 'Program & Training Availability',
      description:
        'Check current availability for strength training, weight training, general fitness, cardio, or personal guidance.',
      whatsappPrompt:
        'Hi MASS FITNESS, I want to check which training programs and coaching options are currently available.',
    },
    {
      id: 'first-visit',
      index: '04',
      title: 'Schedule an In-Person Gym Visit',
      description:
        'Plan a walkthrough at 27, VIP Garden, behind Nayara Petrol Bunk, Sivanandhapuram to inspect the space in person.',
      whatsappPrompt:
        'Hi MASS FITNESS, I would like to visit the gym in Sivanandhapuram, Cuddalore Old Town to see the facility.',
    },
  ],
  confirmedPlans: [],
  verifiedReviews: [],
};

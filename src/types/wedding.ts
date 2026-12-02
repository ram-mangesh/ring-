export interface CouplePerson {
  title?: string;
  name: string;
  fullName: string;
  role: 'Groom' | 'Bride';
  parents: {
    father: string;
    mother: string;
  };
  photo?: string;
}

export interface WeddingDates {
  wedding: string; // ISO 8601 string, e.g. "2026-06-29T19:00:00+05:30"
  engagement?: string;
  countdown?: string;
  timezone?: string;
  displayWeddingDate: string; // "June 29, 2026"
  displayShortDate: string; // "29-06-2026"
}

export interface InvocationConfig {
  ganeshaMantra: {
    sanskrit: string;
    englishTransliteration?: string;
    meaning?: string;
  };
  blessings: {
    groomLineage: string;
    brideLineage: string;
  };
}

export interface WeddingEvent {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  secondaryTime?: string;
  description?: string;
  venueName: string;
  address: string;
  mapsUrl: string;
  image: string;
  icon?: string;
}

export interface VenueDetail {
  id: string;
  type: string;
  name: string;
  address: string;
  mapsUrl?: string;
  contacts?: Array<{
    name: string;
    phone: string;
  }>;
}

export interface GuestWish {
  id: string;
  name: string;
  message: string;
  date?: string;
}

export interface FamilyMemberGroup {
  title: string; // "With Regards" | "With Best Compliments" | "Little Flowers" | "Our Concerns"
  items: string[];
}

export interface RSVPCoordinator {
  name: string;
  phone: string;
  displayPhone: string;
  whatsappUrl: string;
  callUrl: string;
}

export interface WeddingConfig {
  meta: {
    title: string;
    description: string;
    siteUrl: string;
    ogImage: string;
  };
  openingCover: {
    video: string;
    poster: string;
    tapHint: string;
  };
  audio: {
    src: string;
    title: string;
    loop: boolean;
    startAtSeconds?: number;
  };
  couple: {
    groom: CouplePerson;
    bride: CouplePerson;
    title: string; // "Shresth Weds Manya"
    subtitle: string; // "The Celebration"
    heroImage: string;
    portraitImage: string;
  };
  dates: WeddingDates;
  invocation: InvocationConfig;
  events: WeddingEvent[];
  venues: VenueDetail[];
  wishes: GuestWish[];
  family: {
    withRegards: string[];
    withBestCompliments: string[];
    littleFlowers: string[];
    ourConcerns: string[];
  };
  rsvp: {
    enabled: boolean;
    coordinators: RSVPCoordinator[];
  };
  reminder: {
    title: string;
    subtitle: string;
    instruction: string;
    calendarEvent: {
      title: string;
      description: string;
      location: string;
      startDate: string; // "20260629T190000"
      endDate: string; // "20260630T020000"
    };
  };
  footer: {
    title: string;
    date: string;
    creditText: string;
    creditLink: string;
  };
}

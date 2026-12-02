import type { WeddingConfig } from '../types/wedding';

export const weddingConfig: WeddingConfig = {
  meta: {
    title: "मृणाल आणि निशा यांच्या साखरपुडा सोहळ्याचे निमंत्रण",
    description:
      "ज्येष्ठांच्या आशीर्वादाने, मृणाल आणि निशा यांच्या साखरपुडा सोहळ्यास आपण सहकुटुंब उपस्थित राहून आशीर्वाद द्यावेत, ही सस्नेह विनंती.",
    siteUrl: "https://arjunwedsmeenakshi.com",
    ogImage: "/assets/images/couple-portrait.jpg"
  },

  openingCover: {
    video: "/assets/video/envelope-open.mp4",
    poster: "/assets/images/envelope-poster.jpg",
    tapHint: "उघडण्यासाठी स्पर्श करा"
  },

  audio: {
    src: "/assets/audio/sar-sukhachi-shravani.mp3",
    title: "सर सुखाची श्रावणी",
    loop: true,
    startAtSeconds: 45
  },

  couple: {
    title: "मृणाल आणि निशा यांचा विवाह",
    subtitle: "सुंदर नवजीवनाची सुरुवात",

    heroImage: "/assets/images/hero-couple.jpg",
    portraitImage: "/assets/images/couple-portrait.jpg",

    groom: {
      title: "चि.",
      name: "मृणाल",
      fullName: "चि. मृणाल",
      role: "Groom",

      parents: {
        father: "Shri R. Srinivasan",
        mother: "Smt. Lakshmi Srinivasan"
      }
    },

    bride: {
      title: "चि. सौ. कां.",
      name: "निशा",
      fullName: "चि. सौ. कां. निशा",
      role: "Bride",

      parents: {
        father: "Shri S. Ramesh",
        mother: "Smt. Meena Ramesh"
      }
    }
  },

  dates: {
    wedding: "2026-11-29T09:00:00+05:30",
    engagement: "2026-11-27T18:00:00+05:30",
    countdown: "2026-12-06T17:00:00+05:30",

    timezone: "Asia/Kolkata",

    displayWeddingDate: "६ डिसेंबर २०२६",
    displayShortDate: "६-१२-२०२६"
  },

  invocation: {
    ganeshaMantra: {
      sanskrit: "❀ ॥ श्री गणेशाय नमः ॥ ❀",
      meaning:
        "श्री गणेशाच्या आशीर्वादाने प्रेम, सौहार्द आणि सहजीवनाच्या या सुंदर प्रवासाची सुरुवात करीत आहोत."
    },

    blessings: {
      groomLineage: "श्री. मनोज गणपत धुमाळ यांचा ज्येष्ठ पुत्र",
      brideLineage: "श्री. विठ्ठल नामदेव चिकणे यांची ज्येष्ठ कन्या."
    }
  },

  events: [
    {
      id: "nichayathartham",
      title: "Nichayathartham",
      subtitle: "The Engagement Ceremony",

      date: "Nov 27, 2026",
      time: "06:00 PM",

      description:
        "A traditional exchange of rings and blessings as the families come together to celebrate the union.",

      venueName: "Sri Lakshmi Mahal",
      address: "Coimbatore, Tamil Nadu",

      mapsUrl: "https://maps.google.com",

      image: "/assets/images/event-engagement.jpg"
    },

    {
      id: "vratham",
      title: "Vratham",
      subtitle: "Seeking Divine Blessings",

      date: "Nov 28, 2026",
      time: "08:00 AM",

      description:
        "A sacred ceremony performed by both families seeking the blessings of the ancestors and the divine before the wedding.",

      venueName: "At Our Residence",
      address: "Coimbatore, Tamil Nadu",

      mapsUrl: "https://maps.google.com",
      image: "/assets/images/Vratham.jpg"
    },

    {
      id: "janavasam",
      title: "Janavasam",
      subtitle: "The Groom's Procession",

      date: "Nov 28, 2026",
      time: "06:00 PM",

      description:
        "Join us for an evening of music, celebration and the traditional Janavasam procession welcoming the groom.",

      venueName: "Sri Lakshmi Mahal",
      address: "Coimbatore, Tamil Nadu",

      mapsUrl: "https://maps.google.com",
      image: "/assets/images/Janavasam.jpg"
    },

    {
      id: "kashi-yatra",
      title: "Kashi Yatra",
      subtitle: "A Playful Tradition",

      date: "Nov 29, 2026",
      time: "08:30 AM",

      description:
        "A cherished Tamil wedding tradition where the groom symbolically sets out on a spiritual journey before being lovingly persuaded to embrace married life.",

      venueName: "Sri Lakshmi Mahal",
      address: "Coimbatore, Tamil Nadu",

      mapsUrl: "https://maps.google.com",
      image: "/assets/images/kashi-yatra.jpg"
    },

    {
      id: "oonjal",
      title: "Oonjal",
      subtitle: "Love, Laughter & Blessings",

      date: "Nov 29, 2026",
      time: "09:00 AM",

      description:
        "The bride and groom are seated together on the traditional swing as family and friends shower them with blessings.",

      venueName: "Sri Lakshmi Mahal",
      address: "Coimbatore, Tamil Nadu",

      mapsUrl: "https://maps.google.com",
      image: "/assets/images/Oonjal.jpg"
    },

    {
      id: "muhurtham",
      title: "Muhurtham",
      subtitle: "The Sacred Wedding",

      date: "Nov 29, 2026",
      time: "10:30 AM",

      description:
        "The auspicious wedding ceremony featuring the sacred Thaali Kettu, Sapthapathi and traditional Tamil wedding rituals.",

      venueName: "Sri Lakshmi Mahal",
      address: "Coimbatore, Tamil Nadu",

      mapsUrl: "https://maps.google.com",
      image: "/assets/images/Muhurtham.jpg"
    },

    {
      id: "reception",
      title: "Reception",
      subtitle: "An Evening of Celebration",

      date: "Nov 29, 2026",
      time: "06:30 PM",

      description:
        "An evening of joy, music, delicious food and cherished moments with our family and friends.",

      venueName: "Sri Lakshmi Mahal",
      address: "Coimbatore, Tamil Nadu",

      mapsUrl: "https://maps.google.com",

      image: "/assets/images/event-wedding.jpg"
    }
  ],

  venues: [
    {
      id: "venue-engagement",
      type: "निमंत्रक -",
      name: "समस्त धुमाळ परिवार",
      address: "",
      contacts: [
        { name: "मैथिली धुमाळ", phone: "9324322286" },
        { name: "अकलेश धुमाळ", phone: "8779243100" }
      ]
    },

    {
      id: "venue-wedding",
      type: "साखरपुडा सोहळ्याचे ठिकाण",
      name: "मालाड गणेश प्रसाद एस.आर.ए.",
      address: "एफ रेसिडेन्सीसमोर, रहेजा कॉम्प्लेक्स, टाइम्स ऑफ इंडिया, मालाड पूर्व, मुंबई - १७",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Malad%20Ganesh%20Prasad%20SRA%2C%20Opposite%20F%20Residency%2C%20Raheja%20Complex%2C%20Times%20of%20India%2C%20Malad%20East%2C%20Mumbai%20-%2017"
    }
  ],

  wishes: [
    {
      id: "w1",
      name: "Karthik",
      message:
        "Wishing the beautiful couple a lifetime filled with love, laughter and togetherness! 💛🌸"
    },

    {
      id: "w2",
      name: "Priya",
      message:
        "May your journey together be blessed with endless happiness, prosperity and beautiful memories. 💐❤️"
    },

    {
      id: "w3",
      name: "Rohan & Sneha",
      message:
        "Congratulations to you both! May your married life be filled with love, laughter and countless blessings. 💍✨"
    },

    {
      id: "w4",
      name: "Vignesh",
      message:
        "Wishing you both a wonderful beginning and a beautiful life together. வாழ்க வளமுடன்! ❤️"
    },

    {
      id: "w5",
      name: "Divya",
      message:
        "May Lord Ganesha bless your new journey with happiness, peace and prosperity. Congratulations! 🌸"
    },

    {
      id: "w6",
      name: "Suresh & Family",
      message:
        "Heartiest congratulations to the lovely couple. May your home always be filled with love and laughter. 🙏❤️"
    }
  ],

  family: {
    withRegards: [
      "R. Srinivasan - Lakshmi",
      "S. Ramesh - Meena",
      "K. Mahesh - Revathi",
      "V. Suresh - Kavitha"
    ],

    withBestCompliments: [
      "Karthik - Priya",
      "Vignesh - Divya",
      "Arun - Swetha",
      "Sathish - Nandhini",
      "Prakash - Anitha",
      "Ravi - Deepa",
      "Gokul - Harini",
      "Mohan - Shalini"
    ],

    littleFlowers: [
      "Aadhira",
      "Aarav",
      "Dhruv",
      "Nila",
      "Rithvik",
      "Ishaan",
      "Ananya",
      "Kavin",
      "Diya",
      "Yuvan",
      "Aadhav",
      "Varsha",
      "Sanjay",
      "Harini"
    ],

    ourConcerns: [
      "Sri Lakshmi Textiles, Coimbatore",
      "Srinivasa Traders, Coimbatore",
      "Ramesh & Sons, Tiruppur",
      "Meena Silks, Coimbatore"
    ]
  },

  rsvp: {
    enabled: false,

    coordinators: [
      {
        name: "Mr. R. Srinivasan",
        phone: "+919876543210",
        displayPhone: "+91 98765 43210",
        whatsappUrl: "https://wa.me/919876543210",
        callUrl: "tel:+919876543210"
      },

      {
        name: "Mr. Karthik",
        phone: "+919876543211",
        displayPhone: "+91 98765 43211",
        whatsappUrl: "https://wa.me/919876543211",
        callUrl: "tel:+919876543211"
      }
    ]
  },

  reminder: {
    title: "शुभ मंगल दिनाची प्रतीक्षा!",
    subtitle:
      "आपली उपस्थिती आणि आशीर्वाद आमच्या आनंदाच्या सोहळ्याला अधिक खास आणि अविस्मरणीय बनवतील.",

    instruction:
      "खालील बटण दाबा आणि \"जतन करा\" निवडा, जेणेकरून विवाहाची तारीख आपल्या दिनदर्शिकेत नोंदवली जाईल.",

    calendarEvent: {
      title: "मृणाल आणि निशा यांचा विवाह सोहळा",

      description:
        "मृणाल आणि निशा यांच्या विवाह सोहळ्यात सहभागी होण्यासाठी आपले सहकुटुंब स्वागत आहे. शुभ मुहूर्त सकाळी १०:३० वाजता सुरू होईल.",

      location:
        "श्री लक्ष्मी महाल, कोयंबतूर, तामिळनाडू",

      startDate: "20261129T103000",
      endDate: "20261129T130000"
    }
  },

  footer: {
    title: "Arjun Weds Meenakshi",
    date: "29-11-2026",
    creditText: "Crafted with love",
    creditLink: "https://ateliertechnologysolutions.com/"
  }
};
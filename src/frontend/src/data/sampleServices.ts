import type { ServiceListingEntry } from "../backend";
import { ExternalBlob } from "../backend";

export const SAMPLE_SERVICES: ServiceListingEntry[] = [
  {
    id: "sample-1",
    title: "Personal Care",
    displayOrder: 1n,
    shortDescription:
      "Dignified, compassionate assistance with daily living activities so you can start each day with confidence.",
    photo: ExternalBlob.fromURL(
      "/assets/generated/service-personal-care.dim_600x400.jpg",
    ),
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    longDescription:
      "Our Personal Care service provides respectful, person-centred support for the activities of daily living. Every person is unique, and our skilled support workers take time to understand your preferences, routines and goals.\n- Personal hygiene, grooming and dressing\n- Meal preparation and feeding support\n- Medication management and prompting\n- Mobility assistance and transfers\n- Continence management\nAll personal care is delivered by trained, police-checked support workers who respect your privacy and dignity at all times. We work closely with you and your family to create a care routine that feels comfortable and empowering.",
  },
  {
    id: "sample-2",
    title: "Community Participation",
    displayOrder: 2n,
    shortDescription:
      "Get involved, make connections and enjoy meaningful social and recreational activities in your community.",
    photo: ExternalBlob.fromURL(
      "/assets/generated/service-community-participation.dim_600x400.jpg",
    ),
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    longDescription:
      "Community participation is at the heart of a fulfilling life. Our dedicated team supports you to pursue your interests, build friendships and actively engage with the world around you.\n- Social outings (cafes, cinemas, events, sports)\n- Volunteering and community groups\n- Arts, music and recreational programs\n- Shopping and everyday errands\n- Attending appointments and classes\nWe match you with support workers who share your interests and can encourage you to try new things. We believe that strong community connections improve wellbeing, confidence and quality of life for everyone.",
  },
  {
    id: "sample-3",
    title: "Supported Independent Living",
    displayOrder: 3n,
    shortDescription:
      "Live the life you choose in your own home with the right level of support \u2014 from a few hours a week to 24/7 care.",
    photo: ExternalBlob.fromURL(
      "/assets/generated/service-supported-living.dim_600x400.jpg",
    ),
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    longDescription:
      "Supported Independent Living (SIL) helps you live as independently as possible in your own home or in a supported accommodation setting. We tailor the level of support to exactly what you need.\n- In-home support with daily routines\n- Shared accommodation options\n- Overnight and sleepover support\n- 24/7 high-needs care coordination\n- Home maintenance and budgeting assistance\nWe work in partnership with you, your family and allied health professionals to develop a support plan that reflects your goals.",
  },
  {
    id: "sample-4",
    title: "Therapy Support",
    displayOrder: 4n,
    shortDescription:
      "Access allied health therapies \u2014 physio, occupational therapy, speech therapy and more \u2014 coordinated around your needs.",
    photo: ExternalBlob.fromURL(
      "/assets/generated/service-therapy-support.dim_600x400.jpg",
    ),
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    longDescription:
      "Our Therapy Support service connects you with a network of qualified allied health professionals who specialise in disability. We coordinate your therapy schedule so you always have the right support at the right time.\n- Physiotherapy: mobility, strength and pain management\n- Occupational Therapy: daily living skills and home modifications\n- Speech Pathology: communication and swallowing support\n- Psychology: mental health and behaviour support\n- Dietetics: nutrition planning and meal support\nAll therapists are NDIS registered and experienced in working collaboratively with participants and their support networks.",
  },
  {
    id: "sample-5",
    title: "Plan Management",
    displayOrder: 5n,
    shortDescription:
      "Take the stress out of your NDIS budget. Our plan managers handle the paperwork so you can focus on your goals.",
    photo: ExternalBlob.fromURL(
      "/assets/generated/service-plan-management.dim_600x400.jpg",
    ),
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    longDescription:
      "NDIS Plan Management gives you more choice and control over your funding without the administrative burden. Our registered plan managers act on your behalf to ensure your budget is spent correctly and your goals are achieved.\n- Processing and paying service invoices promptly\n- Real-time budget tracking via our online portal\n- Financial reporting for your NDIS review\n- Guidance on what your plan can fund\n- Support to find registered and unregistered providers\nPlan management costs are fully funded under your NDIS plan \u2014 it doesn't come out of your support budget.",
  },
  {
    id: "sample-6",
    title: "Transport Assistance",
    displayOrder: 6n,
    shortDescription:
      "Safe, reliable and accessible transport to get you where you need to go \u2014 appointments, activities and everything in between.",
    photo: ExternalBlob.fromURL(
      "/assets/generated/service-transport.dim_600x400.jpg",
    ),
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    longDescription:
      "Our Transport Assistance service removes one of the most common barriers to community participation \u2014 getting around. We provide safe, accessible and reliable transport for participants across the region.\n- Medical and specialist appointments\n- Day programs and community activities\n- School and TAFE/university\n- Shopping and recreational outings\n- Airport and inter-city transfers\nOur vehicles are fully accessible with wheelchair ramps and restraints. Drivers hold current Working With Children and NDIS Worker Screening checks.",
  },
];

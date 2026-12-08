/**
 * ALL editable text on the site, with the original copy as defaults.
 *
 * The admin (/admin -> Text & Content) edits a copy of this object which is
 * saved to site-data/content.json on the server and merged over these defaults
 * at runtime (see src/cms/merge.ts). That means:
 *   - Adding a new key here is safe: it shows up with its default value.
 *   - Renaming/removing a key drops whatever the client saved under the old name.
 *   - Every array needs at least ONE item - it's the template for new items.
 *
 * Text markup the client can use:
 *   *words*      -> the italic blue accent style used in headings
 *   blank line   -> new paragraph (in long text fields)
 *
 * Image fields inside content ("photo") hold "static:<key>" (a bundled image,
 * see STATIC_IMAGES in media.ts) or an uploaded "/uploads/content/..." URL.
 */
import { SITE } from "@/lib/site";

export const DEFAULTS = {
  site: {
    contact: {
      name: SITE.name,
      addressLine1: SITE.address.line1,
      city: SITE.address.city,
      state: SITE.address.state,
      zip: SITE.address.zip,
      phone: SITE.phone,
      text: SITE.text,
      email: SITE.email,
    },
    hours: SITE.hours.map((h) => ({ d: h.d, h: h.h })),
    social: { ...SITE.social },
    header: { ctaLabel: "Contact Us" },
    footer: {
      blurb: "Integrated concierge medicine, behavioral health, and wellness on James Island, Charleston.",
      visitHeading: "Visit",
      contactHeading: "Contact",
      exploreHeading: "Explore",
      callPrefix: "Call",
      textPrefix: "Text",
      bottomRight: "Charleston, South Carolina · James Island",
    },
    whiteGlove: {
      title: "White Glove Service",
      byline: "Brought to you by Charleston Medicine and Behavioral Health",
      body: "Healthcare delivered with the discretion, attention, and polish of the finest hospitality.",
      ctaLabel: "Become a Patient",
    },
    leadForm: {
      services: ["Concierge Medicine", "Physical Health", "Behavioral Health", "Women's Health", "IV Drip Services", "Other"],
      messagePlaceholder: "Tell us a little about what you're looking for. Please don't include medical details.",
      submitLabel: "Request a Welcome Visit",
      successMessage: "Thanks - we'll be in touch shortly.",
    },

    photos: {
      whiteGlove: {
        blackAndWhite: false,
        showWholePhoto: false,
        focus: "center",
        alt: "A server presenting a covered silver tray with a heart-shaped stethoscope, symbolizing white glove concierge care",
      },
    },
  },

  home: {
    hero: {
      eyebrow: "Charleston, SC",
      title: "Whole-Person Care.",
      titleAccent: "Elevated.",
      body: "Integrated primary care, behavioral health, women's health, and wellness — welcoming patients across the Charleston area.",
      ctaLabel: "Become a Patient",
      callPrefix: "Call",
    },
    teamPhoto: {
      eyebrow: "Meet the Team",
      title: "The people behind your care.",
    },
    services: {
      eyebrow: "Our Services",
      title: "Integrated care, *designed around you*.",
      intro:
        "Five connected specialties under one roof - so your mind and body are treated as the single system they are.",
      learnMore: "Learn more",
      items: [
        {
          title: "Concierge Medicine",
          blurb: "A boutique panel and unhurried appointments built around your life.",
          link: "/concierge-medicine",
        },
        {
          title: "Physical Health",
          blurb: "Proactive primary care, chronic disease management, and onsite diagnostics.",
          link: "/physical-health",
        },
        {
          title: "Behavioral Health",
          blurb: "Psychiatric evaluation, therapy, and thoughtful medication management.",
          link: "/behavioral-health",
        },
        {
          title: "Women's Health",
          blurb: "Concierge gynecology with our certified nurse midwife, Caroline Scruggs.",
          link: "/womens-health",
        },
        {
          title: "IV Drip Services",
          blurb: "Hydration, vitamin, and NAD+ infusions delivered in a calm clinical setting.",
          link: "/iv-drip-services",
        },
      ],
    },
    why: {
      eyebrow: "Why Choose Us",
      title: "A different standard of care.",
      items: [
        { title: "Individualized, high-quality care" },
        { title: "Same-day access when you need us" },
        { title: "Onsite lab and diagnostics" },
        { title: "24-hour provider access for Premier Access members" },
      ],
    },
    banner: {
      title: "The only concierge medical practice in the Lowcountry with a perfect 5-star rating.",
    },
    reviews: {
      eyebrow: "Patient Reviews",
      title: "Real patients, *real feedback*.",
      items: [
        {
          name: "J.B.",
          body: "After a recent move to Charleston and looking for a new doctor and therapist, I finally found a place that fit my wants and needs and more. This has truly been the best experience and I look forward to each visit. I could not recommend this place enough - from the front desk to each doctor, everyone has been amazing.",
        },
        {
          name: "J.T.",
          body: "The number one investment you can make in life is one in yourself. The team at CMBH not only help you to maximize your investment, but they invest in you as well. My life is better having been brought into this warm, loving environment of medical professionals. Don't step over dollars to pick up pennies - book your appointment today.",
        },
        {
          name: "H.T.",
          body: "Dr. Andrews has helped me tremendously in such a short amount of time. He has a unique ability to make you feel as though you are speaking with an old friend, and I find it incredibly easy to open up to him during our sessions. His compassion, professionalism, and genuine investment in his clients sets him apart from others in the field.",
        },
        {
          name: "M.R.",
          body: "Dr. Andrews and his team make you feel so welcome and comfortable. They respond to calls and texts within the same day. After being to countless therapists over the years, I was so grateful to be referred to Dr. Andrews for my daughter. He was able to build a connection with her and get her to open up. I highly recommend Charleston Medicine and Behavioral Health!",
        },
        {
          name: "B.E.",
          body: "My son is in school in Charleston and we were referred to Dr. Andrews from a friend. Everything they do is first class from the time you call until the time you check out. Dr. Andrews and the entire staff are very attentive, caring and kind. Highly recommend to anyone looking for a medical practice that you can trust and one that genuinely cares.",
        },
        {
          name: "J.M.",
          body: "This is a must for anyone in need or just curious about whether life could offer more. A truly game-changing, life-saving experience. I'd give it 10 stars if I could.",
        },
      ],
    },
    teamPreview: {
      eyebrow: "The Team",
      title: "Care delivered by people you'll know by name.",
      linkLabel: "Meet the Full Team →",
      members: [
        { name: "Dr. W. Rodney Andrews", title: "Owner & Founder, DNP, AGNP-BC, PMHNP" },
        { name: "Sarah Zourzoukis", title: "Advanced Practitioner, FNP-BC" },
        { name: "Caroline Scruggs", title: "Advanced Practitioner, MSN, CNM" },
      ],
    },

    photos: {
      team: {
        blackAndWhite: false,
        size: "full",
        alt: "Charleston Medicine and Behavioral Health team",
      },
    },
  },

  concierge: {
    hero: {
      eyebrow: "Concierge Medicine",
      title: "A boutique approach to your health.",
      body: "Personalized attention, elevated care, and meaningful patient relationships.",
    },
    intro: {
      eyebrow: "An elevated standard",
      title: "Concierge Medicine",
      body: [
        "At Charleston Medicine and Behavioral Health, we offer a refined concierge-style healthcare experience centered around personalized attention, elevated care, and meaningful patient relationships. By intentionally maintaining a limited patient panel, our providers are able to dedicate more time, accessibility, and thoughtful attention to every individual we serve.",
        "Our boutique approach allows for unhurried appointments designed around you, giving your provider the opportunity to truly listen, understand your concerns, and develop a tailored plan that supports your overall wellness. From preventive care and behavioral health to ongoing wellness management, every aspect of your experience is designed to feel seamless, attentive, and highly individualized.",
        "At Charleston Medicine and Behavioral Health, healthcare is never rushed or one size fits all. We believe exceptional medicine begins with connection, trust, and care tailored to your unique lifestyle and needs.",
      ].join("\n\n"),
    },
    pillars: {
      eyebrow: "What sets us apart",
      title: "The Four Pillars of Concierge Medicine",
      items: [
        { title: "Relationship-Based Care", body: "We get to know you - your history, your goals, your family, your life." },
        { title: "Accessibility", body: "Same-day access, direct communication, and unhurried appointments." },
        { title: "Personalized Care", body: "Every plan is built around your unique health picture, not a template." },
        { title: "Preventative and Proactive Medicine", body: "We focus on staying ahead of illness, not just treating it." },
      ],
    },
    tiers: {
      eyebrow: "Membership",
      title: "Extended Access Tiers for Concierge Primary Care",
      ctaLabel: "Get started",
      items: [
        {
          name: "Premier Access",
          price: "$300",
          cadence: "/month/person",
          tag: "Most Comprehensive",
          perks: [
            "Top priority scheduling",
            "24/7 after-hours provider access for acute illnesses",
            "365 days/year including weekends and holidays",
            "Elective service discounts",
          ],
        },
        {
          name: "Elite Access",
          price: "$200",
          cadence: "/month/person",
          tag: "Enhanced",
          perks: [
            "Enhanced priority scheduling",
            "After-hours provider access for acute illnesses",
            "Monday–Friday, 8:00am – 8:00pm",
            "Excluding office closures",
          ],
        },
      ],
    },
  },

  physical: {
    hero: {
      eyebrow: "Primary Care",
      title: "Physical Health",
      body: "Proactive, personalized care that treats more than symptoms.",
    },
    intro: {
      eyebrow: "Internal Medicine",
      title: "Care designed around *your whole picture*.",
      body: [
        "At Charleston Medicine and Behavioral Health, we believe healthcare should be proactive, personalized, and thoughtfully designed around each individual we serve. Our approach goes beyond simply treating symptoms. We focus on building long-term relationships and delivering comprehensive care that supports your overall health, wellness, and quality of life.",
        "Whether you are coming in for your annual physical and routine bloodwork, navigating an unexpected illness, managing chronic conditions, or addressing new concerns about your health, our team prioritizes timely access to care and meaningful conversations. We believe patients deserve to feel heard, understood, and genuinely cared for at every visit.",
        "Our internal medicine specialists take the time to understand your complete health picture, including your medical history, lifestyle, goals, and personal needs, allowing us to create customized treatment plans tailored specifically to you.",
      ].join("\n\n"),
      quote:
        "During your consultations with our internal medicine specialists, we take the time to listen to your concerns, thoroughly assess your medical history, and understand your current health status.",
    },
    services: {
      eyebrow: "What we cover",
      title: "Services",
      items: [
        "Internal Medicine",
        "Preventative Care",
        "Chronic Disease Management",
        "Wellness Optimization",
        "Onsite Lab and Diagnostics",
        "Tests and Screening",
      ],
    },

    photos: {
      intro: {
        blackAndWhite: false,
        size: "full",
        alt: "Charleston Medicine practitioner examining a patient",
      },
      examRoom: {
        blackAndWhite: false,
        size: "full",
        alt: "Dr. W. Rodney Andrews in the exam room",
      },
      clinicalTeam: {
        blackAndWhite: false,
        size: "full",
        alt: "Charleston Medicine and Behavioral Health clinical team",
      },
      staff: {
        blackAndWhite: false,
        size: "full",
        alt: "Charleston Medicine and Behavioral Health staff",
      },
    },
  },

  behavioral: {
    intro: {
      eyebrow: "Behavioral Health",
      title: "Personalized Mental *Health Care*.",
      body: [
        "At Charleston Medicine and Behavioral Health, we offer comprehensive psychiatric evaluations designed to gain a thorough understanding of each patient's emotional, behavioral, and psychological health. Our screening process addresses a wide range of concerns including anxiety, depression, trauma, mood disorders, and other complex conditions.",
        "Working collaboratively with each individual, we establish personalized treatment goals and continuously monitor progress to ensure care remains effective, adaptive, and aligned with each patient's evolving needs.",
      ].join("\n\n"),
      callout:
        "At Charleston Medicine and Behavioral Health, we are committed to delivering integrated, evidence-based care that supports both mental and physical wellness. Our treatment approach may include behavioral therapy, lifestyle modifications, and expert medication management when clinically appropriate.",
    },
    conditions: {
      eyebrow: "Conditions we treat",
      title: "Care for the full spectrum of mental wellness.",
      items: [
        { name: "Anxiety", sub: "Management and coping skills" },
        { name: "Depression", sub: "Overcoming and managing" },
        { name: "ADHD", sub: "Diagnosis and management" },
        { name: "Low Motivation and Drive", sub: "How to get you living right again" },
        { name: "Grief", sub: "Addressing and moving forward" },
        { name: "Panic", sub: "Coping and management" },
        { name: "Trauma", sub: "Addressing and moving past" },
        { name: "Psychiatric Behavioral Health Services", sub: "As-needed talk therapy" },
        { name: "Medication Management", sub: "Prescribing and maintaining regimen" },
        { name: "Psychiatric Evaluation & Diagnostics", sub: "Identify and address what is going on" },
      ],
    },
    pmhnp: {
      eyebrow: "The PMHNP role",
      title: "Psychiatric Mental Health Nurse Practitioner, PMHNP",
      intro:
        "A Psychiatric Mental Health Nurse Practitioner is a caring and highly trained healthcare professional. These advanced practitioners specialize in understanding both mental health and physical health, working closely with individuals to provide support, guidance, and personalized care. They play a vital role in helping individuals achieve mental wellness and lead fulfilling lives.",
      stepLabel: "Step",
      steps: [
        { title: "Listen", body: "Listen and talk about their feelings and concerns." },
        { title: "Assess", body: "Conduct and understand mental health needs." },
        {
          title: "Plan",
          body: "Develop personalized treatment plans, which may include therapy and/or medication prescriptions and management.",
        },
        { title: "Collaborate", body: "Collaborate with other professionals to ensure comprehensive care." },
      ],
    },
    fees: {
      eyebrow: "Pricing",
      title: "Behavioral Health Services and Fees",
      categoryHeading: "Category",
      serviceHeading: "Service",
      priceHeading: "Price",
      items: [
        { category: "Psychotherapy", service: "30-Minute Consultation", price: "$0 ($100 No-Show Fee)" },
        { category: "Psychotherapy", service: "Psychotherapy with Plan Development, 45–60 minutes", price: "$500" },
        { category: "Psychotherapy", service: "Plan Management Session, 25–30 minutes", price: "$300" },
        { category: "Diagnostics", service: "Initial Psychiatric Evaluation, 45–60 minutes", price: "$500" },
        { category: "Diagnostics", service: "ADHD Testing - Two providers, 20–30 minutes with each", price: "$500" },
        {
          category: "Medication Management",
          service: "Patients on controlled substances seen once a month for refills, 15 minutes in person or by phone",
          price: "$150",
        },
      ],
      note: "We do not accept insurance for Behavioral Health services and do not offer a sliding scale. We do ask that you provide a credit or debit card to keep on file, as a no-show will result in a fee. In order to become a patient, you must complete an Initial Psychiatric Evaluation.",
    },

    photos: {
      intro: {
        blackAndWhite: false,
        size: "full",
        alt: "Dr. Andrews with a behavioral health provider",
      },
      boardroom: {
        blackAndWhite: false,
        size: "full",
        alt: "Charleston Medicine and Behavioral Health providers meeting around the boardroom table",
      },
      team: {
        blackAndWhite: false,
        size: "full",
        alt: "Behavioral health team members",
      },
    },
  },

  womens: {
    intro: {
      eyebrow: "Concierge Membership",
      title: "Women's Health",
      body: "We offer a specialized women's health concierge care membership at our practice for patients who would like to have gynecology concierge care without internal medicine services. Caroline Scruggs, our certified nurse midwife, provides personalized and convenient appointments along with access to reach her with any questions or concerns.",
      ctaPrimary: "Become a Patient",
      ctaSecondary: "Contact our team",
    },
    benefits: {
      eyebrow: "Benefits",
      title: "What concierge gynecology looks like.",
      items: [
        "Quick access to appointments in person or by video/phone",
        "Access to provider with questions by text",
        "More time with your provider versus non-concierge care",
      ],
    },
    preventative: {
      eyebrow: "Preventative care and other services",
      title: "We have you covered!",
      items: [
        { name: "Annual Exams", desc: "Preventive gynecological and breast exams" },
        {
          name: "Contraception",
          desc: "Pills, patch, ring, injection; IUD insertion and removal; implantable contraception",
        },
        { name: "Pre-Conception Counseling", desc: "Planning and preparing for a healthy pregnancy" },
      ],
    },
    screening: {
      eyebrow: "GYN screening and/or treatment offered",
      title: "Specialized care, when you need it.",
      items: [
        { name: "GYN Infections", desc: "Diagnosis and treatment" },
        { name: "STIs", desc: "Screening, treatment, and counseling" },
        { name: "Menopause", desc: "Symptom management and hormone guidance" },
        { name: "Abnormal Uterine Bleeding", desc: "Evaluation and management" },
        { name: "Irregular Menstrual Cycle", desc: "Workup and treatment" },
        { name: "Polycystic Ovarian Syndrome", desc: "Diagnosis and long-term care" },
      ],
    },
    elevated: {
      eyebrow: "A higher level of care",
      title: "Elevated Women's Healthcare, *Designed Around You*.",
      body: "Our Concierge Women's Health Program offers a higher level of personalized care, ensuring that your gynecological health is prioritized with thorough, comprehensive services. Unlike traditional healthcare models, this program provides unhurried appointments, extended time for discussions, and direct access to your provider for any concerns that arise.",
    },

    photos: {
      portrait: {
        blackAndWhite: false,
        size: "full",
        alt: "Women's health provider portrait",
      },
    },
  },

  iv: {
    hero: {
      eyebrow: "IV Drip Services",
      title: "Hydration. *Vitality.* Recovery.",
      body: "Medically-administered IV therapy designed around your goals.",
    },
    intro: {
      eyebrow: "A holistic approach",
      title: "IV Drip Therapy",
      body: "At Charleston Medicine and Behavioral Health, we understand the importance of holistic well-being. That is why we offer intravenous drip therapy - a medical treatment that delivers essential fluids, vitamins, minerals, and antioxidants directly into your bloodstream for fast and effective absorption.",
    },
    why: {
      eyebrow: "Why Charleston Medicine",
      title: "A drip program built on clinical rigor.",
      items: [
        { title: "Personalized Approach", body: "Every drip is matched to your goals, history, and current health." },
        { title: "Safety and Expertise", body: "Medically supervised by licensed providers in a clinical setting." },
        { title: "Range of Services", body: "Hydration, vitamin therapy, antioxidant blends, and NAD+ packages." },
      ],
    },
    menu: {
      eyebrow: "The menu",
      title: "IV Drip Menu",
      ingredientsLabel: "Featured ingredients",
      items: [
        {
          name: "ENERGIZE",
          price: "$249",
          body: "A springboard to optimize your best performance. Vitamin C helps support all your ligaments, tendons, and muscles.",
          ingredients: ["Vitamin C", "Magnesium", "Arginine", "B12", "Taurine", "B-Complex", "Glutathione"],
          photo: "static:ivMenu2",
          blackAndWhite: false,
          focus: "center",
        },
        {
          name: "PROTECT",
          price: "$229",
          body: "Prime your immune system with vitamins and antioxidants to keep it working properly and limit the risk of infection.",
          ingredients: ["Vitamin C", "Magnesium", "Zinc", "B12"],
          photo: "static:ivMenu1",
          blackAndWhite: false,
          focus: "center",
        },
        {
          name: "PRIMED",
          price: "$229",
          body: "A gentle infusion inspired by the classic Myers cocktail - a blend of vitamins and hydration intended to support immune function, energy, mental clarity, and general well-being.",
          ingredients: ["Vitamin C", "Magnesium", "B12", "B-Complex"],
          photo: "static:ivMenu3",
          blackAndWhite: false,
          focus: "center",
        },
        {
          name: "REPAIR",
          price: "$229",
          body: "Flush toxins out of your body and accelerate your rehydration and recovery with micronutrients, antioxidants, and fluids.",
          ingredients: ["Vitamin C", "Magnesium", "B12", "B-Complex", "Glutathione"],
          photo: "static:ivMenu4",
          blackAndWhite: false,
          focus: "center",
        },
        {
          name: "HYDRATE",
          price: "$99 / $149",
          body: "The 100% hydration drip provides fluids and electrolytes to give your body the power level of hydration needed to feel rejuvenated and refreshed. 500mL or 1 Liter.",
          ingredients: ["Lactated Ringers"],
          photo: "static:ivMenu6",
          blackAndWhite: false,
          focus: "center",
        },
        {
          name: "THE ANTIDOTE",
          price: "$219 / $249 / $299",
          body: "Beat dehydration and restore electrolyte balance with a balanced vitamin blend to flush out alcohol toxins - perfect for a post-party pick-me-up. Offered at three levels.",
          ingredients: [
            "Level 1 (500mL): Vitamin C, B-Complex, Magnesium",
            "Level 2 (1L): Vitamin C, B-Complex, Magnesium",
            "Level 3 (1L): Vitamin C, B-Complex, Magnesium, B12, oral anti-nausea medicine",
          ],
          photo: "static:ivMenu5",
          blackAndWhite: false,
          focus: "center",
        },
      ],
    },
    nad: {
      eyebrow: "NAD+ Packages",
      title: "Cellular vitality at the source.",
      intro:
        "NAD+ (nicotinamide adenine dinucleotide) is a critical coenzyme involved in cellular respiration, ATP synthesis, and metabolic regulation. As NAD+ levels naturally decline with age, mitochondrial efficiency and cellular repair mechanisms may become impaired. NAD+ IV therapy is designed to support intracellular NAD+ availability, promoting mitochondrial integrity, cellular resilience, and enzymatic processes involved in DNA repair and neuroprotection. NAD+ therapy may support healthy aging, cognitive performance, metabolic function, and overall cellular vitality.",
      featuredLabel: "Most Popular",
      packages: [
        { name: "One NAD+ IV", price: "$499", featured: false },
        { name: "Three NAD+ IV", price: "$749", featured: true },
        { name: "Four NAD+ IV", price: "$899", featured: false },
      ],
    },
    quotes: {
      eyebrow: "In the conversation",
      title: "Trusted by Those Who Demand the Best",
      items: [
        {
          quote: "There's a benefit for your immune system, there's a benefit cognitively. You feel much better.",
          who: "Joe Rogan",
        },
        { quote: "NAD+ is the future of health.", who: "Jennifer Aniston" },
        { quote: "I'm going to NAD for the rest of my life and I am never going to age.", who: "Hailey Bieber" },
        { quote: "I've been taking care of the vessel God has given me.", who: "Justin Bieber" },
      ],
    },

    photos: {
      nad: {
        blackAndWhite: false,
        focus: "center",
        alt: "NAD+ cellular biology",
      },
    },
  },

  access: {
    signUpUrl: "https://form.jotform.com/260496060194155",
    hero: {
      eyebrow: "Membership",
      title: "Charleston Medicine Access Plan *(CMAP)*",
      body: "A direct-pay, membership-based access plan offering improved access to primary care and women's health services for patients who are uninsured or whose insurance plans we don't currently accept. Transparent pricing and preferred self-pay rates make quality care more predictable and affordable.",
      noticeBold: "CMAP is a membership access plan - it is not insurance.",
      noticeText:
        "It does not replace health insurance and does not include hospital, ER, ambulance, or inpatient coverage.",
      signUpLabel: "Sign Up Today",
      textPrefix: "Text",
    },
    what: {
      eyebrow: "What is CMAP?",
      title: "Better access. Better care.",
      body: "Charleston Medicine and Behavioral Health, located on James Island, is proud to offer the Charleston Medicine Access Plan for individuals without insurance or with plans we do not currently accept. For a monthly membership fee, members receive access to comprehensive care - including in-office visits, telehealth appointments, and more - with a simple $25 fee per visit.",
    },
    included: {
      eyebrow: "What's offered",
      title: "Membership benefits.",
      items: [
        { title: "Annual Physical", body: "A yearly physical to keep your preventative care on track." },
        { title: "Women's Health Care", body: "Access to our women's health services and providers." },
        { title: "Medication Management", body: "Ongoing oversight of your prescriptions and treatment plan." },
        { title: "Lab Testing on Premise", body: "Bloodwork and basic labs drawn and run on location." },
        { title: "IV Therapies", body: "IV drip services available at preferred member rates." },
        { title: "In-House Medications", body: "Eligible medications dispensed right here on location." },
      ],
      preferredTitle: "Preferred pricing for",
      preferred: ["Lab testing", "IV therapies", "In-house medications", "Other eligible services offered"],
      preferredFootnote: "All done on location",
      notIncludedTitle: "Not included",
      notIncluded: [
        "Therapy session fees",
        "Psychiatric evaluations",
        "Psychological testing",
        "Hospital, ER, ambulance, or inpatient coverage",
        "Pharmacy medication discounts",
      ],
    },
    tiers: {
      eyebrow: "Membership",
      title: "Monthly Access Plan Options",
      intro:
        "Your monthly fee provides access benefits and preferred self-pay rates - it does not include free visits. Each visit is billed separately at $25, in-person or via telehealth.",
      perMonth: "/month",
      ctaLabel: "Get started",
      items: [
        {
          name: "Level One",
          tag: "Women's Health",
          price: "$99",
          perks: ["$25 per visit, in-person or telehealth", "Women's health visits"],
        },
        {
          name: "Level Two",
          tag: "Primary Care",
          price: "$149",
          perks: [
            "$25 per visit, in-person or telehealth",
            "Women's health visits",
            "Annual physicals",
            "Basic labs and testing",
            "Sick visits",
            "Medication management",
          ],
        },
        {
          name: "Level Three",
          tag: "Most Comprehensive",
          price: "$199",
          perks: [
            "$25 per visit, in-person or telehealth",
            "Everything included in Primary Care",
            "Controlled psychiatric medication management",
          ],
        },
      ],
    },
    faq: {
      eyebrow: "Questions",
      title: "Frequently asked questions.",
      items: [
        {
          q: "What does the monthly access fee include?",
          a: "The monthly access fee provides access benefits (including preferred scheduling) and Access Plan rates (preferred self-pay pricing). No services are included for free in the Charleston Medicine Access Plan - each visit is billed separately at $25.",
        },
        {
          q: "Is this health insurance?",
          a: "No. The Charleston Medicine Access Plan is not health insurance and is not intended to replace health insurance.",
        },
        {
          q: "Does the plan include hospital coverage or emergency services?",
          a: "No. This plan does not include hospital coverage, ambulance services, inpatient services, specialty care, or imaging services not covered by CMBH.",
        },
        {
          q: "Is there a cancellation fee?",
          a: "No, you may cancel with 30-day notice. Cancellation is effective at the end of the current paid month.",
        },
        {
          q: "How can I pay the monthly membership fee?",
          a: "We offer several convenient payment options for your monthly membership fee. You may keep a credit card on file for automatic monthly payments, pay by check, or, if the program is offered through your employer, have the fee conveniently deducted from your paycheck.",
        },
        {
          q: "How do I sign up?",
          a: "Reach out to our team - call, text, or send us a message - and we'll get your membership started.",
        },
        {
          q: "Can I enroll my family members if I am offered this plan through my employer?",
          a: "Yes. Employees who are eligible for the program may also enroll eligible family members, including a legal spouse, domestic partner, and dependent children. The primary membership holder is responsible for paying the membership fees and any applicable service charges for enrolled family members.",
        },
        {
          q: "What happens if I leave the employer through which this program was offered?",
          a: "If you leave the employer through which the program was offered, you can still continue your membership and enjoy all of its benefits. If your membership fees were being deducted through payroll, you can simply transition to direct payment to maintain uninterrupted coverage and services.",
        },
      ],
    },
    closing: {
      title: "Ready to sign up for the Charleston Medicine Access Plan?",
      signUpLabel: "Sign Up Today",
      textPrefix: "Text",
      textSuffix: "to schedule",
      disclaimer:
        "CMAP is a membership access plan for patients without insurance. It is not insurance, and it does not replace health insurance coverage.",
    },
  },

  team: {
    hero: {
      eyebrow: "The Team",
      title: "Care delivered by people you'll *know by name*.",
    },
    members: [
      {
        name: "Dr. W. Rodney Andrews",
        title: "Owner & Founder · DNP, AGNP-BC, PMHNP",
        photo: "static:rodney",
        blackAndWhite: false,
        focus: "center",
        ownerBackground: true,
        bio: "Dr. Rodney Andrews is an Internal Medicine and Behavioral Health provider dedicated to helping patients navigate anxiety, depression, performance psychology, and overall wellness with a thoughtful, compassionate, and results-driven approach. With advanced training from both Duke University and the Medical University of South Carolina (MUSC), Dr. Andrews combines academic excellence with an approachable bedside manner that allows patients to feel genuinely heard, understood, and supported. His practice emphasizes not only mental and physical health, but also longevity, resilience, and sustainable well-being. Outside of the office, Dr. Andrews enjoys quiet mornings with a strong cup of coffee overlooking the river, spending time on the porch with his wife Lea, their beloved dog Gus, and an ever-growing family of well-loved stray cats. Together, they are known among friends for their enthusiasm for trivia nights - and their tendency to leave as reigning champions. One of their greatest joys is visiting their son Rhett in Vermont, where he is thriving during his college years.",
      },
      {
        name: "Sarah Zourzoukis",
        title: "Advanced Practitioner · FNP-BC",
        photo: "static:sarah",
        blackAndWhite: false,
        focus: "center",
        ownerBackground: false,
        bio: "Sarah is a board-certified Family Nurse Practitioner known for her compassionate approach, attentive care, and genuine passion for helping others. Originally from Florence, South Carolina, she moved to Charleston in 2013 to pursue her nursing education at the Medical University of South Carolina (MUSC), where she also met her husband George. She later earned her Master of Science in Nursing from the University of South Carolina and has since dedicated her career to providing thoughtful, patient-centered care that is both approachable and highly individualized. Outside of her professional life, Sarah enjoys embracing all that the Lowcountry has to offer alongside her husband George, their energetic daughter Mary Mason, and their beloved chocolate lab Ellie. Whether spending time at the beach, exploring local parks, or gathering with friends over great food, Sarah values family, connection, and creating meaningful moments both inside and outside of the office.",
      },
      {
        name: "Caroline Scruggs",
        title: "Advanced Practitioner · MSN, CNM",
        photo: "static:caroline",
        blackAndWhite: false,
        focus: "center",
        ownerBackground: false,
        bio: "Caroline is a Certified Nurse Midwife with more than 25 years of experience in women's health and a longstanding commitment to providing compassionate, patient-centered care. At Charleston Medicine and Behavioral Health, she is known for creating an environment where patients feel informed, supported, and empowered to make confident decisions about their health and wellness. Her collaborative approach, paired with extensive clinical expertise, allows her to build meaningful relationships with patients throughout every stage of care. A proud graduate of Clemson University and former officer in the Army Nurse Corps, Caroline's career has been shaped by a wide range of experiences in nursing and women's health. She discovered her passion for midwifery while working as a travel nurse in labor and delivery, and later earned her Master's degree in Nurse Midwifery from the Medical University of South Carolina (MUSC). Since 2007, she has also served as a clinical instructor at MUSC, mentoring and educating future generations of nurses. Outside of work, Caroline enjoys swing dancing, yoga, running, and fostering dogs through local rescue organizations.",
      },
      {
        name: "Katie Hughes",
        title: "Business Manager",
        photo: "static:katie",
        blackAndWhite: false,
        focus: "center",
        ownerBackground: false,
        bio: "Since joining Charleston Medicine and Behavioral Health, Katie has become an integral part of the practice's growth and daily operations. She oversees business development, manages operational strategy, and cultivates lasting relationships with patients and community partners, all while helping ensure the practice runs seamlessly behind the scenes. Known for her loyalty, energy, and unwavering commitment to the team, Katie brings both professionalism and personality to everything she does. Katie grew up in Northern New Jersey, where her competitive spirit and strong work ethic were shaped through years as a varsity athlete. She earned her bachelor's degree from the University of Rhode Island. Outside of work, Katie fully embraces the Lowcountry lifestyle and can often be found enjoying beach days, spending time outdoors, and soaking up the Charleston sunshine. She has a deep love for animals, a passion for creativity and design, and enjoys expressing herself through fashion, jewelry, and thoughtfully curated spaces.",
      },
      {
        name: "Emma Londino",
        title: "Registered Nurse",
        photo: "static:emma",
        blackAndWhite: false,
        focus: "center",
        ownerBackground: false,
        bio: "Emma is a dedicated Registered Nurse with a strong passion for emergency medicine and a compassionate, patient-centered approach to care. Originally from New Jersey, she earned her Bachelor of Science in Nursing from Miami University and has since continued building her nursing career in Charleston. In addition to her work in the Emergency Department at the Medical University of South Carolina (MUSC), Emma also supports the team at Charleston Medicine and Behavioral Health, where her energy, professionalism, and warmth make a lasting impact on both patients and colleagues alike. Outside of the clinical setting, Emma embraces a balanced and active lifestyle centered around wellness, connection, and creativity. She enjoys spending time outdoors, practicing yoga, and making meaningful memories with friends and family. An avid home cook and talented baker, she loves creating thoughtful meals and desserts to share with those around her.",
      },
      {
        name: "Marion Jamrog",
        title: "Billing Specialist",
        photo: "static:marion",
        blackAndWhite: false,
        focus: "center",
        ownerBackground: false,
        bio: "Marion brings decades of professional experience in sales and healthcare administration, including more than twenty years managing a chiropractic practice. Alongside her late husband Mark, she raised their daughter Haley while building a life rooted in compassion, resilience, and family. In 2023, Marion made the move from Connecticut to Charleston, trading snowy New England winters for the warmth and beauty of the Lowcountry. At Charleston Medicine and Behavioral Health, Marion serves as a trusted resource for all things billing, coding, and insurance-related. Known for her reliability, attention to detail, and collaborative spirit, she is always eager to lend a helping hand. Outside of work, she enjoys relaxing by the pool, spending time with her kitten Louie, and supporting children with autism and their families through community involvement and advocacy.",
      },
      {
        name: "Emmie Gray",
        title: "Patient Services Coordinator",
        photo: "static:emmie",
        blackAndWhite: false,
        focus: "center",
        ownerBackground: false,
        bio: "Emmie grew up just outside of Boston, Massachusetts, where she developed a love for wellness, staying active, and connecting with others. She earned her Bachelor of Science in Exercise Science with a minor in Psychology from the College of Charleston, combining her passion for health, fitness, and mental well-being into a career focused on helping people feel their best. Since joining Charleston Medicine and Behavioral Health, Emmie has become a friendly face patients can count on from the moment they walk through the door. Whether she is helping coordinate care, supporting patients, or creating a welcoming environment, she is passionate about making healthcare feel more personal, comfortable, and compassionate. Outside of the office, Emmie loves beach days, wellness routines, trying new coffee spots, and spending time with family and friends.",
      },
    ],

    photos: {
      group: {
        blackAndWhite: false,
        size: "full",
        alt: "Charleston Medicine and Behavioral Health team",
      },
      ownerBg: {
        blackAndWhite: false,
      },
    },
  },

  newPatients: {
    hero: {
      eyebrow: "Welcome",
      title: "We Are Now Accepting *New Patients*",
      body: "Primary care, our extended access concierge program, and behavioral health services.",
      ctaPrimary: "Schedule Your Welcome Visit",
      callPrefix: "Call",
    },
    steps: {
      eyebrow: "Getting started",
      title: "What to expect, in three steps.",
      items: [
        {
          title: "Reach Out",
          body: "Give us a call, text, or email to let us know which services you are interested in, and our team will gladly work with your schedule to arrange a consultation. During your visit, you will have the opportunity to meet with our providers, discuss your goals and concerns, and determine the best personalized approach for your care.",
        },
        {
          title: "See the Difference",
          body: "At your consultation, you will immediately experience the CMBH difference, starting with a warm welcome and complimentary beverage. Our providers take the time to understand you, your health concerns, and your goals to ensure a thoughtful and personalized approach to your care.",
        },
        {
          title: "Decide Your Services",
          body: "Whether it is behavioral health, primary care, or our exclusive extended access program, each service is tailored to your individual needs. At CMBH, we aim to be your one-stop destination for whole-person wellness, supporting both mind and body.",
        },
      ],
    },
    welcome: {
      eyebrow: "On us",
      title: "Schedule Your Complimentary *Welcome Visit*.",
      body: "Tell us a little about what you're looking for and our team will reach out to arrange a time that works for you.",
      phonePrompt: "Prefer the phone? Call",
    },
  },

  contact: {
    hero: {
      eyebrow: "Contact",
      title: "We're here when you *need us*.",
    },
    labels: {
      visit: "Visit",
      call: "Call",
      text: "Text",
      email: "Email",
      hours: "Hours",
    },
    form: {
      title: "Send us a message",
      subtitle: "We typically respond within one business day.",
    },
  },
};

export type Content = typeof DEFAULTS;

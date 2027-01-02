// More industry pages (/industries/[slug]), added 7 Dec 2026 at the owner's request: SO Digital markets every kind of
// business and professional. Google India autocomplete confirms people search for each ("digital marketing agency for
// doctors in kolkata", "personal branding for teachers", "restaurant marketing agency in kolkata", "digital marketing for
// makeup artist in kolkata"...). Most of these sectors don't have a published SO Digital client yet, so the pages give
// useful advice and describe what we do; they never claim clients or results we don't have. `work` points to real case
// studies from other sectors that show the same skill. Merged into app/lib/industries.js.

export const moreIndustries = [
  // ───────────── Doctors ─────────────
  {
    slug: "doctors-clinics",
    updated: "2026-12-25",
    name: "Doctors, Dentists & Clinics",
    shortName: "doctors and clinics",
    metaTitle: "Digital Marketing for Doctors & Clinics, Kolkata",
    metaDescription:
      "Digital marketing for doctors, dentists, clinics and hospitals in Kolkata: healthcare SEO, Google Maps, websites from ₹4,999, medical content and videos.",
    h1: "Digital Marketing and Personal Branding for Doctors, Dentists, Clinics and Hospitals in Kolkata",
    intro:
      "Digital marketing for doctors means being easy to find and easy to trust before the first visit. Patients look up your name on Google, check the clinic on Maps, and watch how you explain things. SO Digital builds doctor websites, manages Google profiles, films short educational videos and runs SEO for doctors, dentists, clinics, hospitals and diagnostic centres in Kolkata.",
    challenges: [
      "Patients search your name, their symptom and “near me”, often on the day they need help, so you have to show up in all three.",
      "Directory sites such as Practo and Justdial can rank above a doctor's own name, next to other doctors' listings.",
      "A doctor who sits at several chambers has several addresses and timings, and one wrong one sends a patient to a locked door.",
      "You have very little time, so anything we do together has to fit into an hour or two a month.",
    ],
    plays: [
      { title: "Own your name on Google", text: "A simple website with your qualifications, specialities, chambers, timings and booking number, so the first result for your name is yours." },
      { title: "Get every chamber right on Google Maps", text: "We clean up duplicate listings and set the correct category, hours, photos and phone number for each place you sit." },
      { title: "One clear page per treatment", text: "A patient searching “root canal in Salt Lake” wants that page, not your homepage. Each treatment gets a page in plain language: what it is, how it's done, and how to prepare." },
      { title: "One hour of filming, a month of videos", text: "We collect the questions patients ask you every day, film your answers in one sitting at your clinic, and edit them into short captioned videos." },
      { title: "Make booking a single tap", text: "Call and WhatsApp buttons on every page and profile, with your receptionist's number and chamber timings." },
    ],
    sections: [
      {
        id: "personal-branding-for-doctors",
        h2: "Personal branding for doctors",
        paras: [
          "Patients choose a person, not a logo. Personal branding for doctors is making sure the person they see online is the one they'll meet: calm, qualified and good at explaining. You don't need to dance on Instagram. You need to answer real questions, clearly, again and again.",
        ],
        list: [
          "A professional portrait and clinic photographs you can use everywhere",
          "One consistent name, title and introduction on Google, your website, Instagram, YouTube and LinkedIn",
          "Short videos: one question, one clear answer, in Bengali, Hindi or English",
          "Simple posters for health days, camps and new timings",
          "Articles in your name that explain what you treat, which Google and AI assistants can quote",
        ],
        links: [{ href: "/services/personal-branding", label: "Personal branding service" }],
      },
      {
        id: "what-patients-search",
        h2: "What patients search, and what they should find",
        table: {
          columns: ["They type", "They should find", "What we do"],
          rows: [
            ["Your name", "Your own website and Google profile", "Doctor website and profile SEO"],
            ["“Skin doctor near me”", "You in the Google Maps results", "Google Business Profile and local SEO"],
            ["“Is root canal painful?”", "Your video or article answering it", "Educational video and content"],
            ["“Dentist in New Town fees”", "Your treatment page with how to book", "Treatment pages"],
          ],
        },
      },
      {
        id: "healthcare-marketing",
        h2: "Healthcare marketing for clinics, hospitals and diagnostic centres",
        paras: [
          "A clinic with several doctors needs structure: a page for each doctor and department, one Google profile for the facility, clear test and package information, and a website that loads quickly on a patient's phone. For dental clinics, before-you-visit information about pain, time and number of sittings does more than any discount poster. For diagnostic centres, home collection, report timings and the nearest branch should be answered in the first five seconds.",
        ],
      },
      // 25 Dec 2026: Search Console (3 months) showed this page at about position 84 for 725 impressions spread over
      // "digital marketing agency in kolkata for <speciality>" searches (surgeons, dermatologists, dental clinics,
      // diagnostic centres, gynaecologists, urologists, ENT, cardiologists…), plus "healthcare seo in kolkata" and
      // "medical content creation in kolkata". These sections answer them. Still no doctor client is claimed.
      {
        id: "by-speciality",
        h2: "Digital marketing for every speciality",
        paras: [
          "Patients search differently for a dentist than for a heart surgeon. A dentist is often chosen from the map on the same day; a surgeon is usually searched by name after a referral. So the work changes with the speciality.",
        ],
        table: {
          columns: ["Speciality", "What patients search", "What we focus on"],
          rows: [
            ["Dentists and dental clinics", "“Dentist near me”, “root canal cost”, “braces in Salt Lake”", "Treatment pages, Google Maps for each clinic, clear answers about pain and sittings"],
            ["Dermatologists, skin, hair and cosmetic clinics", "“Skin doctor near me”, “hair fall treatment in Kolkata”", "Treatment pages, short explainer videos, Instagram"],
            ["Gynaecologists and obstetricians", "The doctor's name, “gynaecologist near me”, pregnancy questions", "Name search, chamber timings on Maps, question-and-answer videos"],
            ["Paediatricians and paediatric surgeons", "“Child specialist near me”, “child doctor in Salt Lake”", "Every chamber on Maps, clear timings, answers written for parents"],
            ["General, laparoscopic and GI surgeons", "The surgeon's name with the hospital, “hernia surgery in Kolkata”", "Procedure pages that explain recovery, hospital and chamber details"],
            ["Orthopaedic and spine surgeons", "“Knee replacement in Kolkata”, “back pain doctor near me”", "Procedure pages, recovery videos, Google Maps"],
            ["ENT, eye and urology surgeons", "“ENT doctor near me”, “cataract surgery in Kolkata”, “kidney stone treatment”", "One page for each common procedure, name search"],
            ["Cardiologists, neurologists and neurosurgeons", "The doctor's name and hospital, “heart specialist in Kolkata”", "Doctor profiles that match everywhere, articles patients can read"],
            ["Oncologists and surgical oncologists", "The doctor's name and hospital, second-opinion searches", "A calm, clear website and consistent profiles"],
            ["Diagnostic centres and pathology labs", "“Blood test home collection near me”, “MRI near me”, test names", "Test and branch pages, home collection details, Maps for each branch"],
            ["Physiotherapy and hearing aid clinics", "“Physiotherapist near me”, “hearing test near me”", "Google Maps, short how-it-works videos, booking buttons"],
            ["Multispecialty and superspecialty hospitals", "A department with the area, doctors' names", "A page for each department and doctor, one Google profile, a fast mobile site"],
          ],
        },
      },
      {
        id: "healthcare-seo",
        h2: "Healthcare SEO in Kolkata",
        paras: [
          "Healthcare SEO is getting a doctor, clinic or hospital found for three kinds of search: the doctor's name, the speciality with the area, and the health question itself. Patients search on the day they need help, mostly on their phones, so a fast page with clear timings matters as much as the ranking.",
        ],
        list: [
          "Your own website first when patients search your name",
          "Pages for the speciality with the area, such as a child specialist in Salt Lake or a dentist in New Town",
          "A Google Business Profile for each chamber or branch, with duplicates removed",
          "Structured data for doctors, clinics and departments, so Google and AI assistants read your details correctly",
          "The same name, qualifications and timings on every directory patients use",
          "A monthly report that counts calls, WhatsApp messages and direction requests",
        ],
        links: [
          { href: "/services/seo-geo-aeo", label: "SEO in Kolkata" },
          { href: "/seo-charges-per-month", label: "SEO charges per month" },
        ],
      },
      {
        id: "medical-content",
        h2: "Medical content creation in Kolkata",
        paras: [
          "Patients trust the doctor who explains things clearly. We turn the questions your patients ask every day into articles, short videos and posters, in Bengali, Hindi or English. You check every piece before it goes out, so nothing is published in your name without your approval.",
        ],
        list: [
          "Articles on the conditions and treatments you see most",
          "Short question-and-answer videos filmed at your clinic in one sitting",
          "Health-day and awareness posters, from ₹199 a design",
          "Reel edits with captions, from ₹299 a video",
          "Doctor portraits and clinic photos you can use everywhere",
        ],
        links: [
          { href: "/poster-banner-design-price", label: "Poster design price" },
          { href: "/reel-editing-price", label: "Reel editing price" },
        ],
      },
      {
        id: "dental-clinics",
        h2: "Digital marketing for dental clinics",
        list: [
          "A page for each treatment: root canal, implants, braces and aligners, cleaning, children's dentistry",
          "Clear answers about pain, the number of sittings and time, which patients want before they ask the price",
          "A Google Maps listing with real photos of the chair, the waiting area and the team",
          "Asking for a review at the right moment, after a good visit",
          "Reels that show the clinic is clean and calm",
        ],
      },
      {
        id: "diagnostic-centres",
        h2: "Digital marketing for diagnostic centres and pathology labs",
        list: [
          "A page for common tests and health packages, with how to prepare",
          "Each branch on Google Maps with its own hours and phone number",
          "Home collection areas and timings stated clearly",
          "Report timings and how reports are delivered, answered upfront",
          "WhatsApp booking from every page",
        ],
      },
    ],
    essentials: {
      title: "What a doctor's website needs",
      items: [
        "Full name, degrees, registration details and specialities, exactly as patients know them",
        "Every chamber with its address, map, days and timings",
        "A call and WhatsApp button that stays on screen",
        "One page for each main treatment or condition",
        "Real photos of you, the clinic and the waiting area",
        "Answers to the questions patients ask most, in Bengali and English",
      ],
    },
    serviceAngles: [
      { service: "personal-branding", heading: "Personal branding for doctors", text: "Portraits, videos, profiles and articles that show patients who you are before they meet you." },
      { service: "seo-geo-aeo", heading: "SEO for doctors in Kolkata", text: "Rank for your name, your speciality and your area, and be quoted when patients ask Google or ChatGPT." },
      { service: "google-business-profile", heading: "Google Maps for doctors and clinics", text: "Correct listings for every chamber, with duplicates cleaned up and photos, hours and posts kept current." },
      { service: "web-development", heading: "Website design for doctors", text: "A fast, simple website with your chambers, timings and treatments. Starter websites begin at ₹4,999." },
      { service: "videography-reels-shoots", heading: "Doctor videos and clinic shoots", text: "We come to your clinic, film several short answers in one sitting and edit them with captions." },
      { service: "social-media-marketing", heading: "Social media for doctors", text: "Health-day posts, patient education and reels, planned and published for you." },
    ],
    faqs: [
      { q: "How much does digital marketing for doctors cost in Kolkata?", a: "It depends what you need. SO Digital's starter websites are ₹4,999, SEO starts at ₹1,999 a month, reel editing at ₹299 a video and poster designs at ₹199. Clinic shoots, Google profile work and ads are quoted within 24 hours." },
      { q: "How can I increase patients in my clinic?", a: "Start with what patients already look for: a correct Google Maps listing with photos and genuine reviews, a website that answers timings and treatments, and quick replies on the phone and WhatsApp. Then add short educational videos, which help people feel they already know you." },
      { q: "Do you do SEO for doctors in Kolkata?", a: "Yes. We work on three things: your name, your speciality with your area (such as “child specialist in Salt Lake”), and the health questions your patients ask. A local SEO plan starts at ₹1,999 a month." },
      { q: "I have no time to make videos. Can it still work?", a: "Yes. We plan the questions, come to your clinic, and film several answers in one sitting. You don't need to write or memorise a script." },
      { q: "Do you work with dentists, physiotherapists and diagnostic centres too?", a: "Yes, and with clinics, nursing homes, eye hospitals, skin and hair clinics, homeopathy and Ayurveda practices." },
      { q: "Which is the best digital marketing agency for doctors in Kolkata?", a: "Choose one that understands how patients search, keeps your website and Google profiles in your name, and tells you what it will do each month. SO Digital publishes its prices and its client reviews, so you can check both before you call." },
      { q: "Do you do healthcare SEO for hospitals and diagnostic centres?", a: "Yes. We build pages for each department, doctor, test or branch, set up a Google profile for each location, and track calls, messages and direction requests every month." },
      { q: "Can you create medical content for my clinic?", a: "Yes. We write articles, film short videos and design posters from the questions your patients ask, in Bengali, Hindi or English. You approve every piece before it's published." },
    ],
    services: ["personal-branding", "seo-geo-aeo", "google-business-profile", "web-development", "videography-reels-shoots", "social-media-marketing"],
  },

  // ───────────── Gyms ─────────────
  {
    slug: "gyms-fitness",
    name: "Gyms & Fitness Trainers",
    shortName: "gyms",
    metaTitle: "Digital Marketing for Gyms in Kolkata",
    metaDescription:
      "Digital marketing for gyms and personal trainers in Kolkata: trial-offer ads near your gym, Google Maps, gym videos, posters from ₹199 and websites.",
    h1: "Digital Marketing for Gyms, Fitness Centres and Personal Trainers in Kolkata",
    intro:
      "Most people join the gym they pass every day or the first good one they find on Google Maps. Digital marketing for gyms is about being that one, and turning a casual enquiry into a trial visit the same day. SO Digital runs local ads, Google Maps, reels, posters and websites for gyms, fitness centres and personal trainers in Kolkata.",
    challenges: [
      "People rarely travel far to exercise, so an ad shown across the whole city wastes most of its money.",
      "Every gym posts the same photos of machines, so nothing tells yours apart.",
      "Enquiries go cold within hours: someone who asked three gyms joins the one that replied first.",
      "Sign-ups rush in before Puja, weddings and the New Year, then dry up.",
    ],
    plays: [
      { title: "Ads in a tight circle around your gym", text: "Facebook and Instagram ads shown only to people who live or work within a few kilometres, with one simple offer: a free trial or assessment." },
      { title: "Win “gym near me”", text: "Complete your Google profile with hours, fees or how to ask, women's timings, parking, trainers and real photos, then ask every happy member for a review." },
      { title: "Put people on camera, not machines", text: "Trainers fixing one mistake, members sharing their progress with their permission, the 6 a.m. batch. People join people." },
      { title: "Reply in minutes", text: "Every enquiry goes to WhatsApp with a ready reply, a location pin and two trial slots to choose from." },
    ],
    sections: [
      {
        id: "gym-calendar",
        h2: "A gym marketing calendar for Kolkata",
        table: {
          columns: ["When", "What people want", "What to run"],
          rows: [
            ["December to January", "New Year resolutions, wedding season", "Trial offer and couple plans"],
            ["March to April", "A summer shape-up", "Short challenges, with members' own stories"],
            ["June to August", "Somewhere dry: no walks in the rain", "“Don't let the monsoon stop you” reels"],
            ["August to September", "To look good by Puja", "Pre-Puja challenge: your biggest push of the year"],
            ["October to November", "A restart after the festive food", "Comeback offer for old members"],
          ],
        },
      },
      {
        id: "personal-branding-for-trainers",
        h2: "Personal branding for fitness trainers",
        paras: [
          "A trainer with a name earns more than a trainer with a certificate. Pick one thing to be known for, such as fat loss for busy parents, strength for women or safe training after 50, and post one useful tip at a time about it. We help you choose that focus, film a batch of reels in one session, and set up a page where people can book you.",
        ],
        links: [{ href: "/services/personal-branding", label: "Personal branding service" }],
      },
    ],
    essentials: {
      title: "What to have ready before you advertise a gym",
      items: [
        "One offer anyone can understand in three seconds",
        "A phone or WhatsApp number that's answered from opening to closing",
        "20 good photos: entrance, floor, changing room, trainers, a class in progress",
        "At least a handful of genuine Google reviews",
        "A short walkthrough video from the road to the workout floor",
        "A simple sheet to track enquiry, trial and joined",
      ],
    },
    serviceAngles: [
      { service: "meta-ads", heading: "Facebook and Instagram ads for gyms", text: "Trial offers shown only near your gym, tracked to the number of visits, not just clicks." },
      { service: "google-business-profile", heading: "Google Maps for gyms", text: "Show up for “gym near me” and “ladies gym near me” with photos, hours and reviews that make people walk in." },
      { service: "videography-reels-shoots", heading: "Gym promotion video and reel shoots", text: "A gym promo video and a batch of trainer reels from one shoot at your place." },
      { service: "graphic-design", heading: "Gym poster and banner design", text: "Offer posters, timetables, flex banners and wall graphics, from ₹199 a design." },
      { service: "web-development", heading: "Website design for gyms", text: "Plans, timings, trainers and a trial booking button. From ₹4,999." },
      { service: "personal-branding", heading: "Personal branding for fitness trainers", text: "Reels, a booking page and a clear focus, so clients come to you by name." },
    ],
    faqs: [
      { q: "How can I increase gym members?", a: "Three things bring the fastest change: a free trial offer advertised only near your gym, a complete Google profile with fresh reviews, and replying to enquiries within minutes. Then keep members by noticing who hasn't come for a week and messaging them." },
      { q: "Can you make a gym promotion video?", a: "Yes. We shoot at your gym and edit a promo video plus short reels from the same visit. Send us the location and we'll quote within 24 hours." },
      { q: "How much should a gym spend on ads?", a: "Start small, in a small area, and raise it only when trials turn into members. We look at your monthly fee and how long members stay, then suggest a budget that makes sense." },
      { q: "Do you work with personal trainers and zumba or CrossFit studios?", a: "Yes, with any fitness business, including home trainers and online coaches." },
    ],
    services: ["meta-ads", "google-business-profile", "videography-reels-shoots", "graphic-design", "social-media-marketing", "personal-branding"],
  },

  // ───────────── Yoga, dance, music ─────────────
  {
    slug: "yoga-dance-music-classes",
    name: "Yoga, Dance & Music Classes",
    shortName: "yoga, dance and music classes",
    metaTitle: "Marketing for Yoga, Dance & Music Classes",
    metaDescription:
      "Digital marketing for yoga institutes, dance schools and music classes in Kolkata: Google Maps, reels, class posters from ₹199, websites and local ads.",
    h1: "Digital Marketing for Yoga Institutes, Dance Schools and Music Classes in Kolkata",
    intro:
      "Yoga, dance, music, drawing and karate classes grow by word of mouth, until they stop growing. Digital marketing adds a second source of students: people nearby who are searching for a class today. SO Digital helps yoga institutes and teachers of every art in Kolkata fill their batches with Google Maps, reels, posters, websites and small local ads.",
    challenges: [
      "Many classes run from a home or a rented hall, so there's no shop front for people to notice.",
      "Beginners are nervous: they want to know if they're too old, too stiff or too late to start.",
      "For children's classes the parent decides, and the parent asks about safety, timing and progress.",
      "Online classes compete with free YouTube videos, so you have to show what a teacher adds.",
    ],
    plays: [
      { title: "Be on the map, even from home", text: "A Google profile can show the areas you serve without showing your home address. Parents searching “dance class near me” can then find you." },
      { title: "Show a beginner's first day", text: "Film what really happens in a first class. It answers the fears people won't ask about." },
      { title: "Turn the annual programme into a year of content", text: "One evening of recitals, with permission from families, gives you reels, photos and proof for months." },
      { title: "Invite people to one free class", text: "A trial class is the easiest yes. We advertise it within a few kilometres, just before each new batch." },
    ],
    sections: [
      {
        id: "yoga",
        h2: "Marketing for yoga studios and yoga teachers",
        paras: [
          "“Yoga” is too wide to advertise. People come with a problem: back pain, stress, pregnancy, weight, sleep, or a parent who needs gentle movement. Give each one its own batch name, its own short video and its own line on your website, and your message stops sounding like everyone else's.",
          "The calendar helps too. The weeks before International Day of Yoga (21 June), the New Year and the end of Puja are when people look for a class, so start posting two to three weeks earlier.",
        ],
        list: [
          "Morning, evening and ladies-only batches listed clearly with timings",
          "Corporate and housing-complex sessions on a page of their own",
          "Online class details for students outside Kolkata",
          "A 30-second video of the teacher correcting one pose, gently",
        ],
      },
      {
        id: "dance-music-art",
        h2: "Marketing for dance, music, drawing and karate schools",
        paras: [
          "Parents enrol a child after seeing other children enjoy it. Short clips of a class laughing, a student's first full song, a drawing from January beside one from December: these sell better than any list of certificates. Always ask parents before posting a child's face; many will be proud to say yes, and the rest will trust you more for asking.",
        ],
      },
      {
        id: "personal-branding-for-teachers-of-arts",
        h2: "Personal branding for yoga, dance and music teachers",
        paras: [
          "Students follow a teacher, not a room. If you move, teach online or start a second branch, your name is what comes with you. We set up your profiles, film you teaching and give your name a page of its own on Google.",
        ],
        links: [{ href: "/services/personal-branding", label: "Personal branding service" }],
      },
    ],
    essentials: {
      title: "What every class should put online",
      items: [
        "Who it's for: age, level and what to wear or bring",
        "Days, timings and the next batch's start date",
        "Fees, or a WhatsApp button to ask",
        "Photos of the real room, real class and real teacher",
        "The teacher's training, in one or two lines",
        "How to book a trial class",
      ],
    },
    serviceAngles: [
      { service: "google-business-profile", heading: "Google Maps for yoga and dance classes", text: "Be found for “yoga classes near me”, even if you teach from home." },
      { service: "graphic-design", heading: "Yoga class posters and admission banners", text: "Batch posters, timetables, certificates and flex banners in Bengali, Hindi or English, from ₹199." },
      { service: "video-editing", heading: "Reels for yoga, dance and music teachers", text: "Send us clips from your phone; we add captions, music and a hook. From ₹299 a reel." },
      { service: "videography-reels-shoots", heading: "Annual programme and class shoots", text: "We film your annual function or a regular class and cut it into a film and reels." },
      { service: "web-development", heading: "Websites for yoga institutes and art schools", text: "Batches, fees, gallery and trial booking, from ₹4,999." },
      { service: "meta-ads", heading: "Local ads for new batches", text: "Small ads to parents and residents near you, before each batch begins." },
    ],
    faqs: [
      { q: "How do I get more students for my yoga classes?", a: "Name the problem you help with, get on Google Maps, and offer one free class before every new batch. Post a short, useful clip each week and ask regular students for a Google review." },
      { q: "I teach from home. Can I still be on Google?", a: "Yes. A Google Business Profile can hide your address and show only the areas you serve, so nearby students can find and call you." },
      { q: "How much does a yoga class poster cost?", a: "Our poster and banner designs start at ₹199 each, ready for WhatsApp, Instagram or printing." },
      { q: "Can you film our annual programme?", a: "Yes. We film it and deliver a full video, a highlights film and short reels, as you need. Tell us the date, hall and duration for a quote." },
    ],
    services: ["google-business-profile", "graphic-design", "video-editing", "videography-reels-shoots", "web-development", "personal-branding"],
  },

  // ───────────── Teachers ─────────────
  {
    slug: "teachers-tutors",
    name: "Teachers & Private Tutors",
    shortName: "teachers and tutors",
    metaTitle: "Marketing & Personal Branding for Teachers",
    metaDescription:
      "Personal branding and marketing for teachers and private tutors in Kolkata: teaching reels from ₹299, tuition posters from ₹199, websites and admission ads.",
    h1: "Personal Branding and Marketing for Teachers and Private Tutors in Kolkata",
    intro:
      "In tuition, the teacher is the brand. Parents ask each other “Who does your child go to?” and then search that name. SO Digital helps teachers and tutors in Kolkata become the name that comes up: teaching reels, posters in Bengali and English, a page on Google, and ads in the weeks when parents decide.",
    caseStudy: "sougato-edutorial",
    proof: [
      "We edit teaching, exam-tip and parent reels for Sougata Sir's Edutorial with Bengali captions",
      "Student enquiries have tripled",
      "Meta Ads have returned a consistent 4.8x on spend",
    ],
    challenges: [
      "You're known in your own neighbourhood and invisible two streets away.",
      "Parents decide in a few weeks a year, around results and the new session, and posters go up too late.",
      "Your teaching is your best advertisement, but only your current students ever see it.",
      "Big online coaching brands advertise all year, so you have to win on being local and personal.",
    ],
    plays: [
      { title: "Choose what you're known for", text: "“English for Madhyamik”, “Class 11 physics, from zero”, “Maths for children who hate maths”. One clear line beats a list of ten subjects." },
      { title: "Teach one small thing a week on camera", text: "A trick, a common mistake, a ten-mark answer in a minute. We edit your phone video into a reel with captions." },
      { title: "Be found by name and by subject", text: "A Google profile and a one-page website, so “your name + sir” and “English tuition near me” both lead to you." },
      { title: "Advertise in the deciding weeks", text: "Small Facebook and Instagram ads to parents nearby, with a free demo class, around results and the new session." },
      { title: "Let parents speak", text: "One honest sentence from a parent, on video or as a Google review, is worth more than any slogan." },
    ],
    sections: [
      {
        id: "get-students",
        h2: "How to get students for tuition in Kolkata: a 30-day plan",
        table: {
          columns: ["Week", "Do this", "We can help with"],
          rows: [
            ["1", "Set up your Google profile and ask five parents for a review", "Profile setup"],
            ["2", "Record four short lessons on your phone", "Editing, from ₹299 each"],
            ["3", "Share a clear poster in local WhatsApp and Facebook groups", "Poster design, from ₹199"],
            ["4", "Run a small local ad for a free demo class", "Ad setup and targeting"],
          ],
        },
      },
      {
        id: "tuition-poster",
        h2: "Tuition poster and pamphlet design in Bengali and English",
        paras: [
          "A tuition poster is read from a moving bicycle. It needs five things: subject, class, your name, the area and a phone number, with your photo if you're comfortable. Everything else can go on WhatsApp. We design it in Bengali, English or both, in sizes for printing, WhatsApp status and Instagram, from ₹199.",
        ],
        links: [{ href: "/services/graphic-design", label: "Poster and banner design" }, { href: "/coaching-admission-banner-design", label: "Coaching admission banner design" }],
      },
      {
        id: "personal-branding-for-teachers",
        h2: "Personal branding for teachers, step by step",
        list: [
          "A good photo of you teaching, not a passport photo",
          "The same name everywhere: the one students actually call you",
          "One subject and one kind of student to start with",
          "A free YouTube or Instagram series that solves one exam problem at a time",
          "A website page with results, timings and a WhatsApp button",
        ],
        links: [{ href: "/services/personal-branding", label: "Personal branding service" }],
      },
    ],
    essentials: {
      title: "What parents want to know before they call a tutor",
      items: [
        "Which class, board and subject you teach",
        "Batch size, days and timings",
        "Your experience, in one line",
        "How past students did, with permission",
        "Where you teach, and if online classes are possible",
        "Fees, or at least how to ask",
      ],
    },
    serviceAngles: [
      { service: "personal-branding", heading: "Personal branding for teachers", text: "Become the name parents recommend and search for." },
      { service: "video-editing", heading: "Teaching reels and YouTube editing for tutors", text: "Phone recordings turned into clear, captioned lessons. From ₹299 a reel." },
      { service: "graphic-design", heading: "Tuition posters and pamphlets", text: "Bengali and English designs for print and WhatsApp, from ₹199." },
      { service: "web-development", heading: "Websites for tuition classes", text: "Subjects, batches, results and WhatsApp, from ₹4,999." },
      { service: "meta-ads", heading: "Admission ads for private tutors", text: "Local ads to parents when they're choosing." },
    ],
    faqs: [
      { q: "How do I get students for tuition in Kolkata?", a: "Get a Google profile and a few parent reviews, post one short lesson a week, share a clear poster in local groups, and run a small ad for a free demo class when results come out or the session starts." },
      { q: "How can I promote tuition classes on Instagram?", a: "Teach. One reel, one problem, one answer, in the language your students think in. Put your subject, class and area in your bio with a WhatsApp link, and boost only the reels that parents or students save and share." },
      { q: "What is personal branding for teachers?", a: "It's making your name mean something specific to parents before they meet you, such as the sir who makes grammar easy. It comes from a clear focus, useful videos, a consistent look and proof from parents." },
      { q: "How much does it cost?", a: "You can start with one ₹199 poster or one ₹299 reel. A starter website is ₹4,999. Ads and monthly management are quoted within 24 hours." },
    ],
    services: ["personal-branding", "video-editing", "graphic-design", "web-development", "meta-ads", "google-business-profile"],
  },

  // ───────────── Interior designers ─────────────
  {
    slug: "interior-designers-architects",
    name: "Interior Designers & Architects",
    shortName: "interior designers",
    metaTitle: "Digital Marketing for Interior Designers",
    metaDescription:
      "Digital marketing for interior designers and architects in Kolkata: project videos and photos, portfolio websites, Instagram, SEO and lead-generation ads.",
    h1: "Digital Marketing for Interior Designers and Architects in Kolkata",
    intro:
      "People hire an interior designer with their eyes first and their fears second: they fall for a photo, then worry about budget, delay and trust. Good marketing handles both. SO Digital films and photographs finished projects, builds portfolio websites, and runs Instagram, SEO and lead ads for interior designers, architects and modular kitchen studios in Kolkata.",
    challenges: [
      "Your best work is locked inside clients' homes, and nobody filmed it before they moved in.",
      "Enquiries are many and serious ones are few: most people haven't set a budget.",
      "A homeowner decides over weeks, comparing you with national brands that advertise every day.",
      "Pinterest pictures and 3D renders look like everyone's, so people doubt what's real.",
    ],
    plays: [
      { title: "Film every handover", text: "Photos, a walkthrough and a before-and-after reel on the day a project finishes. One good home can feed months of posts." },
      { title: "Build a portfolio people can shop", text: "Sort projects by size, area and style, such as “2BHK in New Town” or “small kitchen”, so visitors find a home like theirs." },
      { title: "Say the budget out loud", text: "You don't need a price list. A guide to what makes a home cost more or less filters out time-wasters and earns trust." },
      { title: "Ads to people who just got keys", text: "Campaigns around new housing projects, with a short form that asks for area, flat size and possession date." },
    ],
    sections: [
      {
        id: "video-shoot",
        h2: "Interior video shoot and interior photography in Kolkata",
        paras: [
          "We shoot finished homes, offices, showrooms and restaurants: wide photographs, detail shots and a walkthrough video, then vertical reels for Instagram. Three things make an interior look as good on screen as in life:",
        ],
        list: [
          "Book the shoot between handover and moving in, or ask the client for two quiet hours",
          "Daylight first, then one set with all the lights on in the evening",
          "Straighten, steam and empty: one fruit bowl is styling, five chargers are clutter",
        ],
        links: [{ href: "/services/videography-reels-shoots", label: "Video and reels shoots" }],
      },
      {
        id: "personal-branding-for-interior-designers",
        h2: "Personal branding for interior designers and architects",
        paras: [
          "A homeowner is going to let you into their bedroom and their savings. They want to know you. Designers who speak on camera, showing a site, explaining a choice or admitting what they'd do differently, are trusted before the first meeting. We plan the topics, film you on site, and set up your profiles so the person and the portfolio sit together.",
        ],
        links: [{ href: "/services/personal-branding", label: "Personal branding service" }],
      },
      {
        id: "get-clients",
        h2: "How to get clients for an interior design business",
        table: {
          columns: ["Source", "Best for", "How long it takes"],
          rows: [
            ["Past clients and housing groups", "Your first projects", "Days, once you ask"],
            ["Google Maps and reviews", "Nearby homes and shops", "Weeks"],
            ["Instagram and reels", "Style-led clients", "Months of steady posting"],
            ["Meta lead ads", "Filling a slow month", "Days, as long as you pay"],
            ["SEO and a portfolio website", "Serious, searching clients", "Months, then it keeps working"],
          ],
        },
      },
    ],
    essentials: {
      title: "What an interior designer's website needs",
      items: [
        "8 to 12 real projects, each with the area, size and style",
        "Before-and-after pairs",
        "Your process and timeline, from first call to handover",
        "What affects the budget, in plain words",
        "Your face, your team and your site photos",
        "An enquiry form that asks flat size, area and possession date",
      ],
    },
    serviceAngles: [
      { service: "videography-reels-shoots", heading: "Interior walkthrough videos and reels", text: "Finished projects filmed as walkthroughs, before-and-afters and reels." },
      { service: "product-photography", heading: "Interior photography for designers", text: "Wide and detail photographs of homes, offices, kitchens and furniture." },
      { service: "web-development", heading: "Portfolio websites for interior designers", text: "Fast, visual portfolios that filter by room, style and area." },
      { service: "personal-branding", heading: "Personal branding for interior designers", text: "On-site videos and profiles that help clients trust you before they meet." },
      { service: "lead-generation", heading: "Lead generation for interior designers", text: "Ads with short forms that sort serious enquiries from the curious." },
      { service: "seo-geo-aeo", heading: "SEO for interior designers", text: "Pages for the areas and projects people search: 2BHK, kitchen, office, salon." },
    ],
    faqs: [
      { q: "How do interior designers get clients in Kolkata?", a: "Mostly through past clients, housing groups, Instagram and Google. The quickest gains come from photographing every finished project, asking for Google reviews at handover, and advertising around new housing projects." },
      { q: "Do you shoot interior videos in Kolkata?", a: "Yes. We shoot homes, offices, shops and restaurants across Kolkata and Howrah, and deliver photos, a walkthrough and reels. Send us the area and size for a quote within 24 hours." },
      { q: "Which is better for interior designers, Instagram or Google?", a: "Both, for different people. Instagram makes someone want a home like yours. Google catches them when they're ready to hire. If you can only do one first, complete your Google profile." },
      { q: "How much does marketing for an interior designer cost?", a: "Websites start at ₹4,999, SEO at ₹1,999 a month and reel editing at ₹299. Shoots and ad campaigns are quoted on the work." },
    ],
    services: ["videography-reels-shoots", "product-photography", "web-development", "personal-branding", "lead-generation", "seo-geo-aeo"],
  },

  // ───────────── Real estate ─────────────
  {
    slug: "real-estate",
    name: "Real Estate, Builders & Brokers",
    shortName: "real estate businesses",
    metaTitle: "Real Estate Digital Marketing Agency, Kolkata",
    metaDescription:
      "Real estate digital marketing in Kolkata for builders, brokers and agents: property videos, drone shoots, project websites, brochures and lead-generation ads.",
    h1: "Real Estate Digital Marketing Agency in Kolkata for Builders, Brokers and Agents",
    intro:
      "Real estate marketing isn't short of leads. It's short of leads who pick up the phone. SO Digital helps builders, developers, brokers and property agents in Kolkata get better ones, with property videos, drone shoots, project websites, brochures, and Meta and Google ads that ask the right questions first.",
    challenges: [
      "Cheap lead forms bring hundreds of names who don't remember filling them in.",
      "Portals show your project beside twenty others, with the price as the only difference.",
      "Families decide over months and several visits, and most follow-up stops after two calls.",
      "Buyers outside Kolkata want to see the place properly before they travel.",
    ],
    plays: [
      { title: "Ask two extra questions", text: "Budget and how soon. A slightly longer form brings fewer leads and more site visits." },
      { title: "Show the truth on video", text: "The road in, the flat as it is today, the view from the balcony and the nearest market. Honest videos save wasted visits." },
      { title: "Give each project its own page", text: "Location, plans, progress photos and a WhatsApp button on one fast page, instead of a PDF nobody can open." },
      { title: "Follow up like a person", text: "Construction updates and answers on WhatsApp keep a family warm for the months they need." },
    ],
    sections: [
      {
        id: "property-video",
        h2: "Property video shoot and drone shoot in Kolkata",
        paras: [
          "For a flat, we film a steady walkthrough, a 30-second reel and clear photos of each room. For a project, we add the approach road, amenities and, where flying is permitted, aerial shots that show what's around it. Brokers can book one day and cover several properties.",
        ],
        links: [
          { href: "/services/drone-shoots", label: "Drone shoots" },
          { href: "/services/videography-reels-shoots", label: "Property videos and reels" },
        ],
      },
      {
        id: "better-leads",
        h2: "Why your real estate leads don't answer, and what to change",
        table: {
          columns: ["If this happens", "The cause is often", "Try"],
          rows: [
            ["“I never filled any form”", "Auto-filled lead forms", "Add one question they must type themselves"],
            ["“Budget is too high”", "The ad hid the price", "Put a “from” price and the area in the ad"],
            ["They stop replying", "The first call came a day late", "Reply on WhatsApp in minutes, with the location and a video"],
            ["They visit, then vanish", "Nothing to show the family", "Send a short video and plan they can share at home"],
          ],
        },
      },
      {
        id: "personal-branding-for-agents",
        h2: "Personal branding for real estate agents and brokers",
        paras: [
          "Flats change, but a good broker stays. Pick an area, whether that's New Town, Behala or Howrah Maidan, and become its guide: what rents are like, which road floods, which building has parking. People who trust your videos will call you for any flat there, and recommend you afterwards.",
        ],
        links: [{ href: "/services/personal-branding", label: "Personal branding service" }],
      },
    ],
    essentials: {
      title: "What a property page should answer",
      items: [
        "Exact location, with a map and what's within walking distance",
        "Carpet area, floor, facing and age",
        "Price or a “from” price, and what it includes",
        "Real photos and a walkthrough",
        "Status and expected possession, if it isn't ready",
        "Who to call, with a WhatsApp button",
      ],
    },
    serviceAngles: [
      { service: "lead-generation", heading: "Real estate lead generation", text: "Meta and Google campaigns built for site visits, not form fills." },
      { service: "drone-shoots", heading: "Drone shoots for real estate", text: "Aerial video and photos of projects and land, where flying is permitted." },
      { service: "videography-reels-shoots", heading: "Property videos and reels", text: "Walkthroughs, project films and reels for builders and brokers." },
      { service: "web-development", heading: "Real estate project websites", text: "Fast project pages with plans, location and WhatsApp enquiries." },
      { service: "google-ads", heading: "Google Ads for real estate", text: "Reach people searching for flats in your area and budget." },
      { service: "graphic-design", heading: "Real estate brochures, hoardings and posts", text: "Brochures, floor-plan sheets, hoardings and festival posts." },
      { service: "personal-branding", heading: "Personal branding for real estate agents", text: "Become the person people call about your area." },
    ],
    faqs: [
      { q: "Which digital marketing works best for real estate in Kolkata?", a: "For quick site visits, Meta and Google ads with a short qualifying form. For steady, cheaper enquiries over time, project pages that rank for your area, honest videos and a broker or builder people know by name." },
      { q: "How much do real estate leads cost?", a: "It varies by area, price and how strict the form is. Judge the cost per site visit instead: a campaign with fewer, more serious leads often wins." },
      { q: "Do you shoot property videos in Kolkata?", a: "Yes: flats, bungalows, plots, offices and full projects. Send us the location and size and we'll quote within 24 hours." },
      { q: "Do you work with individual brokers?", a: "Yes. You can start with one property reel, a ₹199 poster or a ₹4,999 website." },
    ],
    services: ["lead-generation", "drone-shoots", "videography-reels-shoots", "web-development", "google-ads", "graphic-design"],
  },

  // ───────────── Salons and makeup artists ─────────────
  {
    slug: "salons-makeup-artists",
    name: "Salons, Spas & Makeup Artists",
    shortName: "salons and makeup artists",
    metaTitle: "Marketing for Salons & Makeup Artists, Kolkata",
    metaDescription:
      "Digital marketing for makeup artists, salons, parlours and spas in Kolkata: bridal reels, Instagram, Google Maps, offer posters from ₹199 and booking pages.",
    h1: "Digital Marketing for Salons, Spas and Makeup Artists in Kolkata",
    intro:
      "Beauty is bought on Instagram and booked on WhatsApp. SO Digital helps makeup artists, salons, parlours, nail studios and spas in Kolkata look as good online as their clients do in the mirror: reels, photos, Instagram, Google Maps, offer posters and booking pages.",
    challenges: [
      "Brides book months ahead and compare dozens of profiles in one evening.",
      "Phone photos under yellow light make good work look ordinary.",
      "Discount apps and home-service brands train customers to wait for an offer.",
      "Weekends overflow while Tuesdays sit empty.",
    ],
    plays: [
      { title: "Set up one good corner", text: "A plain wall and a soft light near the chair turns every finished client into usable content, with their permission." },
      { title: "Show the process, then the result", text: "Skin before, texture, the first stroke, the reveal. People want to know how it will feel, not just how it will look." },
      { title: "Own the area on Google", text: "“Parlour near me” is decided by photos and recent reviews. Ask at the mirror, when they're smiling." },
      { title: "Fill the quiet days", text: "Ads and WhatsApp broadcasts for Tuesday to Thursday only, so you don't discount a weekend you'd have filled anyway." },
    ],
    sections: [
      {
        id: "makeup-artist",
        h2: "Digital marketing for makeup artists in Kolkata",
        paras: [
          "A bride looks for three things: skin like hers, a look like the one in her head, and proof you'll turn up at 4 a.m. Organise your work to answer that. Sort highlights by look (Bengali bridal, reception, sangeet, party), by skin tone, and by real client videos. Show bookings filling up for the season, and make the enquiry form ask for the date first.",
        ],
        list: [
          "Pinned reels: one Bengali bridal, one reception, one “who I am”",
          "Enquiry form: date, venue area, number of people, look",
          "A short message ready to send, explaining trials, travel and timing",
          "Muhurat months planned three to four months in advance",
        ],
        links: [{ href: "/reel-shoot-kolkata", label: "Bridal and salon reel shoots" }],
      },
      {
        id: "salon-year",
        h2: "When Kolkata books a parlour: plan around it",
        table: {
          columns: ["Time of year", "What sells", "Start promoting"],
          rows: [
            ["Wedding months in winter", "Bridal and party makeup", "Three to four months before"],
            ["Poila Baisakh and summer", "Haircuts, hair spa, tan removal", "Mid-March"],
            ["Before Durga Puja", "Everything: the busiest weeks of the year", "Six weeks before"],
            ["Christmas and New Year", "Party looks, nails, hair colour", "Early December"],
          ],
        },
      },
      {
        id: "personal-branding-for-makeup-artists",
        h2: "Personal branding for makeup artists and hairstylists",
        paras: [
          "Clients follow the hands that did their face. If you plan to leave a salon, teach or raise your price, your own name has to be known first. We film you at work, write your story simply, and give your name a page on Google that isn't only an Instagram link.",
        ],
        links: [{ href: "/services/personal-branding", label: "Personal branding service" }],
      },
    ],
    essentials: {
      title: "What a salon or artist should have online",
      items: [
        "Service list with prices or “from” prices",
        "Real client photos in good light",
        "A booking link or WhatsApp button on every page",
        "Products and brands you use",
        "Google profile with current hours, including festival days",
        "Policies on trial, travel and cancellation, in two lines",
      ],
    },
    serviceAngles: [
      { service: "social-media-marketing", heading: "Instagram marketing for salons and makeup artists", text: "Content planning, posting and replies, with a look that matches your work." },
      { service: "videography-reels-shoots", heading: "Bridal, makeup and salon video shoots", text: "We shoot transformations and salon tours and edit them for Instagram." },
      { service: "google-business-profile", heading: "Google Maps for salons and parlours", text: "Photos, reviews and correct hours for “parlour near me”." },
      { service: "graphic-design", heading: "Salon offer posters and rate cards", text: "Offer posts, rate cards, vouchers and flex banners from ₹199." },
      { service: "meta-ads", heading: "Facebook and Instagram ads for salons", text: "Bridal enquiries months ahead, and quiet-day offers nearby." },
      { service: "personal-branding", heading: "Personal branding for makeup artists", text: "Make your own name the reason people book." },
    ],
    faqs: [
      { q: "How can a makeup artist get more bridal bookings in Kolkata?", a: "Post real brides in good light, pin your best three reels, put your price range and booking form in your bio, and advertise to recently engaged people three to four months before the wedding season." },
      { q: "How do I get more clients for my salon?", a: "Ask every happy client for a Google review with a photo, message people who haven't visited in two months, and run offers only on your quiet days within a few kilometres." },
      { q: "Can you shoot reels at my salon?", a: "Yes. One planned visit can give you several reels. Send us your area and preferred date for a quote." },
      { q: "How much does it cost?", a: "Posters start at ₹199, reel editing at ₹299 and websites at ₹4,999. Shoots, ads and Instagram management are quoted within 24 hours." },
    ],
    services: ["social-media-marketing", "videography-reels-shoots", "google-business-profile", "graphic-design", "meta-ads", "personal-branding"],
  },

  // ───────────── Restaurants ─────────────
  {
    slug: "restaurants-cafes",
    name: "Restaurants, Cafés & Cloud Kitchens",
    shortName: "restaurants and cafés",
    metaTitle: "Restaurant Marketing Agency in Kolkata",
    metaDescription:
      "Restaurant marketing in Kolkata: food photography and reels, Google Maps, menu cards, SEO, local ads and Instagram for restaurants, cafés and cloud kitchens.",
    h1: "Restaurant Marketing Agency in Kolkata for Cafés, Restaurants and Cloud Kitchens",
    intro:
      "In Kolkata, where to eat is a family debate settled by a phone. The winner is the place with the best photos, the latest reviews and an answer to “is it open now?”. SO Digital handles food photography, reels, Google Maps, menus, ads and Instagram for restaurants, cafés, bakeries and cloud kitchens.",
    challenges: [
      "Delivery apps take a share of every order and own the customer.",
      "The first month after opening is full, then the crowd moves to the next new place.",
      "One unanswered bad review is read by everyone who's deciding.",
      "Food bloggers bring a weekend of crowd, not regulars.",
    ],
    plays: [
      { title: "Fix Google before Instagram", text: "Current hours, menu, parking, pure-veg or AC, and fresh photos. Hungry people search on Maps first." },
      { title: "Make one dish famous", text: "Pick the dish people already talk about and film it ten ways. A place known for something is easier to remember." },
      { title: "Turn visitors into your own list", text: "A QR on the table for the menu and a WhatsApp opt-in lets you invite them back without a delivery app." },
      { title: "Answer every review", text: "A kind, specific reply within a day. The reply isn't for the reviewer; it's for the next fifty readers." },
    ],
    sections: [
      {
        id: "food-photography",
        h2: "Food photography and food reels in Kolkata",
        paras: [
          "We shoot at your place, in the quiet hours between lunch and dinner. From one visit you get menu photos for your card and delivery apps, close-ups for Instagram, and reels of the sizzle, the pour and the first bite. Cook two plates of each dish: one to style, one to eat on camera.",
        ],
        links: [
          { href: "/services/product-photography", label: "Food and product photography" },
          { href: "/reel-shoot-kolkata", label: "Restaurant reel shoots" },
        ],
      },
      {
        id: "seo-restaurants",
        h2: "SEO for restaurants in Kolkata",
        paras: [
          "People search for food by dish and place: “biryani in Dum Dum”, “rooftop café Salt Lake”, “Jain food near me”. A menu saved as a photo can't be found for any of those. We turn it into readable text on your website and Google profile, and build pages for what you're best at, such as birthdays, rooftop, buffet or catering.",
        ],
        links: [{ href: "/services/seo-geo-aeo", label: "Local SEO" }],
      },
      {
        id: "ideas",
        h2: "Restaurant marketing ideas that suit Kolkata",
        table: {
          columns: ["Occasion", "Idea", "Where it runs"],
          rows: [
            ["Durga Puja", "A fixed Puja menu with late hours, posted early", "Google posts, Instagram, WhatsApp"],
            ["Jamai Shashthi and Poila Baisakh", "Family thali with pre-booking", "Local Facebook ads"],
            ["Football and cricket nights", "Screen, snacks and table booking", "Reels and stories"],
            ["Winter", "Pithe, nolen gur and strawberry specials", "Reels of the making"],
            ["Any Tuesday", "Office lunch near Sector V or Dalhousie", "Ads within two kilometres"],
          ],
        },
      },
    ],
    essentials: {
      title: "What a restaurant should have online",
      items: [
        "Menu as text with prices, not only a photo",
        "Opening hours, including Puja and holidays",
        "20 real photos: food, seating, entrance, parking",
        "Call, WhatsApp and directions buttons",
        "Party and catering details on a page of their own",
        "Links to your delivery apps and direct order number",
      ],
    },
    serviceAngles: [
      { service: "product-photography", heading: "Food photography for restaurants", text: "Menu, delivery-app and Instagram photos shot at your place." },
      { service: "videography-reels-shoots", heading: "Restaurant promotion videos and reels", text: "Promo films, dish reels and café tours." },
      { service: "google-business-profile", heading: "Google Maps for restaurants and cafés", text: "Menu, hours, photos, posts and review replies." },
      { service: "graphic-design", heading: "Menu card and poster design", text: "Menu cards, QR menus, table tents and offer posters from ₹199." },
      { service: "social-media-marketing", heading: "Instagram for restaurants and cafés", text: "Planned posts, reels and replies that bring people in." },
      { service: "meta-ads", heading: "Local ads for restaurants", text: "Offers and events shown to people close enough to come tonight." },
    ],
    faqs: [
      { q: "What does a restaurant marketing agency do?", a: "It brings people through the door and orders to the phone: Google Maps, food photos and reels, Instagram, local ads, menu design, review replies and a website that isn't just a PDF." },
      { q: "How can I promote my new café in Kolkata?", a: "Before opening, set up Google Maps and film the making of the place. In the first month, make one dish famous and ask every table for a review. After that, run small local ads for weekdays." },
      { q: "Do you do food photography in Kolkata?", a: "Yes, at your restaurant, café, bakery or cloud kitchen. Tell us how many dishes and we'll quote within 24 hours." },
      { q: "Can you design our menu card?", a: "Yes, for print and for a table QR. The price depends on the number of items and whether you need photos." },
    ],
    services: ["product-photography", "videography-reels-shoots", "google-business-profile", "graphic-design", "social-media-marketing", "meta-ads"],
  },

  // ───────────── Hotels and homestays ─────────────
  {
    slug: "hotels-homestays",
    name: "Hotels, Homestays & Resorts",
    shortName: "hotels and homestays",
    metaTitle: "Marketing for Hotels, Homestays & Resorts",
    metaDescription:
      "Digital marketing for hotels, homestays and resorts in West Bengal: direct-booking websites, hotel videos, drone shoots, Google Maps, reels and ads.",
    h1: "Digital Marketing for Hotels, Homestays and Resorts in Kolkata and West Bengal",
    intro:
      "Booking sites fill rooms and keep a share of each one. Direct bookings let you keep it. SO Digital helps hotels, homestays and resorts, in Kolkata and in the places Kolkata goes for the weekend, win more of them: websites with WhatsApp booking, property videos, drone shots, Google Maps, reels and well-timed ads.",
    challenges: [
      "Booking sites charge commission and show your rivals on your own page.",
      "Guests don't believe photos any more, so they look for videos and recent reviews.",
      "Weekends and holidays sell out; Monday to Thursday stands empty.",
      "Homestay owners are hosts, cooks and drivers, with no time for Instagram.",
    ],
    plays: [
      { title: "Give guests a reason to book direct", text: "A small benefit, such as early check-in or a free breakfast, and a WhatsApp button. Many guests find you on a booking site, then look you up by name." },
      { title: "Show the whole stay", text: "The last turn in the road, the real bathroom, the view at six in the morning, what's for dinner. One honest video saves fifty questions." },
      { title: "Rank for the place, not just the name", text: "“Homestay in Lava with a view”, “resort near Kolkata for a day out”. We build pages for what people search." },
      { title: "Sell the weekdays", text: "Work-from-hills, parents' trips and school-free weeks, advertised to people who can travel then." },
    ],
    sections: [
      {
        id: "hotel-video",
        h2: "Hotel and homestay video shoots",
        paras: [
          "We film rooms, food, people and surroundings, and cut them into a property film, room clips and reels. For resorts and hill properties we can add drone shots where flying is permitted. Out-of-town shoots are planned in a group of days, so ask us about combining with a neighbouring property to share the travel cost.",
        ],
        links: [
          { href: "/services/videography-reels-shoots", label: "Video shoots" },
          { href: "/services/drone-shoots", label: "Drone shoots" },
        ],
      },
      {
        id: "homestay",
        h2: "Digital marketing for homestays",
        paras: [
          "A homestay sells its family. Put the hosts in the first photo, write the menu the way you'd say it, and tell guests honestly about the road, the network and the cold. People who know what to expect leave better reviews.",
        ],
        list: [
          "One page with rooms, rates, food, how to reach and what's nearby",
          "Directions as a video from the last town",
          "Ready WhatsApp replies for rates, road and advance",
          "A review link sent on the drive home",
          "Season calendar: snow, rhododendron, orange, clear views, rain",
        ],
        links: [{ href: "/website-under-5000", label: "A homestay website from ₹4,999" }],
      },
      {
        id: "plan-ahead",
        h2: "How early do Kolkata travellers plan?",
        table: {
          columns: ["Trip", "Start advertising"],
          rows: [
            ["Puja holidays in the hills or sea", "Two to three months before"],
            ["Christmas and New Year", "October to November"],
            ["Summer holidays", "March"],
            ["Long weekends", "Three to four weeks before"],
            ["Day-out picnic and resort bookings", "November, for the winter season"],
          ],
        },
      },
    ],
    essentials: {
      title: "What a hotel or homestay website needs",
      items: [
        "Room photos that match the room the guest will get",
        "Rates, or a WhatsApp button that answers fast",
        "How to reach, with time from the nearest station or airport",
        "Food, parking, network, pets and couples policy",
        "Recent reviews",
        "Things to do within an hour",
      ],
    },
    serviceAngles: [
      { service: "web-development", heading: "Direct-booking websites for hotels and homestays", text: "Rooms, rates and WhatsApp booking, from ₹4,999 for a starter site." },
      { service: "videography-reels-shoots", heading: "Hotel and resort videos", text: "Property films, room tours and reels." },
      { service: "drone-shoots", heading: "Drone shoots for resorts", text: "The setting from above, where flying is permitted." },
      { service: "google-business-profile", heading: "Google Maps for hotels and homestays", text: "Correct location, photos, offers and review replies." },
      { service: "meta-ads", heading: "Ads for hotels and homestays", text: "Weekend, Puja and weekday campaigns to the right cities." },
    ],
    faqs: [
      { q: "How can I get more direct bookings for my hotel?", a: "Be findable by name with your own website, answer WhatsApp quickly, and give a small benefit for booking direct. Then ask every guest who enjoyed their stay to book direct next time." },
      { q: "Do you shoot videos outside Kolkata?", a: "Yes. We travel within West Bengal for hotel and homestay shoots. Travel and stay are added to the quote, so sharing a trip with a nearby property helps." },
      { q: "Do homestays need a website?", a: "It helps. Guests who hear about you want to check rooms, rates and the road, and a page of your own answers that without a commission. Starter websites are ₹4,999." },
      { q: "When should I advertise for Puja?", a: "Two to three months before. Families fix leave and train tickets early, and the good rooms go first." },
    ],
    services: ["web-development", "videography-reels-shoots", "drone-shoots", "google-business-profile", "meta-ads", "social-media-marketing"],
  },

  // ───────────── Ticket counters ─────────────
  {
    slug: "ticket-booking-agents",
    name: "Ticket Counters & Travel Agents",
    shortName: "ticket counters and travel agents",
    metaTitle: "Marketing for Ticket Counters & Travel Agents",
    metaDescription:
      "Marketing for air, train and bus ticket counters and travel agents: Google Maps, ticket booking posters from ₹199, WhatsApp, websites and local ads.",
    h1: "Marketing for Ticket Booking Counters and Travel Agents in Kolkata",
    intro:
      "Anyone can book a ticket on an app. People still come to a ticket counter because something is complicated: a group, a missed tatkal, a first flight, a visa form, a parent who doesn't use apps. SO Digital helps air, train and bus ticketing counters and small travel agents be found by exactly those people.",
    challenges: [
      "Apps have made simple tickets a low-margin business, so the profit is in service, groups and packages.",
      "Most counters are known only to the street they're on.",
      "Walk-in customers leave no number, so you can't invite them back at Puja.",
      "Every counter's board says the same: Air – Rail – Bus – Hotel – Visa.",
    ],
    plays: [
      { title: "Show up for “ticket counter near me”", text: "A Google profile with the right category, services, hours and a photo of the shop front from the road." },
      { title: "Sell the hard parts", text: "Group bookings, cancellations and refunds, elderly travellers, medical trips to Chennai and Vellore, students going abroad. One poster and one page for each." },
      { title: "Save every customer on WhatsApp", text: "A QR on the counter for “ticket status and offers”. Next season, one message reaches everyone." },
      { title: "Move from tickets to trips", text: "The family buying four tickets to Puri needs a hotel and a car. A simple package card beside the ticket raises each sale." },
    ],
    sections: [
      {
        id: "poster",
        h2: "Air ticket booking poster and travel agency poster design",
        paras: [
          "We design posters for WhatsApp status, shop glass and Facebook: air ticket offers, Puja specials, tour packages, visa and passport help. Each has your logo, number and QR code, in Bengali, Hindi or English. Designs start at ₹199, and a monthly set keeps your status fresh all year.",
        ],
        list: [
          "Festival fares: Puja, Diwali, Chhath, Christmas, Eid",
          "Route posters: Kolkata to Bangkok, Dubai, Port Blair, Vellore",
          "Package cards with day plan and starting price",
          "“We also do” posters: passport, visa, insurance, forex, hotel",
        ],
        links: [{ href: "/services/graphic-design", label: "Poster and banner design" }],
      },
      {
        id: "year",
        h2: "When people need a ticket counter",
        table: {
          columns: ["Months", "Who's travelling", "What to promote"],
          rows: [
            ["May to July", "Families planning Puja", "Early-bird Puja tickets and tours"],
            ["July to August", "Students leaving for college", "Student fares and extra baggage"],
            ["September to October", "Puja and Diwali rush", "Last-minute help, buses, cars"],
            ["November to January", "Weddings, winter trips, NRIs", "Groups, Andaman, Rajasthan, Thailand"],
            ["All year", "Medical travel", "Vellore, Chennai, Bengaluru and Hyderabad, with stay"],
          ],
        },
      },
      {
        id: "website",
        h2: "Do you need a website or an online booking portal?",
        paras: [
          "A counter usually needs only a simple website: services, packages, location and WhatsApp, from ₹4,999. A portal with live fares and agent logins makes sense once you have sub-agents or steady online customers. We build both, and we'll tell you honestly if it's too early for the second.",
        ],
        links: [
          { href: "/services/travel-website-design", label: "Travel agency websites" },
          { href: "/services/travel-portal-development", label: "Travel portals with live booking" },
          { href: "/industries/travel-agencies", label: "Marketing for travel agencies" },
        ],
      },
    ],
    work: {
      text: "We designed the brand and built the website for Waggish Travels, a travel agency, in under three weeks. Tour package enquiries rose 65% in the first month.",
      cases: ["waggish-travels"],
    },
    essentials: {
      title: "What to put on a ticket counter's Google profile",
      items: [
        "Category: travel agency, with ticketing services listed one by one",
        "Hours, including lunch break and Sundays",
        "Shop-front photo, counter photo and a landmark",
        "Languages you speak",
        "WhatsApp number and how to send passenger details",
        "Package and offer posts every week in season",
      ],
    },
    serviceAngles: [
      { service: "google-business-profile", heading: "Google Maps for ticket counters", text: "Get found for air, train and bus ticket booking near you." },
      { service: "graphic-design", heading: "Ticket booking and travel posters", text: "Offer, route and package posters from ₹199." },
      { service: "travel-website-design", heading: "Websites for travel and ticketing agents", text: "Packages, services and WhatsApp enquiries on one fast site." },
      { service: "meta-ads", heading: "Ads for travel agents", text: "Puja tours, student fares and group trips, advertised near your counter." },
      { service: "video-editing", heading: "Travel reels and status videos", text: "Package videos and reels from your photos and clips, from ₹299." },
    ],
    faqs: [
      { q: "How can a ticket booking counter get more customers?", a: "Get on Google Maps with your shop-front photo and services, save every customer's WhatsApp, post one clear offer a week, and promote what apps do badly: groups, refunds, medical trips and help for elderly travellers." },
      { q: "How much does a ticket booking poster cost?", a: "Poster and banner designs start at ₹199 each. Monthly sets cost less per design." },
      { q: "Can you build an air ticket booking website?", a: "Yes. A simple agency website starts at ₹4,999. A portal with live fares, payments and agent logins is quoted separately, because it connects to a ticketing supplier." },
      { q: "Do you work with small travel agents?", a: "Yes, including one-person counters. You can start with a single poster." },
    ],
    services: ["google-business-profile", "graphic-design", "travel-website-design", "meta-ads", "video-editing", "travel-portal-development"],
  },

  // ───────────── Local shops ─────────────
  {
    slug: "local-shops",
    name: "Local Shops & Small Businesses",
    shortName: "local shops",
    metaTitle: "Local Shop & Business Marketing in Kolkata",
    metaDescription:
      "Marketing for local shops and small businesses in Kolkata: Google Maps, WhatsApp catalogues, posters from ₹199, reels from ₹299, ads and ₹4,999 websites.",
    h1: "Marketing for Local Shops and Small Businesses in Kolkata",
    intro:
      "A local shop doesn't need to go viral. It needs the next two thousand families around it to know it exists, what it sells and that it's open. SO Digital does that for shops of every kind in Kolkata: grocery, sweets, medicine, mobile, optical, hardware, electronics, furniture, stationery, pet and more. You can begin with one ₹199 poster.",
    challenges: [
      "Quick-delivery apps and malls have taken the easy sales, so a shop has to give people a reason to walk in.",
      "The shop is listed wrongly on Google, or not at all, and the owner doesn't know.",
      "There's no time: the owner is the cashier, the buyer and the manager.",
      "Money spent on leaflets or cable ads disappears with no idea what came back.",
    ],
    plays: [
      { title: "Get found", text: "Google Maps with the right name, category, hours and shop-front photo. It's free, and it's usually the biggest single improvement." },
      { title: "Get remembered", text: "A good board, a simple logo and the same colours on your bag, bill and WhatsApp photo." },
      { title: "Get messages", text: "A WhatsApp Business catalogue with photos and prices, and a QR at the counter so customers save your number." },
      { title: "Get them back", text: "One useful message a week: new stock, what's fresh, what's on offer. Not five good-morning images." },
      { title: "Then advertise", text: "A small Facebook ad in a two-kilometre circle, for one product or festival at a time." },
    ],
    sections: [
      {
        id: "promote-my-shop",
        h2: "How to promote my shop: ideas by type of shop",
        table: {
          columns: ["Your shop", "Try this first"],
          rows: [
            ["Grocery or kirana", "WhatsApp orders with a fixed delivery slot, and a monthly list poster"],
            ["Sweet shop or bakery", "Reels of the kadhai or oven, and pre-booking for Bhai Phonta, Jamai Shashthi and Christmas"],
            ["Medicine shop", "“Send your prescription on WhatsApp” board and correct late-night hours on Google"],
            ["Mobile and electronics", "Posts of what's in stock today, exchange and EMI offers, and repair reviews"],
            ["Optical shop", "Free eye-test day posters and frame try-on reels"],
            ["Furniture and hardware", "Photos on Google sorted by item, and ads near new housing"],
            ["Clothing and boutique", "New-arrival reels every week and a WhatsApp catalogue"],
            ["Pet shop", "Customers' pets, with their names. Nobody scrolls past"],
          ],
        },
      },
      {
        id: "first-5000",
        h2: "What to do with your first ₹5,000",
        paras: [
          "If you have a small budget, spend it in this order. Set up Google Maps yourself or ask us. Get three posters designed (from ₹597 at our starting price) for opening, offer and WhatsApp. Edit two reels (from ₹598) from clips you shoot on your phone. Keep the rest for a small, well-aimed local ad. If people already search for you by name, put it toward a ₹4,999 website instead.",
        ],
        links: [
          { href: "/pricing", label: "All our prices" },
          { href: "/website-under-5000", label: "A website for ₹4,999" },
        ],
      },
      {
        id: "shop-opening",
        h2: "Opening a new shop? Do this before the inauguration",
        list: [
          "Create the Google profile two to three weeks early, because verification takes time",
          "Take photos of the board, the entrance and the shelves the day they're ready",
          "Film the setting-up: people like to watch a shop being born",
          "Print a QR for WhatsApp and Google reviews, and keep it at the counter",
          "Give the first hundred customers one clear reason to come back",
        ],
        links: [{ href: "/reel-shoot-kolkata", label: "Shop opening reel shoots" }],
      },
    ],
    work: {
      text: "For Carbonex, a workshop in South Dumdum, we created and run the Google Business Profile, rated 4.8★ from 32 reviews (November 2026), with posts in English, Hindi and Bengali. A shop's profile works the same way.",
      cases: ["carbonex"],
    },
    essentials: {
      title: "Local shop checklist",
      items: [
        "Google profile claimed, with correct hours and phone",
        "Shop-front photo that matches the board today",
        "WhatsApp Business with catalogue and auto-reply",
        "UPI, card and delivery options mentioned everywhere",
        "Review QR at the billing counter",
        "One clear offer for each festival, planned a month early",
      ],
    },
    serviceAngles: [
      { service: "google-business-profile", heading: "Google Maps for local shops", text: "Be found by the people already near you." },
      { service: "graphic-design", heading: "Shop banners, posters and flex design", text: "Offers, festival wishes, boards and bags, from ₹199." },
      { service: "video-editing", heading: "Reels for local shops", text: "Send phone clips, get ready-to-post reels. From ₹299." },
      { service: "meta-ads", heading: "Facebook ads for local shops", text: "One product, one offer, two kilometres." },
      { service: "web-development", heading: "Websites for small shops", text: "Products, prices, location and WhatsApp, from ₹4,999." },
      { service: "logo-brand-identity", heading: "Logo and shop board design", text: "A name and look people remember from across the road." },
    ],
    faqs: [
      { q: "How can I promote my shop for free?", a: "Claim your Google profile, add photos, ask five customers a week for a review, keep a WhatsApp catalogue, and post in your local Facebook groups when you have something genuinely useful to say." },
      { q: "How do I get my shop on Google Maps?", a: "Create a Google Business Profile with your shop's name, address, category and phone number, then verify it, often with a short video of the shop. We can do it for you, and fix listings that are wrong or duplicated." },
      { q: "How much does marketing cost for a small shop?", a: "You can start with a ₹199 poster or a ₹299 reel. A website is ₹4,999 and SEO starts at ₹1,999 a month. Everything else is quoted within 24 hours." },
      { q: "Do I need Instagram for my shop?", a: "If your products are visual, such as clothes, food, gifts or decor, yes. For a medicine or hardware shop, Google Maps and WhatsApp will do much more." },
    ],
    services: ["google-business-profile", "graphic-design", "video-editing", "meta-ads", "web-development", "logo-brand-identity"],
  },

  // ───────────── Schools ─────────────
  {
    slug: "schools-preschools",
    name: "Schools, Preschools & Colleges",
    shortName: "schools and preschools",
    metaTitle: "School & Preschool Marketing in Kolkata",
    metaDescription:
      "Digital marketing for preschools, schools and colleges in Kolkata: admission ads, school promotional videos, posters in Bengali, websites and Google Maps.",
    h1: "Digital Marketing for Preschools, Schools and Colleges in Kolkata",
    intro:
      "Parents choose a school with their heart and then look for reasons. Your marketing has to give them both: a feeling of warmth and safety, and clear answers on fees, distance and admission. SO Digital makes school videos, websites, admission posters and ads for preschools, schools and colleges in Kolkata.",
    challenges: [
      "Admission decisions happen in a short window, and late campaigns miss it.",
      "Every school promises “holistic development”. Parents have stopped reading it.",
      "School websites are written for inspectors, not for a mother on her phone at ten at night.",
      "Parents' WhatsApp groups decide more admissions than hoardings do.",
    ],
    plays: [
      { title: "Show an ordinary day", text: "Arrival, class, lunch, play, goodbye. A truthful two-minute film answers what a brochure can't." },
      { title: "Answer the awkward questions", text: "Fees, bus, crying on the first day, food, safety, screen time. Put them on the website, and the phone rings with parents who are nearly ready." },
      { title: "Start before the forms", text: "Awareness in the months before, campus visits in the weeks before, and a clear form on the day." },
      { title: "Let parents speak for you", text: "Short parent videos and Google reviews, gathered gently after events." },
    ],
    sections: [
      {
        id: "school-video",
        h2: "School promotional video: what to include",
        table: {
          columns: ["Scene", "Why parents want it"],
          rows: [
            ["The gate, at arrival time", "Safety, and how children are greeted"],
            ["A teacher at a child's eye level", "Kindness"],
            ["A class in the middle of something", "What learning looks like here"],
            ["Washrooms, food, bus, play area", "The things they're too polite to ask about"],
            ["A parent, a pupil, the principal", "Three voices, one minute each"],
          ],
        },
        paras: [
          "We shoot on a normal working day, with permission for every child on camera, and deliver the main film plus short clips for admission ads.",
        ],
        links: [{ href: "/services/videography-reels-shoots", label: "Video shoots" }],
      },
      {
        id: "preschool",
        h2: "Digital marketing for preschools and daycare",
        paras: [
          "A preschool's catchment is a few streets wide and its customers change every year. So keep the pattern simple: Google Maps for “playschool near me”, warm daily photos, ads in a two-kilometre circle to parents of toddlers, and a free play-day before each session. A parent who has watched their child laugh in your room has already decided.",
        ],
      },
      {
        id: "admission-poster",
        h2: "School admission posters in Bengali and English",
        paras: [
          "We design admission posters, flex banners, newspaper ads, prospectuses and social posts, in Bengali, Hindi and English. Good ones say five things: classes open, dates, what's special, where, and a phone number. Designs start at ₹199.",
        ],
        links: [
          { href: "/services/graphic-design", label: "Poster design" },
          { href: "/coaching-admission-banner-design", label: "Coaching admission banner design" },
          { href: "/brochure-design-kolkata", label: "Prospectus and brochure design" },
        ],
      },
    ],
    work: {
      text: "Our education work is with Sougata Sir's Edutorial, where student enquiries have tripled. Coaching isn't school, but the parents and the admission calendar are the same.",
      cases: ["sougato-edutorial"],
    },
    essentials: {
      title: "What a school website needs",
      items: [
        "Admission dates, age criteria and steps, on the first screen",
        "Fees, or how to get the fee sheet",
        "Bus routes and timings",
        "Real photos and a campus video",
        "Teachers and the principal, by name",
        "A short enquiry form and WhatsApp button",
      ],
    },
    serviceAngles: [
      { service: "videography-reels-shoots", heading: "School promotional videos", text: "Campus films, event coverage and admission clips." },
      { service: "meta-ads", heading: "Admission ads for schools and preschools", text: "Parents of the right age group, in the right area, at the right time." },
      { service: "graphic-design", heading: "School admission posters and banners", text: "Bengali and English designs from ₹199." },
      { service: "web-development", heading: "School website design", text: "Websites parents can actually use on a phone." },
      { service: "google-business-profile", heading: "Google Maps for preschools and schools", text: "Be found for “playschool near me”, with warm photos and reviews." },
      { service: "seo-geo-aeo", heading: "SEO for schools", text: "Pages for your board, classes and neighbourhood." },
    ],
    faqs: [
      { q: "When should a school start admission marketing?", a: "Two to three months before forms open. Use the first weeks for awareness, then campus visits, and save the largest ad budget for the weeks when forms are out." },
      { q: "How can a preschool get more admissions?", a: "Complete your Google profile, post real daily moments with permission, invite parents to a free play-day, and advertise it within about two kilometres." },
      { q: "Do you make school promotional videos?", a: "Yes. We plan, shoot and edit campus films, annual-day videos and short admission clips. Send us your school's location for a quote." },
      { q: "Can you make admission posters in Bengali?", a: "Yes, in Bengali, English and Hindi, from ₹199 a design." },
    ],
    services: ["videography-reels-shoots", "meta-ads", "graphic-design", "web-development", "google-business-profile", "seo-geo-aeo"],
  },

  // ───────────── Wedding and event businesses ─────────────
  {
    slug: "event-planners-photographers",
    name: "Photographers, Event & Wedding Planners",
    shortName: "photographers and event planners",
    metaTitle: "Marketing for Photographers & Event Planners",
    metaDescription:
      "Digital marketing for photographers, wedding planners, decorators, caterers and event companies in Kolkata: portfolio websites, reels, Instagram, SEO and ads.",
    h1: "Digital Marketing for Photographers, Wedding Planners and Event Companies in Kolkata",
    intro:
      "You make other people's big days look wonderful, and your own Instagram hasn't been updated since March. SO Digital takes that off you. We edit your reels, build your portfolio website, run ads before the season and get you found on Google, for photographers, wedding and event planners, decorators, caterers, anchors and DJs in Kolkata.",
    challenges: [
      "Clients book you once in their life, so there's little repeat business to lean on.",
      "The season is so busy that content from it never gets posted until it's over.",
      "Wedding portals sell the same lead to ten vendors, and the cheapest wins.",
      "A beginner and a ten-year professional can look alike on Instagram.",
    ],
    plays: [
      { title: "Edit while you shoot", text: "Send us the cards after each event. We turn out reels through the season while you stay behind the camera." },
      { title: "Show one price to everyone who asks", text: "A starting price filters enquiries and saves your evenings." },
      { title: "Make partners your sales team", text: "Tag the venue, the makeup artist and the decorator, and send each one a clip. They'll share it to their followers and recommend you." },
      { title: "Own one kind of event", text: "Bengali weddings, annaprashan, corporate offsites, birthdays. Specialists get asked for by name." },
    ],
    sections: [
      {
        id: "photographers",
        h2: "Digital marketing and personal branding for photographers",
        paras: [
          "Pictures get you noticed; the person gets you booked. Couples spend a whole day with you, so let them meet you first: a short video of how you work, two complete weddings rather than fifty best shots, and honest answers about delivery time and albums.",
          "For search, give each shoot its own page with the venue's name. People look for “wedding at [their venue]” more often than you'd think, and few photographers have a page for it.",
        ],
        links: [{ href: "/services/personal-branding", label: "Personal branding service" }, { href: "/pre-wedding-shoot-location-charges-kolkata", label: "Pre-wedding shoot location charges" }, { href: "/birthday-photographer-kolkata", label: "Birthday photographer" }],
      },
      {
        id: "planners",
        h2: "Marketing for wedding planners, decorators and caterers",
        list: [
          "Planners: show the spreadsheet and the chaos you prevented, not only the flowers",
          "Decorators: before-and-after of the same empty hall, with a “from” budget",
          "Caterers: the live counter, the cleaned kitchen and a tasting booking link",
          "Anchors and DJs: ten seconds of a real crowd, sound on",
          "Event companies: one corporate case per page, with the brief, the venue and the headcount",
        ],
      },
      {
        id: "season",
        h2: "The wedding marketing year",
        table: {
          columns: ["Months", "Couples are", "You should"],
          rows: [
            ["February to April", "Just back from weddings, dreaming", "Post the best of the season"],
            ["May to July", "Fixing dates and venues", "Advertise: this is when bookings happen"],
            ["August to October", "Choosing vendors", "Reply fast; publish packages"],
            ["November to January", "Getting married", "Shoot, and let us post"],
          ],
        },
      },
    ],
    essentials: {
      title: "What an event business needs online",
      items: [
        "Two or three complete events, start to finish",
        "A starting price or package range",
        "Availability: “date?” should be the first form field",
        "Reviews that mention the event and venue",
        "Your face and team",
        "Delivery times, travel and advance, stated simply",
      ],
    },
    serviceAngles: [
      { service: "video-editing", heading: "Wedding and event editing for photographers", text: "Extra editing hands in the busy season: highlights, long films and reels from ₹299." },
      { service: "web-development", heading: "Portfolio websites for photographers and planners", text: "Fast galleries, packages and a date-first enquiry form." },
      { service: "social-media-marketing", heading: "Instagram for wedding and event businesses", text: "We post while you work." },
      { service: "seo-geo-aeo", heading: "SEO for photographers and event companies", text: "Venue, event and area pages that bring enquiries all year." },
      { service: "meta-ads", heading: "Ads for wedding vendors", text: "Reach newly engaged couples before they've booked anyone." },
      { service: "personal-branding", heading: "Personal branding for photographers", text: "Let clients meet you before the first call." },
    ],
    faqs: [
      { q: "How can photographers get more clients in Kolkata?", a: "Show complete weddings, publish a starting price, tag and send clips to the other vendors, and give each shoot a page with the venue's name. Ask for a Google review on the day you deliver." },
      { q: "Can you edit videos for my studio in the wedding season?", a: "Yes. We edit highlights, long films and reels for photographers and studios. Reels start at ₹299; longer films are quoted on footage." },
      { q: "When should wedding vendors advertise?", a: "Mainly May to July, when families fix dates for the winter season, with a lighter campaign before the spring dates." },
      { q: "Don't you shoot weddings yourselves?", a: "We do, so we know what it takes. We also edit for and market other studios, and your clients stay yours." },
    ],
    services: ["video-editing", "web-development", "social-media-marketing", "seo-geo-aeo", "meta-ads", "personal-branding"],
  },

  // ───────────── Home services ─────────────
  {
    slug: "home-services",
    name: "Home & Repair Services",
    shortName: "home service businesses",
    metaTitle: "Digital Marketing for Home Service Businesses",
    metaDescription:
      "Digital marketing for packers and movers, pest control, cleaning, AC repair, electricians and car rental in Kolkata: Google Maps, call ads, SEO and websites.",
    h1: "Digital Marketing for Home Service Businesses in Kolkata",
    intro:
      "Nobody browses for pest control. When the AC dies or the truck cancels, they search, call the first number that looks real, and book. SO Digital helps packers and movers, pest control, cleaning, AC and appliance repair, electricians, plumbers, painters, security and car rental businesses in Kolkata be that number.",
    challenges: [
      "Lead apps sell one customer to five vendors, so you pay to start a price war.",
      "Customers are wary of fake companies and changing prices, especially with movers.",
      "Calls come at odd hours, and a missed call is a lost job.",
      "Most rivals use a copied website, so Google and customers can't tell who's real.",
    ],
    plays: [
      { title: "Look real in ten seconds", text: "Uniforms, vehicles with your name, the owner's face, a landline or office, and a price that doesn't move." },
      { title: "Show up on Maps", text: "Service-area profile, photos of real jobs, and a review asked for while you're still at the door." },
      { title: "Buy calls, not clicks", text: "Google call ads, running only in the hours you can answer and the areas you can reach." },
      { title: "A page for each service and area", text: "“AC service in New Town” and “pest control in Behala” deserve real pages, with prices, photos and common problems." },
    ],
    sections: [
      {
        id: "which",
        h2: "What works for each service",
        table: {
          columns: ["Business", "What customers fear", "What to show"],
          rows: [
            ["Packers and movers", "Price doubling on the truck, damage", "Written quote, packing video, reviews with routes"],
            ["Pest control", "Smell, safety for children and pets", "What's sprayed, how long to stay out, warranty"],
            ["Cleaning services", "Strangers in the house", "Faces, ID, before-and-after"],
            ["AC and appliance repair", "Paying twice for the same fault", "Visit charge, common faults, guarantee period"],
            ["Electrician or plumber", "No-shows", "Arrival time, number that's answered"],
            ["Painters and waterproofing", "Work that fails after one monsoon", "The same wall, a year later"],
            ["Car rental and taxi", "Hidden charges, old cars", "Photos of the actual car, rate per km, toll rules"],
          ],
        },
      },
      {
        id: "packers-movers",
        h2: "Digital marketing for packers and movers in Kolkata",
        paras: [
          "Moving is a one-time, high-fear purchase. Reviews naming the route (“Garia to Pune, nothing broke”) are worth more than any badge. Film one real move, with the packing, the list and the unloading, and put it at the top of your website. Then advertise only the routes you run often, where your price is strong.",
        ],
      },
      {
        id: "season",
        h2: "Be ready before the season",
        list: [
          "AC service: pages and ads live by February, before the first hot week",
          "Waterproofing: April to June, before the monsoon",
          "Pest control and termite: monsoon and after",
          "Deep cleaning and painting: six weeks before Puja",
          "Packers and movers: month-ends, March to June school transfers",
        ],
      },
    ],
    essentials: {
      title: "What a home service website needs",
      items: [
        "A phone number that's tappable and always visible",
        "Areas covered and hours",
        "Starting or visit charge",
        "Photos of your real team and jobs",
        "Reviews, with area and job",
        "Guarantee or revisit terms, in one line",
      ],
    },
    serviceAngles: [
      { service: "google-ads", heading: "Google call ads for home services", text: "Pay for calls from people who need you now, in areas you serve." },
      { service: "google-business-profile", heading: "Google Maps for service businesses", text: "Service-area profiles, job photos and reviews." },
      { service: "seo-geo-aeo", heading: "SEO for packers, pest control and repair services", text: "Service and area pages that bring calls without paying per lead." },
      { service: "web-development", heading: "Websites for service businesses", text: "Fast, call-first websites from ₹4,999." },
      { service: "lead-generation", heading: "Lead generation for home services", text: "Your own leads, not shared with five rivals." },
    ],
    faqs: [
      { q: "How do home service businesses get leads without lead apps?", a: "From Google: a complete Maps profile with reviews, call ads in your areas, and service pages that rank. It takes longer to build than buying app leads, but the customers are only yours." },
      { q: "Is Google Ads or Facebook better for AC repair or pest control?", a: "Google, because people search when they have the problem. Use Facebook for planned work, such as painting, deep cleaning and annual maintenance." },
      { q: "How much does it cost to start?", a: "A website is ₹4,999 and local SEO starts at ₹1,999 a month. Google Ads needs a daily budget paid to Google, and our management is quoted within 24 hours." },
      { q: "I work alone. Is this worth it for me?", a: "Start with the free part: a Google profile and ten reviews. Add a website when you're ready to take more jobs than word of mouth brings." },
    ],
    services: ["google-ads", "google-business-profile", "seo-geo-aeo", "web-development", "lead-generation"],
  },
];

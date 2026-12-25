// data/circuits.js
// Curated multi-stop pilgrimage circuits representing India's diverse sacred heritage.

const CIRCUITS = [
    {
        slug: "char-dham-yatra",
        title: "Himalayan Char Dham Circuit",
        religion: "Hinduism",
        religionSlug: "hinduism",
        icon: "🏔️",
        durationDays: 10,
        distanceKm: 1600,
        bestSeason: "May – June & Sept – Oct",
        difficulty: "Moderate to Challenging",
        startingHub: "Haridwar / Rishikesh",
        image: "https://s7ap1.scene7.com/is/image/incredibleindia/1-vaishno-devi-jammu-jk-attr-hero?qlt=82&ts=1726729280423",
        summary: "The sacred Uttarakhand mountain loop connecting Yamunotri, Gangotri, Kedarnath, and Badrinath along the Himalayan river valleys.",
        highlights: [
            "Traditional west-to-east route from Yamunotri to Badrinath.",
            "Mandatory Uttarakhand biometric e-Pass registration before departure.",
            "High-altitude shrines requiring acclimatization and weather-ready gear."
        ],
        stops: [
            { day: "Days 1–2", title: "Yamunotri", state: "Uttarakhand", note: "Source of the Yamuna River; trek from Janki Chatti.", lat: 31.014, lng: 78.460 },
            { day: "Days 3–4", title: "Gangotri", state: "Uttarakhand", note: "Sacred origin region of the Ganga in Uttarkashi district.", lat: 30.994, lng: 78.939 },
            { day: "Days 5–7", title: "Kedarnath", state: "Uttarakhand", note: "Highest Jyotirlinga (3,583 m); trek from Gaurikund or official heli shuttle.", lat: 30.735, lng: 79.066 },
            { day: "Days 8–10", title: "Badrinath", state: "Uttarakhand", note: "Badri Vishal temple, Tapt Kund hot spring, and Mana Village.", lat: 30.743, lng: 79.493 }
        ]
    },
    {
        slug: "buddhist-circuit",
        title: "Sacred Buddhist Circuit",
        religion: "Buddhism",
        religionSlug: "buddhism",
        icon: "☸️",
        durationDays: 7,
        distanceKm: 1350,
        bestSeason: "October – March",
        difficulty: "Easy",
        startingHub: "Varanasi / Patna",
        image: "https://tse4.mm.bing.net/th/id/OIP.V3VoasQhiiHbdx0WOhaK2AHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
        summary: "Walk the footsteps of the Buddha across places of enlightenment, first sermon, monastic learning, and Mahaparinirvana.",
        highlights: [
            "UNESCO World Heritage sites: Mahabodhi Temple, Nalanda Mahavihara, and Sanchi Stupa.",
            "Peaceful meditation courtyards and international monasteries.",
            "Smooth rail and highway links across Uttar Pradesh, Bihar, and Madhya Pradesh."
        ],
        stops: [
            { day: "Days 1–2", title: "Mahabodhi Temple, Bodh Gaya", state: "Bihar", note: "Site of the Buddha's enlightenment beneath the Bodhi Tree.", lat: 24.696, lng: 84.991 },
            { day: "Day 3", title: "Nalanda", state: "Bihar", note: "Ruins of the renowned ancient residential university.", lat: 25.135, lng: 85.443 },
            { day: "Days 4–5", title: "Sarnath", state: "Uttar Pradesh", note: "Dhamek Stupa where the Buddha delivered his first sermon.", lat: 25.381, lng: 83.021 },
            { day: "Day 6", title: "Kushinagar", state: "Uttar Pradesh", note: "Mahaparinirvana Temple and peaceful stupa gardens.", lat: 26.739, lng: 83.889 },
            { day: "Day 7", title: "Sanchi Stupa", state: "Madhya Pradesh", note: "Great Stupa commissioned by Emperor Ashoka (optional extension via Bhopal).", lat: 23.479, lng: 77.739 }
        ]
    },
    {
        slug: "sikh-takht-circuit",
        title: "Sikh Five Takhts & Heritage Trail",
        religion: "Sikhism",
        religionSlug: "sikhism",
        icon: "☬",
        durationDays: 9,
        distanceKm: 2800,
        bestSeason: "October – March",
        difficulty: "Easy to Moderate",
        startingHub: "Amritsar",
        image: "https://cdn.educba.com/academy/wp-content/uploads/2022/12/Tips.jpg",
        summary: "Journey to the spiritual heart of Sikhism and the Panj Takhts spanning Punjab, Bihar, and Maharashtra.",
        highlights: [
            "Experience Amrit Vela Kirtan and Guru Ka Langar at Sri Harmandir Sahib.",
            "Connects key centres of Sikh history, courage, and egalitarian service.",
            "Well-connected by dedicated express trains across Amritsar, Patna, and Nanded."
        ],
        stops: [
            { day: "Days 1–2", title: "Golden Temple (Harmandir Sahib)", state: "Punjab", note: "Includes Sri Akal Takht Sahib, the foremost Takht.", lat: 31.620, lng: 74.876 },
            { day: "Days 3–4", title: "Anandpur Sahib", state: "Punjab", note: "Takht Sri Kesgarh Sahib, birthplace of the Khalsa.", lat: 31.235, lng: 76.499 },
            { day: "Day 5", title: "Talwandi Sabo (Damdama Sahib)", state: "Punjab", note: "Takht Sri Damdama Sahib, seat of Sikh scholarship.", lat: 29.985, lng: 75.083 },
            { day: "Days 6–7", title: "Takht Sri Patna Sahib", state: "Bihar", note: "Birthplace of Sri Guru Gobind Singh Ji.", lat: 25.595, lng: 85.228 },
            { day: "Days 8–9", title: "Takht Sri Hazur Sahib", state: "Maharashtra", note: "Sacred Takht on the banks of the Godavari in Nanded.", lat: 19.152, lng: 77.319 }
        ]
    },
    {
        slug: "sufi-heritage-circuit",
        title: "Sufi & Islamic Heritage Circuit",
        religion: "Islam",
        religionSlug: "islam",
        icon: "☪️",
        durationDays: 6,
        distanceKm: 1850,
        bestSeason: "October – March",
        difficulty: "Easy",
        startingHub: "New Delhi",
        image: "https://www.tripsavvy.com/thmb/eRyYu4TvGU_0an3ZXpYVAU6xV70=/960x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-458883319-5ae032ba1d64040037f70a8e.jpg",
        summary: "Explore India's monumental mosques and beloved Sufi shrines celebrated for compassion, poetry, architecture, and Qawwali.",
        highlights: [
            "Thursday evening Qawwali experience at Hazrat Nizamuddin Dargah.",
            "Monumental Mughal sandstone and marble craftsmanship.",
            "Coastal serenity at Haji Ali Dargah in Mumbai."
        ],
        stops: [
            { day: "Day 1", title: "Jama Masjid", state: "Delhi", note: "Shah Jahan's grand courtyard mosque in Old Delhi.", lat: 28.650, lng: 77.233 },
            { day: "Day 2", title: "Hazrat Nizamuddin Dargah", state: "Delhi", note: "14th-century Chishti shrine famed for devotional Qawwali.", lat: 28.591, lng: 77.241 },
            { day: "Day 3", title: "Fatehpur Sikri (Dargah of Salim Chishti)", state: "Uttar Pradesh", note: "Exquisite white marble Sufi mausoleum near Agra.", lat: 27.094, lng: 77.667 },
            { day: "Days 4–5", title: "Ajmer Sharif Dargah", state: "Rajasthan", note: "Shrine of Khwaja Moinuddin Chishti in the Aravalli hills.", lat: 26.456, lng: 74.627 },
            { day: "Day 6", title: "Haji Ali Dargah", state: "Maharashtra", note: "Iconic Indo-Islamic shrine set on an islet in the Arabian Sea.", lat: 18.982, lng: 72.809 }
        ]
    },
    {
        slug: "jain-tirtha-circuit",
        title: "Jain Marble Tirtha Circuit",
        religion: "Jainism",
        religionSlug: "jainism",
        icon: "🌸",
        durationDays: 7,
        distanceKm: 1900,
        bestSeason: "November – February",
        difficulty: "Moderate",
        startingHub: "Ahmedabad / Udaipur",
        image: "https://img.freepik.com/premium-photo/panorama-sonagiri-jain-temples-complex-important-religious-pilgrimage-site-madhya-pradesh-state-india_163782-6962.jpg?w=740",
        summary: "Witness peerless carved marble sanctuaries and tranquil hilltop tirthas across Gujarat, Rajasthan, and Karnataka.",
        highlights: [
            "Hundreds of white marble temples atop Shatrunjaya Hill in Palitana.",
            "1,444 uniquely carved marble pillars at Ranakpur.",
            "Renowned pure vegetarian and Jain bhojanshala hospitality."
        ],
        stops: [
            { day: "Days 1–2", title: "Palitana", state: "Gujarat", note: "Sacred Shatrunjaya hill ascent with breathtaking sunrise views.", lat: 21.525, lng: 71.825 },
            { day: "Day 3", title: "Dilwara Temples (Mount Abu)", state: "Rajasthan", note: "Celebrated 11th–13th century marble ceiling carvings.", lat: 24.609, lng: 72.723 },
            { day: "Day 4", title: "Ranakpur", state: "Rajasthan", note: "Symmetrical Chaturmukha Adinatha temple in the Aravallis.", lat: 25.115, lng: 73.472 },
            { day: "Days 5–6", title: "Shravanabelagola", state: "Karnataka", note: "Monolithic Gommateshwara Bahubali statue on Vindhyagiri Hill.", lat: 12.857, lng: 76.487 },
            { day: "Day 7", title: "Sonagiri", state: "Madhya Pradesh", note: "Peaceful Digambar cluster of gleaming hilltop temples.", lat: 25.736, lng: 78.387 }
        ]
    },
    {
        slug: "christian-heritage-circuit",
        title: "Christian Heritage & Basilica Trail",
        religion: "Christianity",
        religionSlug: "christianity",
        icon: "✝️",
        durationDays: 6,
        distanceKm: 1650,
        bestSeason: "November – February",
        difficulty: "Easy",
        startingHub: "Goa / Chennai",
        image: "https://tse3.mm.bing.net/th/id/OIP.pXXjsO_oDTy8xDo-HbfVcAHaD4?rs=1&pid=ImgDetMain&o=7&rm=3",
        summary: "Discover India's two-millennium Christian heritage spanning UNESCO Goan basilicas, St. Thomas sites, and coastal Marian shrines.",
        highlights: [
            "UNESCO World Heritage Basilica of Bom Jesus in Old Goa.",
            "Ancient apostolic landmarks in Chennai.",
            "Multi-faith welcoming atmosphere at Velankanni Basilica."
        ],
        stops: [
            { day: "Days 1–2", title: "Basilica of Bom Jesus", state: "Goa", note: "Iconic Baroque church and historic Old Goa precinct.", lat: 15.500, lng: 73.911 },
            { day: "Day 3", title: "St. Thomas Mount", state: "Tamil Nadu", note: "Hilltop chapel overlooking Chennai tied to St. Thomas.", lat: 13.005, lng: 80.194 },
            { day: "Day 4", title: "San Thome Basilica", state: "Tamil Nadu", note: "Neo-Gothic coastal basilica in Mylapore, Chennai.", lat: 13.033, lng: 80.277 },
            { day: "Days 5–6", title: "Velankanni Church", state: "Tamil Nadu", note: "Basilica of Our Lady of Good Health on the Bay of Bengal.", lat: 10.680, lng: 79.845 }
        ]
    },
    {
        slug: "sacred-harmony-circuit",
        title: "Parsi, Jewish & Bahá'í Harmony Trail",
        religion: "Other Traditions",
        religionSlug: "other-traditions",
        icon: "🕊️",
        durationDays: 7,
        distanceKm: 2400,
        bestSeason: "October – March",
        difficulty: "Easy",
        startingHub: "New Delhi / Mumbai",
        image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop",
        summary: "Celebrate India's pluralistic heritage across the Bahá'í Lotus Temple, Parsi/Zoroastrian coastal towns, and historic Jewish synagogues.",
        highlights: [
            "Silent contemplation inside the lotus-shaped Bahá'í House of Worship.",
            "Architectural and cultural heritage of India's Jewish synagogues.",
            "Peaceful seaside Zoroastrian town of Udvada in Gujarat."
        ],
        stops: [
            { day: "Day 1", title: "Lotus Temple (Bahá'í House of Worship)", state: "Delhi", note: "Iconic marble sanctuary open to all faiths (closed Mondays).", lat: 28.553, lng: 77.258 },
            { day: "Days 2–3", title: "Magen David Synagogue, Kolkata", state: "West Bengal", note: "Grand 19th-century Italian Renaissance-style synagogue.", lat: 22.576, lng: 88.352 },
            { day: "Days 4–5", title: "Keneseth Eliyahoo Synagogue, Mumbai", state: "Maharashtra", note: "Restored turquoise heritage synagogue in Kala Ghoda.", lat: 18.928, lng: 72.831 },
            { day: "Day 6", title: "Iranshah Atash Behram, Udvada", state: "Gujarat", note: "Revered Zoroastrian town (outer heritage appreciation for non-Zoroastrians).", lat: 20.491, lng: 72.885 },
            { day: "Day 7", title: "Paradesi Synagogue, Kochi", state: "Kerala", note: "Oldest active synagogue in the Commonwealth (est. 1568).", lat: 9.957, lng: 76.259 }
        ]
    }
];

function getCircuitBySlug(slug) {
    if (!slug) return null;
    return CIRCUITS.find(c => c.slug === String(slug).toLowerCase().trim()) || null;
}

module.exports = {
    CIRCUITS,
    getCircuitBySlug
};

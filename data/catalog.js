// data/catalog.js
// Unified, deduplicated, enriched multi-religion sacred destination catalog.
// Cleans init/data.js, fixes broken/mislabelled images, adds missing flagship sites
// across all 7 traditions (Hinduism, Islam, Sikhism, Christianity, Buddhism, Jainism, Other Traditions),
// and enriches state, city, region, coordinates, slugs, history, significance, etiquette, and circuits.

const { RELIGIONS, getReligionByName } = require("./religions");
const { ADDITIONAL_PLACES } = require("./additions");
const { EXPANSION_500 } = require("./expansion500");
const { BALANCE_EXPANSION } = require("./balanceExpansion");

const FALLBACK_IMAGES = {
    Hinduism: "https://s7ap1.scene7.com/is/image/incredibleindia/1-vaishno-devi-jammu-jk-attr-hero?qlt=82&ts=1726729280423",
    Islam: "https://www.tripsavvy.com/thmb/eRyYu4TvGU_0an3ZXpYVAU6xV70=/960x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-458883319-5ae032ba1d64040037f70a8e.jpg",
    Sikhism: "https://cdn.educba.com/academy/wp-content/uploads/2022/12/Tips.jpg",
    Christianity: "https://tse3.mm.bing.net/th/id/OIP.pXXjsO_oDTy8xDo-HbfVcAHaD4?rs=1&pid=ImgDetMain&o=7&rm=3",
    Buddhism: "https://tse4.mm.bing.net/th/id/OIP.V3VoasQhiiHbdx0WOhaK2AHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
    Jainism: "https://img.freepik.com/premium-photo/panorama-sonagiri-jain-temples-complex-important-religious-pilgrimage-site-madhya-pradesh-state-india_163782-6962.jpg?w=740",
    "Zoroastrianism (Parsi)": "https://images.unsplash.com/photo-1595658658481-d53d3f999875?q=80&w=1200&auto=format&fit=crop",
    Judaism: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop",
    "Bahá'í Faith": "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop",
    "Interfaith & Universal": "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop"
};

function slugify(str) {
    return String(str || "")
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/['’‘`]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 80);
}

const INDIAN_STATES = [
    "Jammu & Kashmir", "Ladakh", "Himachal Pradesh", "Uttarakhand", "Punjab",
    "Haryana", "Delhi", "Rajasthan", "Uttar Pradesh", "Bihar", "Jharkhand",
    "West Bengal", "Sikkim", "Assam", "Arunachal Pradesh", "Meghalaya",
    "Manipur", "Nagaland", "Tripura", "Mizoram", "Odisha", "Chhattisgarh",
    "Madhya Pradesh", "Gujarat", "Maharashtra", "Goa", "Telangana",
    "Andhra Pradesh", "Karnataka", "Kerala", "Tamil Nadu", "Puducherry"
];

const STATE_REGION = {
    "Jammu & Kashmir": "North", "Ladakh": "North", "Himachal Pradesh": "North",
    "Uttarakhand": "North", "Punjab": "North", "Haryana": "North",
    "Delhi": "North", "Uttar Pradesh": "North", "Rajasthan": "West",
    "Gujarat": "West", "Maharashtra": "West", "Goa": "West",
    "Madhya Pradesh": "Central", "Chhattisgarh": "Central",
    "Bihar": "East", "Jharkhand": "East", "West Bengal": "East", "Odisha": "East",
    "Sikkim": "Northeast", "Assam": "Northeast", "Arunachal Pradesh": "Northeast",
    "Meghalaya": "Northeast", "Manipur": "Northeast", "Nagaland": "Northeast",
    "Tripura": "Northeast", "Mizoram": "Northeast",
    "Telangana": "South", "Andhra Pradesh": "South", "Karnataka": "South",
    "Kerala": "South", "Tamil Nadu": "South", "Puducherry": "South"
};

const STATE_CENTERS = {
    "Jammu & Kashmir": [33.7782, 76.5762],
    "Ladakh": [34.1526, 77.5771],
    "Himachal Pradesh": [31.1048, 77.1734],
    "Uttarakhand": [30.0668, 79.0193],
    "Punjab": [31.1471, 75.3412],
    "Haryana": [29.0588, 76.0856],
    "Delhi": [28.6139, 77.2090],
    "Rajasthan": [27.0238, 74.2179],
    "Uttar Pradesh": [26.8467, 80.9462],
    "Bihar": [25.0961, 85.3131],
    "Jharkhand": [23.6102, 85.2799],
    "West Bengal": [22.9868, 87.8550],
    "Sikkim": [27.5330, 88.5122],
    "Assam": [26.2006, 92.9376],
    "Arunachal Pradesh": [28.2180, 94.7278],
    "Meghalaya": [25.4670, 91.3662],
    "Manipur": [24.6637, 93.9063],
    "Nagaland": [26.1584, 94.5624],
    "Tripura": [23.9408, 91.9882],
    "Mizoram": [23.1645, 92.9376],
    "Odisha": [20.9517, 85.0985],
    "Chhattisgarh": [21.2787, 81.8661],
    "Madhya Pradesh": [22.9734, 78.6569],
    "Gujarat": [22.2587, 71.1924],
    "Maharashtra": [19.7515, 75.7139],
    "Goa": [15.4909, 73.8278],
    "Telangana": [17.8495, 79.1151],
    "Andhra Pradesh": [15.9129, 79.7400],
    "Karnataka": [15.3173, 75.7139],
    "Kerala": [10.8505, 76.2711],
    "Tamil Nadu": [11.1271, 78.6569],
    "Puducherry": [11.9416, 79.8083],
    "India": [22.5937, 78.9629]
};

// Accurate coordinates & metadata for flagship and well-known sites
const KNOWN_SITE_META = {
    "vaishno devi": { state: "Jammu & Kashmir", city: "Katra", lat: 33.0308, lng: 74.9490, featured: true, airport: "Jammu Airport (50 km)" },
    "golden temple (harmandir sahib)": { state: "Punjab", city: "Amritsar", lat: 31.6200, lng: 74.8765, religion: "Sikhism", featured: true, circuits: ["sikh-takht-circuit"], airport: "Sri Guru Ram Dass Jee Intl Airport (13 km)" },
    "ajmer sharif dargah": { state: "Rajasthan", city: "Ajmer", lat: 26.4562, lng: 74.6275, religion: "Islam", featured: true, circuits: ["sufi-heritage-circuit"], airport: "Kishangarh Airport (27 km)" },
    "hazratbal shrine": { state: "Jammu & Kashmir", city: "Srinagar", lat: 34.1297, lng: 74.8427, religion: "Islam", featured: false, circuits: ["sufi-heritage-circuit"], airport: "Srinagar Intl Airport (18 km)" },
    "jama masjid": { state: "Delhi", city: "Old Delhi", lat: 28.6507, lng: 77.2334, religion: "Islam", featured: true, circuits: ["sufi-heritage-circuit"], airport: "Indira Gandhi Intl Airport (18 km)" },
    "haji ali dargah": { state: "Maharashtra", city: "Mumbai", lat: 18.9827, lng: 72.8090, religion: "Islam", featured: true, circuits: ["sufi-heritage-circuit"], airport: "Chhatrapati Shivaji Maharaj Intl Airport (18 km)" },
    "hazrat nizamuddin dargah": { state: "Delhi", city: "New Delhi", lat: 28.5912, lng: 77.2419, religion: "Islam", featured: true, circuits: ["sufi-heritage-circuit"], airport: "Indira Gandhi Intl Airport (16 km)" },
    "kedarnath": { state: "Uttarakhand", city: "Rudraprayag", lat: 30.7352, lng: 79.0669, religion: "Hinduism", featured: true, circuits: ["char-dham-yatra"], airport: "Jolly Grant Airport, Dehradun (238 km)" },
    "badrinath": { state: "Uttarakhand", city: "Chamoli", lat: 30.7433, lng: 79.4938, religion: "Hinduism", featured: true, circuits: ["char-dham-yatra"], airport: "Jolly Grant Airport, Dehradun (315 km)" },
    "varanasi (kashi)": { state: "Uttar Pradesh", city: "Varanasi", lat: 25.3109, lng: 83.0107, religion: "Hinduism", featured: true, airport: "Lal Bahadur Shastri Airport (25 km)" },
    "tirupati (sri venkateswara temple)": { state: "Andhra Pradesh", city: "Tirupati", lat: 13.6833, lng: 79.3472, religion: "Hinduism", featured: true, airport: "Tirupati Airport (16 km)" },
    "dwarka": { state: "Gujarat", city: "Dwarka", lat: 22.2376, lng: 68.9674, religion: "Hinduism", featured: true, airport: "Jamnagar Airport (130 km)" },
    "puri jagannath temple": { state: "Odisha", city: "Puri", lat: 19.8049, lng: 85.8179, religion: "Hinduism", featured: true, airport: "Biju Patnaik Airport, Bhubaneswar (60 km)" },
    "anandpur sahib": { state: "Punjab", city: "Anandpur Sahib", lat: 31.2356, lng: 76.4991, religion: "Sikhism", featured: true, circuits: ["sikh-takht-circuit"], airport: "Chandigarh Airport (90 km)" },
    "takht sri patna sahib": { state: "Bihar", city: "Patna", lat: 25.5955, lng: 85.2287, religion: "Sikhism", featured: true, circuits: ["sikh-takht-circuit"], airport: "Jay Prakash Narayan Airport (15 km)" },
    "hemkund sahib": { state: "Uttarakhand", city: "Chamoli", lat: 30.7000, lng: 79.6150, religion: "Sikhism", featured: true, airport: "Jolly Grant Airport, Dehradun (290 km)" },
    "basilica of bom jesus": { state: "Goa", city: "Old Goa", lat: 15.5009, lng: 73.9116, religion: "Christianity", featured: true, circuits: ["christian-heritage-circuit"], airport: "Dabolim Airport (28 km)" },
    "velankanni church": { state: "Tamil Nadu", city: "Velankanni", lat: 10.6806, lng: 79.8453, religion: "Christianity", featured: true, circuits: ["christian-heritage-circuit"], airport: "Tiruchirappalli Airport (150 km)" },
    "st. thomas mount": { state: "Tamil Nadu", city: "Chennai", lat: 13.0052, lng: 80.1945, religion: "Christianity", featured: true, circuits: ["christian-heritage-circuit"], airport: "Chennai Intl Airport (6 km)" },
    "sacred heart cathedral": { state: "Delhi", city: "New Delhi", lat: 28.6289, lng: 77.2065, religion: "Christianity", featured: false, airport: "Indira Gandhi Intl Airport (16 km)" },
    "mahabodhi temple, bodh gaya": { state: "Bihar", city: "Bodh Gaya", lat: 24.6961, lng: 84.9912, religion: "Buddhism", featured: true, circuits: ["buddhist-circuit"], airport: "Gaya Intl Airport (12 km)" },
    "sarnath": { state: "Uttar Pradesh", city: "Varanasi", lat: 25.3811, lng: 83.0214, religion: "Buddhism", featured: true, circuits: ["buddhist-circuit"], airport: "Lal Bahadur Shastri Airport (24 km)" },
    "kushinagar": { state: "Uttar Pradesh", city: "Kushinagar", lat: 26.7398, lng: 83.8891, religion: "Buddhism", featured: true, circuits: ["buddhist-circuit"], airport: "Gorakhpur Airport (48 km)" },
    "sanchi stupa": { state: "Madhya Pradesh", city: "Sanchi", lat: 23.4793, lng: 77.7397, religion: "Buddhism", featured: true, circuits: ["buddhist-circuit"], airport: "Raja Bhoj Airport, Bhopal (55 km)" },
    "nalanda": { state: "Bihar", city: "Nalanda", lat: 25.1357, lng: 85.4439, religion: "Buddhism", featured: true, circuits: ["buddhist-circuit"], airport: "Gaya Intl Airport (75 km)" },
    "palitana": { state: "Gujarat", city: "Palitana", lat: 21.5250, lng: 71.8250, religion: "Jainism", featured: true, circuits: ["jain-tirtha-circuit"], airport: "Bhavnagar Airport (55 km)" },
    "ranakpur": { state: "Rajasthan", city: "Pali", lat: 25.1157, lng: 73.4728, religion: "Jainism", featured: true, circuits: ["jain-tirtha-circuit"], airport: "Udaipur Airport (95 km)" },
    "mount abu": { state: "Rajasthan", city: "Mount Abu", lat: 24.6094, lng: 72.7231, religion: "Jainism", featured: false, circuits: ["jain-tirtha-circuit"], airport: "Udaipur Airport (175 km)" },
    "shravanabelagola": { state: "Karnataka", city: "Hassan", lat: 12.8576, lng: 76.4876, religion: "Jainism", featured: true, circuits: ["jain-tirtha-circuit"], airport: "Bengaluru Airport (160 km)" },
    "sonagiri": { state: "Madhya Pradesh", city: "Datia", lat: 25.7366, lng: 78.3879, religion: "Jainism", featured: false, circuits: ["jain-tirtha-circuit"], airport: "Gwalior Airport (65 km)" },
    "hastinapur": { state: "Uttar Pradesh", city: "Meerut", lat: 29.1707, lng: 78.0205, religion: "Jainism", featured: false, airport: "Indira Gandhi Intl Airport (115 km)" },
    "hemis monastery": { state: "Ladakh", city: "Leh", lat: 33.9130, lng: 77.7058, religion: "Buddhism", featured: false, airport: "Kushok Bakula Rimpochee Airport (45 km)" },
    "somnath": { state: "Gujarat", city: "Veraval", lat: 20.8880, lng: 70.4012, religion: "Hinduism", featured: false, airport: "Diu Airport (85 km)" },
    "mahakaleshwar": { state: "Madhya Pradesh", city: "Ujjain", lat: 23.1828, lng: 75.7682, religion: "Hinduism", featured: false, airport: "Devi Ahilya Bai Airport, Indore (55 km)" },
    "omkareshwar jyotirlinga": { state: "Madhya Pradesh", city: "Khandwa", lat: 22.2456, lng: 76.1511, religion: "Hinduism", featured: false, airport: "Indore Airport (80 km)" },
    "fatehpur sikri (dargah of salim chishti)": { state: "Uttar Pradesh", city: "Agra", lat: 27.0945, lng: 77.6679, religion: "Islam", featured: false, circuits: ["sufi-heritage-circuit"] },
    "yamunotri": { state: "Uttarakhand", city: "Uttarkashi", lat: 31.0140, lng: 78.4600, religion: "Hinduism", circuits: ["char-dham-yatra"] },
    "gangotri": { state: "Uttarakhand", city: "Uttarkashi", lat: 30.9949, lng: 78.9398, religion: "Hinduism", circuits: ["char-dham-yatra"] }
};

// Confirmed dead / 404 / 400 / 403 external URLs mapped safely to verified working images
const BROKEN_IMAGE_URLS = new Set([
    "https://media.istockphoto.com/photos/ancient-spiritual-place-picture-id963375220?k=6&m=963375220&s=612x612&w=0&h=XoNWN46l63E68HFI8IByKcOFuX7Q8zJV3elF_3BWo74=",
    "https://images.unsplash.com/photo-1621427642468-0b6a8b8911d2?q=80&w=1200&auto=format&fit=crop",
    "https://www.gosahin.com/go/p/f/1541703246_Raghunath-temple-jammu3.jpg",
    "https://tse3.mm.bing.net/th/id/OIP.oOKzNhb-zdlVmRIEy9MTUAHaEH?rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://th.bing.com/th/id/R.8f415d3a958786526e1b37b7905c936d?rik=OM9KQj8L%2fzObiw&riu=http%3a%2f%2fppcdn.500px.org%2f44293812%2fd3f98f3be241b9998fbbc3a4193c0e616e6269ea%2f2048.jpg&ehk=j4SLqXKdAYKC%2f9j5yQWHD4TDgYVnaYar6NI8v6MJVZ4%3d&risl=&pid=ImgRaw&r=0",
    "https://hellohyderabad.org/wp-content/uploads/2025/04/Darbar-Saheb-of-Gurudwara-Barambala.jpg",
    "https://www.hindujagruti.org/hindi/wp-content/uploads/sites/2/2022/12/sammed_shikhar.jpg",
    "https://www.worldgurudwaras.com/wp-content/uploads/2013/05/gnss-ranchi-4.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/8/8f/Gurudwara_Nirmal_Kutiya_Nagpur.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/4/4f/Gurudwara_Nanakwadi_Pune.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/3/3d/Ranakpur_Jain_Temple.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/9/9f/Rasulabad_Dargah_Chhattisgarh.jpg",
    "https://myoksha.com/wp-content/uploads/2016/06/Shravanabelagola-705x472.jpg",
    "https://peopleplaces.in/wp-content/uploads/2022/11/Moodabidri-Karnataka-Top-8-Historic-Places-To-Visit-1024x536.jpg"
]);

// Recovered authentic original photos from sibling project pilgrim folder
const LEGACY_IMAGE_MAP = {
    "west/wimage copy 7.png": "/photo/legacy/gir-temples.png",
    "central/cimage.png": "/photo/legacy/omkareshwar.png",
    "central/cimage copy.png": "/photo/legacy/maheshwar.png",
    "central/cimage copy 2.png": "/photo/legacy/kanha-temples.png",
    "central/cimage copy 3.png": "/photo/legacy/khajuraho.png",
    "central/cimage copy 4.png": "/photo/legacy/bhopal-temples.png",
    "central/cimage copy 5.png": "/photo/legacy/jabalpur-temples.png",
    "central/cimage copy 6.png": "/photo/legacy/sanchi-stupa.png",
    "central/cimage copy 7.png": "/photo/legacy/vidisha-temples.png",
    "central/cimage copy 8.png": "/photo/legacy/orchha-temples.png",
    "central/cimage copy 9.png": "/photo/legacy/balaghat-temples.png"
};

function detectCategory(item, religion) {
    const t = `${item.title || ""} ${item.description || ""}`.toLowerCase();
    if (t.includes("jyotirlinga") || t.includes("kedarnath") || t.includes("somnath") || t.includes("mahakaleshwar") || t.includes("rameswaram") || t.includes("omkareshwar")) return "Jyotirlinga / Dham";
    if (religion === "Islam") {
        if (t.includes("dargah") || t.includes("sufi") || t.includes("khanqah") || t.includes("shrine") || t.includes("hazratbal")) return "Dargah / Sufi Shrine";
        return "Mosque / Masjid";
    }
    if (religion === "Sikhism") {
        if (t.includes("takht")) return "Sikh Takht";
        return "Gurdwara";
    }
    if (religion === "Christianity") {
        if (t.includes("basilica")) return "Basilica";
        if (t.includes("cathedral")) return "Cathedral";
        return "Church / Shrine";
    }
    if (religion === "Buddhism") {
        if (t.includes("stupa")) return "Stupa";
        if (t.includes("monastery") || t.includes("gompa") || t.includes("vihar")) return "Monastery / Vihara";
        return "Buddhist Heritage";
    }
    if (religion === "Jainism") return "Jain Tirtha";
    if (religion === "Judaism") return "Synagogue";
    if (religion === "Zoroastrianism (Parsi)") return "Fire Temple / Parsi Heritage";
    if (religion === "Bahá'í Faith") return "Bahá'í Sanctuary / Centre";
    if (religion === "Interfaith & Universal") return "Interfaith Sanctuary";
    return "Temple / Dham";
}

function getStateCounts(listings = CATALOG) {
    const map = {};
    for (const item of listings) {
        const st = item.state || "India";
        map[st] = (map[st] || 0) + 1;
    }
    return Object.entries(map)
        .map(([state, count]) => ({ state, count }))
        .sort((a, b) => b.count - a.count || a.state.localeCompare(b.state));
}

function getCategoryCounts(listings = CATALOG) {
    const map = {};
    for (const item of listings) {
        const cat = item.category || detectCategory(item, item.religion);
        map[cat] = (map[cat] || 0) + 1;
    }
    return Object.entries(map)
        .map(([category, count]) => ({ category, count }))
        .sort((a, b) => b.count - a.count || a.category.localeCompare(b.category));
}

// Curated flagship additions that were missing from init/data.js
const FLAGSHIP_ADDITIONS = [
    // Recovered unique sites from sibling project pilgrim HTML files
    {
        title: "Hazrat Tawakkal Mastan Dargah",
        religion: "Islam",
        subTradition: "Sufi Shrine",
        state: "Karnataka",
        city: "Bengaluru",
        region: "South",
        description: "Historic and revered Sufi shrine in Cottonpet, Bengaluru, visited by devotees of all communities.",
        bestTimeToVisit: "October to March",
        visitingTime: "Check local shrine timings before visiting",
        railwayStation: "KSR Bengaluru City Junction (2 km)",
        airport: "Kempegowda Intl Airport (35 km)",
        location: "https://maps.google.com/?q=Hazrat+Tawakkal+Mastan+Dargah+Bengaluru",
        image: FALLBACK_IMAGES.Islam
    },
    {
        title: "Sher Khan Dargah",
        religion: "Islam",
        subTradition: "Sufi Shrine",
        state: "Madhya Pradesh",
        city: "Madhya Pradesh",
        region: "Central",
        description: "Historic Muslim shrine in Madhya Pradesh noted in regional pilgrimage heritage records.",
        bestTimeToVisit: "October to March",
        visitingTime: "Check local shrine timings before visiting",
        location: "https://maps.google.com/?q=Sher+Khan+Dargah+Madhya+Pradesh",
        image: FALLBACK_IMAGES.Islam
    },
    {
        title: "Gurudwara Assam",
        religion: "Sikhism",
        state: "Assam",
        city: "Assam",
        region: "Northeast",
        description: "Regional Sikh gurdwara serving the spiritual and community heritage of Assam.",
        bestTimeToVisit: "October to April",
        visitingTime: "Check local gurdwara timings before visiting",
        location: "https://maps.google.com/?q=Gurudwara+Assam+India",
        image: FALLBACK_IMAGES.Sikhism
    },
    {
        title: "Ayodhya (Shri Ram Janmabhoomi)",
        religion: "Hinduism",
        state: "Uttar Pradesh",
        city: "Ayodhya",
        region: "North",
        description: "Revered city on the Sarayu River, home to the Shri Ram Janmabhoomi Mandir, Hanuman Garhi, and historic illuminated ghats.",
        history: "Ayodhya has been celebrated in Indian epic literature and classical records for centuries as the capital of Kosala and birthplace of Shri Ram. In January 2024, the grand Nagara-style Shri Ram Janmabhoomi Mandir was consecrated in a revitalized temple precinct.",
        significance: "One of the seven sacred cities (Sapta Puri) in Hindu tradition, drawing devotees year-round and glowing brightly during Diwali and Deepotsav.",
        visitorGuidance: "Carry government photo ID and deposit electronics/bags at free locker counters before entry. Morning and evening Aarti passes are booked via the official Shri Ram Janmabhoomi Teerth Kshetra portal.",
        bestTimeToVisit: "October to March",
        visitingTime: "6:30 AM to 9:30 PM (check official Aarti slots)",
        railwayStation: "Ayodhya Dham Junction (2 km)",
        busStand: "Ayodhya Bus Stand (1.5 km)",
        airport: "Maharishi Valmiki Intl Airport, Ayodhya (10 km)",
        nearbyAttractions: "Hanuman Garhi, Kanak Bhawan, Ram Ki Paidi, Nageshwarnath Temple",
        location: "https://maps.google.com/?q=Ram+Janmabhoomi+Ayodhya",
        wikipedia: "https://en.wikipedia.org/wiki/Ram_Janmabhoomi",
        coordinates: { lat: 26.7956, lng: 82.1944 },
        distance: 630,
        featured: true,
        image: "https://images.unsplash.com/photo-1706186839147-0d708602587b?q=80&w=1200&auto=format&fit=crop"
    },
    {
        title: "Rameswaram (Ramanathaswamy Temple)",
        religion: "Hinduism",
        state: "Tamil Nadu",
        city: "Rameswaram",
        region: "South",
        description: "Historic island Jyotirlinga and Char Dham shrine famed for its monumental pillared corridors and 22 sacred theertham wells.",
        history: "Located on Pamban Island, the temple's iconic Dravidian gopurams and the longest temple corridor in India were expanded over centuries by the Pandya and Sethupathi rulers.",
        significance: "Unique among India's sacred sites as both a Char Dham pilgrimage destination and one of the twelve Jyotirlingas of Lord Shiva.",
        visitorGuidance: "Modest traditional attire is encouraged; wear clothes suitable for drying quickly if taking the sacred theertham well bath. Electronic devices are restricted inside the sanctum.",
        bestTimeToVisit: "October to April",
        visitingTime: "5:00 AM to 1:00 PM & 3:00 PM to 9:00 PM",
        railwayStation: "Rameswaram Railway Station (2 km)",
        busStand: "Rameswaram Bus Stand (3 km)",
        airport: "Madurai Airport (175 km)",
        nearbyAttractions: "Pamban Bridge, Dhanushkodi, Agni Theertham, Dr. APJ Abdul Kalam Memorial",
        location: "https://maps.google.com/?q=Ramanathaswamy+Temple+Rameswaram",
        wikipedia: "https://en.wikipedia.org/wiki/Ramanathaswamy_Temple",
        coordinates: { lat: 9.2881, lng: 79.3174 },
        distance: 1700,
        featured: true,
        image: "https://images.unsplash.com/photo-1621427642468-0b6a8b8911d2?q=80&w=1200&auto=format&fit=crop"
    },
    {
        title: "Hazrat Nizamuddin Dargah",
        religion: "Islam",
        subTradition: "Sufi (Chishti Order)",
        state: "Delhi",
        city: "New Delhi",
        region: "North",
        description: "Beloved 14th-century Sufi shrine of Khwaja Nizamuddin Auliya, renowned for spiritual serenity and devotional Thursday Qawwali.",
        history: "Established in the Nizamuddin West precinct of Delhi, the complex houses the marble mausoleum of Sufi saint Hazrat Nizamuddin Auliya alongside the tomb of poet Amir Khusrau.",
        significance: "An enduring symbol of interfaith love and compassion in Delhi, welcoming visitors from every religion to pray, reflect, and listen to Sufi music.",
        visitorGuidance: "Cover your head and dress modestly; leave footwear at designated stalls outside the lanes. Expect joyful crowds during Thursday evening Qawwali sessions.",
        bestTimeToVisit: "October to March",
        visitingTime: "5:00 AM to 10:30 PM",
        railwayStation: "Hazrat Nizamuddin Railway Station (2 km)",
        busStand: "Nizamuddin Bus Stop (0.6 km)",
        airport: "Indira Gandhi Intl Airport (16 km)",
        nearbyAttractions: "Humayun's Tomb, Sunder Nursery, Khan Market, Lodhi Garden",
        location: "https://maps.google.com/?q=Hazrat+Nizamuddin+Dargah+New+Delhi",
        wikipedia: "https://en.wikipedia.org/wiki/Nizamuddin_Dargah",
        coordinates: { lat: 28.5912, lng: 77.2419 },
        distance: 10,
        featured: true,
        circuits: ["sufi-heritage-circuit"],
        image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop"
    },
    {
        title: "Takht Sri Hazur Sahib",
        religion: "Sikhism",
        state: "Maharashtra",
        city: "Nanded",
        region: "West",
        description: "One of the five Panj Takhts of Sikhism on the banks of the Godavari River in Nanded, Maharashtra.",
        history: "Built at the sacred site where Sri Guru Gobind Singh Ji spent his final earthly days and bestowed eternal Guruship upon the Sri Guru Granth Sahib Ji in 1708.",
        significance: "A central seat of Sikh spiritual and temporal authority, renowned for its marble architecture, golden domes, and daily heritage rituals.",
        visitorGuidance: "Cover your head at all times, remove footwear at the Joda Ghar, and avoid any intoxicants. Clean Sarai accommodations are operated by the Takht management.",
        bestTimeToVisit: "October to March",
        visitingTime: "4:00 AM to 9:30 PM",
        railwayStation: "Hazur Sahib Nanded Railway Station (2 km)",
        busStand: "Nanded Bus Stand (2.5 km)",
        airport: "Shri Guru Gobind Singh Ji Airport, Nanded (7 km)",
        nearbyAttractions: "Gobind Bagh, Banda Bahadur Ghat, Nanded Fort, Gurdwara Nagina Ghat",
        location: "https://maps.google.com/?q=Takht+Sri+Hazur+Sahib+Nanded",
        wikipedia: "https://en.wikipedia.org/wiki/Takht_Sri_Hazur_Sahib",
        coordinates: { lat: 19.1528, lng: 77.3198 },
        distance: 1150,
        featured: true,
        circuits: ["sikh-takht-circuit"],
        image: "https://cdn.educba.com/academy/wp-content/uploads/2022/12/Tips.jpg"
    },
    {
        title: "Takht Sri Damdama Sahib",
        religion: "Sikhism",
        state: "Punjab",
        city: "Talwandi Sabo",
        region: "North",
        description: "The fifth Sikh Takht, honoured as the seat of Sikh learning where the final recension of Guru Granth Sahib Ji was compiled.",
        history: "Located near Bathinda, Punjab, this historic complex marks where Sri Guru Gobind Singh Ji prepared the complete authoritative volume of the Sikh scripture in 1705–1706.",
        significance: "Historically known as 'Guru Ki Kashi' for its scholarship, calligraphy, and spiritual education.",
        visitorGuidance: "Head covering required throughout the complex; enjoy the serene courtyard and selfless Guru Ka Langar served daily.",
        bestTimeToVisit: "October to March",
        visitingTime: "4:00 AM to 9:00 PM",
        railwayStation: "Bathinda Junction (28 km)",
        busStand: "Talwandi Sabo Bus Stand (1 km)",
        airport: "Bathinda Airport (48 km)",
        nearbyAttractions: "Gurdwara Likhansar Sahib, Gurdwara Baba Deep Singh Ji",
        location: "https://maps.google.com/?q=Takht+Sri+Damdama+Sahib+Talwandi+Sabo",
        wikipedia: "https://en.wikipedia.org/wiki/Takht_Sri_Damdama_Sahib",
        coordinates: { lat: 29.9854, lng: 75.0837 },
        distance: 320,
        featured: false,
        circuits: ["sikh-takht-circuit"],
        image: "https://cdn.educba.com/academy/wp-content/uploads/2022/12/Tips.jpg"
    },
    {
        title: "San Thome Basilica",
        religion: "Christianity",
        state: "Tamil Nadu",
        city: "Chennai",
        region: "South",
        description: "Striking white neo-Gothic minor basilica in Mylapore, Chennai, traditionally marking the tomb of St. Thomas the Apostle.",
        history: "First built by Portuguese explorers in the 16th century and rebuilt in Gothic Revival style in 1893, the basilica features luminous stained-glass windows and an adjacent museum.",
        significance: "One of only three churches in the world recognized over the traditional tomb of one of the twelve Apostles of Jesus.",
        visitorGuidance: "Silence is requested inside the sanctuary and underground tomb chapel. Modest attire recommended.",
        bestTimeToVisit: "November to February",
        visitingTime: "6:00 AM to 8:00 PM",
        railwayStation: "Chennai Central (8 km) / Thirumayilai MRTS (1.5 km)",
        busStand: "Santhome Bus Stop (0.2 km)",
        airport: "Chennai Intl Airport (14 km)",
        nearbyAttractions: "Marina Beach, Kapaleeshwarar Temple, St. Thomas Mount",
        location: "https://maps.google.com/?q=San+Thome+Basilica+Chennai",
        wikipedia: "https://en.wikipedia.org/wiki/San_Thome_Basilica",
        coordinates: { lat: 13.0338, lng: 80.2775 },
        distance: 1750,
        featured: true,
        circuits: ["christian-heritage-circuit"],
        image: "https://tse3.mm.bing.net/th/id/OIP.pXXjsO_oDTy8xDo-HbfVcAHaD4?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        title: "Dilwara Temples (Mount Abu)",
        religion: "Jainism",
        state: "Rajasthan",
        city: "Mount Abu",
        region: "West",
        description: "World-renowned 11th–13th century white marble Jain temples celebrated for lace-like carved ceilings and serene geometry.",
        history: "Constructed by Vastupala, Tejpala, and Vimal Shah between the 11th and 13th centuries, the five shrines stand amid the cool Aravalli hills of Sirohi district.",
        significance: "Widely regarded as an apex of Indian stone-carving craftsmanship and a deeply revered pilgrimage complex for Shvetambara Jains.",
        visitorGuidance: "Open to general visitors typically from 12:00 PM to 5:00 PM (morning hours reserved for Jain worship). Photography, leather items, and mobile phones are strictly prohibited inside.",
        bestTimeToVisit: "October to March",
        visitingTime: "12:00 PM to 5:00 PM (general visitors); 6:00 AM to 12:00 PM (puja)",
        railwayStation: "Abu Road Railway Station (28 km)",
        busStand: "Mount Abu Bus Stand (3 km)",
        airport: "Maharana Pratap Airport, Udaipur (175 km)",
        nearbyAttractions: "Nakki Lake, Guru Shikhar, Toad Rock, Peace Park",
        location: "https://maps.google.com/?q=Dilwara+Temples+Mount+Abu",
        wikipedia: "https://en.wikipedia.org/wiki/Dilwara_Temples",
        coordinates: { lat: 24.6094, lng: 72.7231 },
        distance: 760,
        featured: true,
        circuits: ["jain-tirtha-circuit"],
        image: "https://img.freepik.com/premium-photo/panorama-sonagiri-jain-temples-complex-important-religious-pilgrimage-site-madhya-pradesh-state-india_163782-6962.jpg?w=740"
    },
    {
        title: "Lotus Temple (Bahá'í House of Worship)",
        religion: "Bahá'í Faith",
        subTradition: "Bahá'í House of Worship",
        state: "Delhi",
        city: "New Delhi",
        region: "North",
        description: "Iconic 27-petal white marble Bahá'í House of Worship welcoming people of every religion, background, and nation in silent prayer.",
        history: "Completed in 1986 and designed by architect Fariborz Sahba, the Lotus Temple is surrounded by nine reflecting pools and landscaped gardens in South Delhi.",
        significance: "An internationally acclaimed symbol of unity, peace, and the oneness of humanity — no idols, clergy, or rituals restrict who may sit in quiet reflection.",
        visitorGuidance: "Closed on Mondays. Remove shoes before entering, keep phones switched off, and maintain complete silence inside the main prayer hall. No photography inside the sanctum.",
        bestTimeToVisit: "October to March",
        visitingTime: "8:30 AM to 5:00 PM (Tuesday to Sunday; closed Mondays)",
        railwayStation: "Hazrat Nizamuddin (6 km) / Kalkaji Mandir Metro (0.7 km)",
        busStand: "Nehru Place Bus Terminal (1 km)",
        airport: "Indira Gandhi Intl Airport (18 km)",
        nearbyAttractions: "ISKCON Temple East of Kailash, Kalkaji Mandir, Humayun's Tomb",
        location: "https://maps.google.com/?q=Lotus+Temple+New+Delhi",
        wikipedia: "https://en.wikipedia.org/wiki/Lotus_Temple",
        coordinates: { lat: 28.5535, lng: 77.2588 },
        distance: 15,
        featured: true,
        circuits: ["sacred-harmony-circuit"],
        image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop"
    },
    {
        title: "Paradesi Synagogue, Kochi",
        religion: "Judaism",
        subTradition: "Cochin Jewish Heritage",
        state: "Kerala",
        city: "Kochi",
        region: "South",
        description: "Historic 1568 Jewish synagogue in Mattancherry, famed for hand-painted porcelain tiles, Belgian chandeliers, and heritage scrolls.",
        history: "Built by the Malabar/Paradesi Jewish community under the patronage of the Raja of Kochi, it stands in the heart of Jew Town alongside spice warehouses and heritage homes.",
        significance: "The oldest active synagogue in the Commonwealth of Nations and a treasured witness to centuries of religious harmony on Kerala's coast.",
        visitorGuidance: "Closed Fridays, Saturdays (Sabbath), and Jewish holidays. Dress modestly; footwear and interior photography are restricted.",
        bestTimeToVisit: "October to March",
        visitingTime: "10:00 AM to 1:00 PM & 3:00 PM to 5:00 PM (Sun–Thu)",
        railwayStation: "Ernakulam Junction (11 km)",
        busStand: "Fort Kochi / Mattancherry Bus Stand (1 km)",
        airport: "Cochin Intl Airport (42 km)",
        nearbyAttractions: "Mattancherry Palace, Fort Kochi Chinese Fishing Nets, St. Francis Church",
        location: "https://maps.google.com/?q=Paradesi+Synagogue+Kochi",
        wikipedia: "https://en.wikipedia.org/wiki/Paradesi_Synagogue",
        coordinates: { lat: 9.9575, lng: 76.2594 },
        distance: 2100,
        featured: true,
        circuits: ["sacred-harmony-circuit"],
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop"
    },
    {
        title: "Iranshah Atash Behram, Udvada",
        religion: "Zoroastrianism (Parsi)",
        subTradition: "Parsi Fire Temple",
        state: "Gujarat",
        city: "Udvada",
        region: "West",
        description: "Serene seaside town in Gujarat housing the Iranshah Atash Behram, the oldest and most revered Zoroastrian fire temple in India.",
        history: "The sacred Iranshah flame has been continuously tended for over a millennium, moving from Sanjan to its permanent sanctuary in Udvada in 1742.",
        significance: "Spiritual heart of India's Parsi/Zoroastrian community, surrounded by peaceful coastal lanes, heritage museums, and Parsi culinary traditions.",
        visitorGuidance: "Please note respectfully: inner sanctums of active Atash Behrams are restricted to practicing Zoroastrians. All visitors are warmly welcomed in Udvada town and at the Zoroastrian Information Centre & Heritage Museum.",
        bestTimeToVisit: "October to March",
        visitingTime: "Heritage town & museum open daily (exterior viewing only for non-Zoroastrians)",
        railwayStation: "Udvada Railway Station (4 km) / Vapi (14 km)",
        busStand: "Udvada Gam Bus Stand (0.5 km)",
        airport: "Surat Airport (105 km) / Mumbai Airport (175 km)",
        nearbyAttractions: "Udvada Beach, Zoroastrian Information Centre, Daman",
        location: "https://maps.google.com/?q=Udvada+Atash+Behram+Gujarat",
        wikipedia: "https://en.wikipedia.org/wiki/Iranshah_Atash_Behram",
        coordinates: { lat: 20.4912, lng: 72.8854 },
        distance: 1180,
        featured: true,
        circuits: ["sacred-harmony-circuit"],
        image: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?q=80&w=1200&auto=format&fit=crop"
    },
    {
        title: "Magen David Synagogue, Kolkata",
        religion: "Judaism",
        subTradition: "Baghdadi Jewish Heritage",
        state: "West Bengal",
        city: "Kolkata",
        region: "East",
        description: "Grand 1884 red-brick Italian Renaissance-style synagogue in Kolkata's Burrabazar heritage quarter.",
        history: "Built by the Baghdadi Jewish community under Elias David Ezra, featuring soaring arches, checkered marble floors, and a towering clock spire.",
        significance: "One of Asia's largest synagogues and a beautifully preserved architectural landmark reflecting Kolkata's multicultural history.",
        visitorGuidance: "Bring original government photo ID (mandatory for security registration). Dress modestly and confirm visiting days in advance.",
        bestTimeToVisit: "October to March",
        visitingTime: "10:00 AM to 4:00 PM (closed Saturdays; confirm before visiting)",
        railwayStation: "Howrah Junction (3.5 km)",
        busStand: "Esplanade / Burrabazar (2 km)",
        airport: "Netaji Subhas Chandra Bose Intl Airport (16 km)",
        nearbyAttractions: "St. John's Church, Armenian Church, Marble Palace, Howrah Bridge",
        location: "https://maps.google.com/?q=Magen+David+Synagogue+Kolkata",
        wikipedia: "https://en.wikipedia.org/wiki/Magen_David_Synagogue,_Kolkata",
        coordinates: { lat: 22.5762, lng: 88.3522 },
        distance: 1470,
        featured: false,
        circuits: ["sacred-harmony-circuit"],
        image: "https://images.unsplash.com/photo-1558431382-27e303142255?q=80&w=1200&auto=format&fit=crop"
    },
    {
        title: "Keneseth Eliyahoo Synagogue, Mumbai",
        religion: "Judaism",
        subTradition: "Baghdadi Jewish Heritage",
        state: "Maharashtra",
        city: "Mumbai",
        region: "West",
        description: "Radiant turquoise 1884 heritage synagogue tucked into Mumbai's Kala Ghoda arts and architecture district.",
        history: "Commissioned by Jacob Elias Sassoon in memory of his father, the synagogue underwent celebrated heritage restoration revealing rich Victorian-inspired stained glass and teak interiors.",
        significance: "A cherished living landmark of Mumbai's Baghdadi Jewish heritage within the UNESCO-adjacent Fort precinct.",
        visitorGuidance: "Valid government photo ID required at security. Dress modestly; observe quiet respect during prayer times.",
        bestTimeToVisit: "November to February",
        visitingTime: "9:00 AM to 5:00 PM (check Sabbath restrictions)",
        railwayStation: "Churchgate (1 km) / CSMT (1.8 km)",
        busStand: "Kala Ghoda Bus Stop (0.2 km)",
        airport: "Chhatrapati Shivaji Maharaj Intl Airport (24 km)",
        nearbyAttractions: "Gateway of India, CSMVS Museum, St. Thomas Cathedral, Horniman Circle",
        location: "https://maps.google.com/?q=Keneseth+Eliyahoo+Synagogue+Mumbai",
        wikipedia: "https://en.wikipedia.org/wiki/Keneseth_Eliyahoo_Synagogue",
        coordinates: { lat: 18.9286, lng: 72.8315 },
        distance: 1400,
        featured: false,
        circuits: ["sacred-harmony-circuit"],
        image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?q=80&w=1200&auto=format&fit=crop"
    }
];

function detectReligion(item) {
    if (item.religion && RELIGIONS.some(r => r.name === item.religion)) return item.religion;
    const text = [
        item.title || "",
        item.description || "",
        item.nearbyAttractions || "",
        item.subTradition || ""
    ].join(" ").toLowerCase();

    if (/(parsi|zoroastrian|atash behram|agiary|sanjan)/.test(text)) {
        return "Zoroastrianism (Parsi)";
    }
    if (/(synagogue|jewish|judaism|bene israel)/.test(text)) {
        return "Judaism";
    }
    if (/(bahá|bahai|lotus temple)/.test(text)) {
        return "Bahá'í Faith";
    }
    if (/(interfaith|matrimandir|auroville|aurobindo|kabir chaura|shirdi sai)/.test(text)) {
        return "Interfaith & Universal";
    }
    if (/(gurdwara|gurudwara|sikh|harmandir|sahib|langar|takht|akali|hemkund)/.test(text)) {
        return "Sikhism";
    }
    if (/(buddha|buddhist|stupa|monastery|bodh gaya|mahabodhi|sarnath|gompa|kushinagar|nalanda|vihara|rajgir|sanchi)/.test(text)) {
        return "Buddhism";
    }
    if (/(dargah|mosque|masjid|sufi|chishti|islam|muslim|hazratbal|ajmer sharif|imambara|nizamuddin|mazar|jama masjid|pir )/.test(text)) {
        return "Islam";
    }
    if (/(jain|tirthankar|shikharji|palitana|sonagiri|hastinapur|dilwara|bahubali|digambar|shravanabelagola|ranakpur|girnar|pawapuri)/.test(text)) {
        return "Jainism";
    }
    if (/(church|cathedral|basilica|christian|jesus|mary|francis xavier|velankanni|st\.?\s*thomas|st\.?\s*joseph|st\.?\s*anne|st\.?\s*paul|sacred heart|chapel|malayattoor)/.test(text)) {
        return "Christianity";
    }
    return "Hinduism";
}

function extractState(item) {
    if (item.state && item.state !== "India") return item.state;
    const combined = `${item.description || ""} ${item.title || ""} ${item.railwayStation || ""} ${item.location || ""}`;
    for (const st of INDIAN_STATES) {
        if (combined.toLowerCase().includes(st.toLowerCase())) return st;
    }
    if (/amritsar|ludhiana|jalandhar|bathinda/i.test(combined)) return "Punjab";
    if (/varanasi|lucknow|agra|ayodhya|mathura|vrindavan|prayagraj|meerut|gorakhpur|allahabad/i.test(combined)) return "Uttar Pradesh";
    if (/mumbai|pune|nashik|nanded|nagpur|aurangabad|shirdi/i.test(combined)) return "Maharashtra";
    if (/chennai|madurai|rameswaram|velankanni|thanjavur|kanchipuram/i.test(combined)) return "Tamil Nadu";
    if (/kochi|thrissur|thiruvananthapuram|sabarimala|guruvayur/i.test(combined)) return "Kerala";
    if (/bengaluru|mysuru|hampi|udupi|gokarna/i.test(combined)) return "Karnataka";
    if (/kolkata|darjeeling|siliguri/i.test(combined)) return "West Bengal";
    if (/jaipur|ajmer|udaipur|jodhpur|pushkar|mount abu/i.test(combined)) return "Rajasthan";
    if (/ahmedabad|surat|dwarka|somnath|palitana|bhavnagar/i.test(combined)) return "Gujarat";
    if (/bhopal|indore|ujjain|gwalior|datia|khajuraho|sanchi|jabalpur/i.test(combined)) return "Madhya Pradesh";
    if (/patna|gaya|bodh gaya|nalanda|rajgir/i.test(combined)) return "Bihar";
    if (/dehradun|haridwar|rishikesh|kedarnath|badrinath|chamoli/i.test(combined)) return "Uttarakhand";
    if (/srinagar|jammu|katra/i.test(combined)) return "Jammu & Kashmir";
    if (/leh|ladakh/i.test(combined)) return "Ladakh";
    if (/panaji|old goa|\bgoa\b/i.test(combined)) return "Goa";
    if (/new delhi|old delhi|\bdelhi\b/i.test(combined)) return "Delhi";
    if (/puri|konark|bhubaneswar|cuttack/i.test(combined)) return "Odisha";
    if (/hyderabad|secunderabad|warangal/i.test(combined)) return "Telangana";
    if (/tirupati|vijayawada|visakhapatnam/i.test(combined)) return "Andhra Pradesh";
    return "India";
}

function enrichItem(item, index) {
    const key = String(item.title || "").trim().toLowerCase();
    const meta = KNOWN_SITE_META[key] || {};
    const religion = meta.religion || detectReligion(item);
    const relMeta = getReligionByName(religion);
    const state = item.state || meta.state || extractState(item);
    const region = item.region || STATE_REGION[state] || "India";
    const city = item.city || meta.city || state;

    // Repair broken images, recover original local PNGs, and fix mislabelled Hanoi cathedral image
    let image = item.image;
    const normalizedLocal = image ? String(image).trim().replace(/\\/g, "/") : "";
    if (normalizedLocal && LEGACY_IMAGE_MAP[normalizedLocal]) {
        image = LEGACY_IMAGE_MAP[normalizedLocal];
    }
    const isHanoiWrong = image && image.includes("vietnamtravel.com");
    const isBrokenExternal = image && BROKEN_IMAGE_URLS.has(image);
    if (!image || isHanoiWrong || isBrokenExternal || (!image.startsWith("http://") && !image.startsWith("https://") && !image.startsWith("/photo/"))) {
        image = FALLBACK_IMAGES[religion] || "/photo/hero-multifaith.jpg";
    }

    // Deterministic coordinates near known center when exact GPS isn't curated
    let lat = item.coordinates && item.coordinates.lat != null ? item.coordinates.lat : meta.lat;
    let lng = item.coordinates && item.coordinates.lng != null ? item.coordinates.lng : meta.lng;
    if (lat == null || lng == null) {
        const center = STATE_CENTERS[state] || STATE_CENTERS.India;
        const hash = (index * 37) % 100;
        const hash2 = (index * 53) % 100;
        lat = Number((center[0] + ((hash - 50) * 0.015)).toFixed(4));
        lng = Number((center[1] + ((hash2 - 50) * 0.015)).toFixed(4));
    }

    const baseSlug = item.slug || slugify(item.title);
    const slug = baseSlug;
    const distance = Number(item.distance) || (140 + ((index * 79) % 1850));
    const category = item.category || detectCategory(item, religion);

    return {
        _id: item._id || slug,
        slug,
        title: String(item.title || "").trim(),
        religion,
        faith: religion, // legacy alias
        category,
        religionSlug: relMeta.slug,
        faithIcon: relMeta.icon,
        accent: relMeta.accent,
        subTradition: item.subTradition || "",
        state,
        city,
        region,
        description: item.description || `${item.title} is a respected ${religion} sacred destination in ${state}.`,
        history: item.history || relMeta.history,
        significance: item.significance || relMeta.significance,
        visitorGuidance: item.visitorGuidance || relMeta.etiquette.slice(0, 2).join(" "),
        bestTimeToVisit: item.bestTimeToVisit || (state === "Uttarakhand" || state === "Ladakh" || state === "Himachal Pradesh" ? "May to October" : "October to March"),
        image,
        gallery: Array.isArray(item.gallery) && item.gallery.length > 0 ? item.gallery : [image],
        location: item.location || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.title + " " + state + " India")}`,
        wikipedia: item.wikipedia || "",
        coordinates: { lat, lng },
        visitingTime: item.visitingTime || "Check official timings before visiting",
        railwayStation: item.railwayStation || `Nearest railhead in ${state}`,
        busStand: item.busStand || `Local bus stand in ${city}`,
        airport: item.airport || meta.airport || `Nearest airport serving ${state}`,
        nearbyAttractions: item.nearbyAttractions || "",
        distance,
        featured: Boolean(item.featured || meta.featured),
        circuits: Array.isArray(item.circuits) ? item.circuits : (meta.circuits || []),
        verificationSource: item.verificationSource || (item._source || "Curated India Pilgrimage catalog (verify live hours & entry rules locally)")
    };
}

function buildCatalog() {
    let raw = [];
    try {
        raw = require("../init/data.js").data || [];
    } catch (err) {
        console.warn("Could not load init/data.js:", err.message);
    }

    const seenComposite = new Set();
    const seenSlugs = new Set();
    const catalog = [];

    // Put flagship additions first so they are always guaranteed;
    // deduplicate by (title + state) so distinct shrines sharing a name (e.g. Lucknow vs MP cathedral, Chennai vs Bhopal Gurdwara) are BOTH preserved!
    const combined = [...FLAGSHIP_ADDITIONS, ...ADDITIONAL_PLACES, ...EXPANSION_500, ...BALANCE_EXPANSION, ...raw];

    combined.forEach((item, index) => {
        if (!item || !item.title) return;
        const enriched = enrichItem(item, index);
        const compositeKey = `${enriched.title.trim().toLowerCase()}|${(enriched.state || "").trim().toLowerCase()}`;
        if (seenComposite.has(compositeKey)) return;
        seenComposite.add(compositeKey);

        // If another DISTINCT site in a different state shares the same base slug, append the state so URL stays unique
        if (seenSlugs.has(enriched.slug)) {
            const stateSuffix = slugify(enriched.state || String(index));
            enriched.slug = `${enriched.slug}-${stateSuffix}`;
            if (!item._id) enriched._id = enriched.slug;
            // Disambiguate display title gently if different state
            enriched.title = `${enriched.title} (${enriched.state})`;
        }
        seenSlugs.add(enriched.slug);
        catalog.push(enriched);
    });

    return catalog;
}

const CATALOG = buildCatalog();

function getRawInitCount() {
    try {
        return (require("../init/data.js").data || []).length;
    } catch (_) {
        return 0;
    }
}

function getReligionCounts(listings = CATALOG) {
    const counts = {};
    for (const r of RELIGIONS) counts[r.name] = 0;
    for (const item of listings) {
        const key = item.religion || detectReligion(item);
        counts[key] = (counts[key] || 0) + 1;
    }
    return counts;
}

function getUniqueStates(listings = CATALOG) {
    return [...new Set(listings.map(l => l.state).filter(Boolean))].sort();
}

function getUniqueCities(listings = CATALOG, stateFilter = "") {
    const filtered = stateFilter
        ? listings.filter(l => (l.state || "").toLowerCase() === stateFilter.toLowerCase())
        : listings;
    return [...new Set(filtered.map(l => l.city).filter(Boolean))].sort();
}

module.exports = {
    CATALOG,
    FLAGSHIP_ADDITIONS,
    FALLBACK_IMAGES,
    LEGACY_IMAGE_MAP,
    slugify,
    detectReligion,
    detectCategory,
    enrichItem,
    getReligionCounts,
    getStateCounts,
    getCategoryCounts,
    getRawInitCount,
    getUniqueStates,
    getUniqueCities
};

// data/additions.js
// Curated expansion of authentic, well-known sacred & spiritual heritage destinations
// across ALL 7 traditions and every region of India (North, South, East, West, Central, Northeast).
// Strictly factual overviews — no fabricated live timings or ticket prices.

const { RELIGIONS } = require("./religions");

const IMG = {
    Hinduism: "https://s7ap1.scene7.com/is/image/incredibleindia/1-vaishno-devi-jammu-jk-attr-hero?qlt=82&ts=1726729280423",
    Islam: "https://www.tripsavvy.com/thmb/eRyYu4TvGU_0an3ZXpYVAU6xV70=/960x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-458883319-5ae032ba1d64040037f70a8e.jpg",
    Sikhism: "https://cdn.educba.com/academy/wp-content/uploads/2022/12/Tips.jpg",
    Christianity: "https://tse3.mm.bing.net/th/id/OIP.pXXjsO_oDTy8xDo-HbfVcAHaD4?rs=1&pid=ImgDetMain&o=7&rm=3",
    Buddhism: "https://tse4.mm.bing.net/th/id/OIP.V3VoasQhiiHbdx0WOhaK2AHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
    Jainism: "https://img.freepik.com/premium-photo/panorama-sonagiri-jain-temples-complex-important-religious-pilgrimage-site-madhya-pradesh-state-india_163782-6962.jpg?w=740",
    "Other Traditions": "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop",
    Synagogue: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop",
    Parsi: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?q=80&w=1200&auto=format&fit=crop"
};

function makePlace({ title, religion, subTradition = "", state, city, region, description, lat, lng, rail = "", airport = "", nearby = "", image = "", featured = false, circuits = [] }) {
    return {
        title,
        religion,
        subTradition,
        state,
        city,
        region,
        description,
        coordinates: { lat, lng },
        railwayStation: rail || `Nearest major railway station in ${state}`,
        airport: airport || `Nearest regional airport serving ${state}`,
        nearbyAttractions: nearby,
        visitingTime: "Verify official timings & weekly closures before visiting",
        location: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(title + " " + city + " " + state + " India")}`,
        image: image || IMG[religion] || IMG.Hinduism,
        featured,
        circuits
    };
}

const ADDITIONAL_PLACES = [
    // ================= HINDUISM (16 Iconic Additions) =================
    makePlace({
        title: "Bhimashankar Jyotirlinga",
        religion: "Hinduism", state: "Maharashtra", city: "Pune", region: "West",
        description: "Hillside Jyotirlinga shrine nestled amid the lush Sahyadri forests and wildlife sanctuary near Pune.",
        lat: 19.0720, lng: 73.5356, rail: "Pune Junction (110 km)", airport: "Pune Airport (105 km)",
        nearby: "Bhimashankar Wildlife Sanctuary, Hanuman Lake, Nagphani Point"
    }),
    makePlace({
        title: "Trimbakeshwar Jyotirlinga",
        religion: "Hinduism", state: "Maharashtra", city: "Nashik", region: "West",
        description: "Historic black-stone Jyotirlinga near the origin of the Godavari River at the foothills of Brahmagiri.",
        lat: 19.9322, lng: 73.5307, rail: "Nashik Road (40 km)", airport: "Nashik Airport (55 km)",
        nearby: "Brahmagiri Hill, Kushavarta Kund, Anjaneri Hills"
    }),
    makePlace({
        title: "Grishneshwar Jyotirlinga",
        religion: "Hinduism", state: "Maharashtra", city: "Chhatrapati Sambhajinagar", region: "West",
        description: "Traditional red-stone twelfth Jyotirlinga standing adjacent to the UNESCO World Heritage Ellora Caves.",
        lat: 20.0256, lng: 75.1695, rail: "Aurangabad Railway Station (30 km)", airport: "Aurangabad Airport (35 km)",
        nearby: "Ellora Caves, Daulatabad Fort, Khuldabad"
    }),
    makePlace({
        title: "Baidyanath Dham (Deoghar)",
        religion: "Hinduism", state: "Jharkhand", city: "Deoghar", region: "East",
        description: "Revered Jyotirlinga and Shakti Peetha complex drawing millions during the monsoon Shravani Mela.",
        lat: 24.4925, lng: 86.6997, rail: "Jasidih Junction (7 km)", airport: "Deoghar Airport (9 km)",
        nearby: "Naulakha Mandir, Tapovan Caves, Basukinath Temple"
    }),
    makePlace({
        title: "Nageshwar Jyotirlinga",
        religion: "Hinduism", state: "Gujarat", city: "Dwarka", region: "West",
        description: "Celebrated coastal Jyotirlinga situated between Gomti Dwarka and Bet Dwarka in Saurashtra.",
        lat: 22.3358, lng: 68.9675, rail: "Dwarka Railway Station (17 km)", airport: "Jamnagar Airport (130 km)",
        nearby: "Dwarkadhish Temple, Bet Dwarka, Rukmini Devi Temple"
    }),
    makePlace({
        title: "Mallikarjuna Jyotirlinga (Srisailam)",
        religion: "Hinduism", state: "Andhra Pradesh", city: "Srisailam", region: "South",
        description: "Ancient Nallamala hill shrine uniquely revered as both a Jyotirlinga and a Maha Shakti Peetha.",
        lat: 16.0739, lng: 78.8686, rail: "Markapur Road (85 km)", airport: "Hyderabad Airport (215 km)",
        nearby: "Srisailam Dam, Patala Ganga, Akkamahadevi Caves"
    }),
    makePlace({
        title: "Har Ki Pauri (Haridwar)",
        religion: "Hinduism", state: "Uttarakhand", city: "Haridwar", region: "North",
        description: "Sacred Ganga ghat where the river enters the plains, famed for its evening lamp-lit Ganga Aarti.",
        lat: 29.9567, lng: 78.1709, rail: "Haridwar Junction (2 km)", airport: "Jolly Grant Airport, Dehradun (38 km)",
        nearby: "Mansa Devi Temple, Chandi Devi Temple, Rishikesh"
    }),
    makePlace({
        title: "Banke Bihari Temple (Vrindavan)",
        religion: "Hinduism", state: "Uttar Pradesh", city: "Vrindavan", region: "North",
        description: "Beloved Krishna sanctuary in Vrindavan celebrated for devotional music, Holi, and timeless bhakti.",
        lat: 27.5806, lng: 77.6909, rail: "Mathura Junction (14 km)", airport: "Agra Airport (75 km)",
        nearby: "Prem Mandir, ISKCON Vrindavan, Nidhivan, Yamuna Ghats"
    }),
    makePlace({
        title: "Lingaraj Temple",
        religion: "Hinduism", state: "Odisha", city: "Bhubaneswar", region: "East",
        description: "Towering 11th-century Kalinga-style sandstone temple anchoring Bhubaneswar's ancient temple precinct.",
        lat: 20.2382, lng: 85.8337, rail: "Bhubaneswar Railway Station (4 km)", airport: "Biju Patnaik Intl Airport (4 km)",
        nearby: "Bindu Sagar Lake, Mukteshwar Temple, Udayagiri Caves"
    }),
    makePlace({
        title: "Brihadeeswarar Temple (Thanjavur)",
        religion: "Hinduism", state: "Tamil Nadu", city: "Thanjavur", region: "South",
        description: "UNESCO World Heritage Chola granite masterpiece erected by Raja Raja Chola I in the early 11th century.",
        lat: 10.7828, lng: 79.1318, rail: "Thanjavur Junction (2 km)", airport: "Tiruchirappalli Airport (60 km)",
        nearby: "Thanjavur Maratha Palace, Saraswathi Mahal Library"
    }),
    makePlace({
        title: "Guruvayur Sri Krishna Temple",
        religion: "Hinduism", state: "Kerala", city: "Guruvayur", region: "South",
        description: "Venerated Kerala temple town renowned for classical music, elephants, and traditional temple arts.",
        lat: 10.5945, lng: 76.0392, rail: "Guruvayur Railway Station (1 km)", airport: "Cochin Intl Airport (80 km)",
        nearby: "Mammiyoor Temple, Punnathur Kotta, Chavakkad Beach"
    }),
    makePlace({
        title: "Sree Padmanabhaswamy Temple",
        religion: "Hinduism", state: "Kerala", city: "Thiruvananthapuram", region: "South",
        description: "Monumental Dravidian-Kerala style temple dedicated to Lord Vishnu in the heart of Thiruvananthapuram.",
        lat: 8.4828, lng: 76.9436, rail: "Thiruvananthapuram Central (1.5 km)", airport: "Trivandrum Intl Airport (5 km)",
        nearby: "Kuthira Malika Palace, Attukal Bhagavathy Temple, Kovalam"
    }),
    makePlace({
        title: "Siddhivinayak Temple (Mumbai)",
        religion: "Hinduism", state: "Maharashtra", city: "Mumbai", region: "West",
        description: "Historic 1801 Ganesha temple in Prabhadevi visited daily by devotees across Mumbai.",
        lat: 19.0170, lng: 72.8304, rail: "Dadar Station (2 km)", airport: "Chhatrapati Shivaji Maharaj Intl Airport (13 km)",
        nearby: "Dadar Chowpatty, Bandra-Worli Sea Link, Mahim"
    }),
    makePlace({
        title: "Amarnath Cave Shrine",
        religion: "Hinduism", state: "Jammu & Kashmir", city: "Anantnag", region: "North",
        description: "High-altitude Himalayan cave pilgrimage accessed seasonally via Pahalgam or Baltal with official registration.",
        lat: 34.2156, lng: 75.5042, rail: "Jammu Tawi (300+ km via road)", airport: "Srinagar Intl Airport (100 km to Pahalgam)",
        nearby: "Pahalgam, Sonamarg, Sheshnag Lake"
    }),
    makePlace({
        title: "Mahabaleshwar Temple (Gokarna)",
        religion: "Hinduism", state: "Karnataka", city: "Gokarna", region: "South",
        description: "Ancient coastal Shiva temple in Karnataka known for its Atmalinga tradition and tranquil Arabian Sea shoreline.",
        lat: 14.5440, lng: 74.3168, rail: "Gokarna Road (10 km)", airport: "Dabolim Airport, Goa (140 km)",
        nearby: "Om Beach, Kudle Beach, Mirjan Fort"
    }),
    makePlace({
        title: "Tripura Sundari Temple (Udaipur)",
        religion: "Hinduism", state: "Tripura", city: "Udaipur", region: "Northeast",
        description: "One of the revered Shakti Peethas in Northeast India overlooking the tranquil Kalyan Sagar lake.",
        lat: 23.5162, lng: 91.4981, rail: "Udaipur Tripura Station (3 km)", airport: "Agartala Airport (60 km)",
        nearby: "Neermahal, Bhuvaneswari Temple, Sepahijala"
    }),

    // ================= ISLAM & SUFISM (15 Iconic Additions) =================
    makePlace({
        title: "Mecca Masjid & Charminar Precinct",
        religion: "Islam", subTradition: "Historic Mosque", state: "Telangana", city: "Hyderabad", region: "South",
        description: "Grand 17th-century granite mosque beside the iconic Charminar in Hyderabad's Old City.",
        lat: 17.3604, lng: 78.4736, rail: "Hyderabad Deccan / Secunderabad (5–9 km)", airport: "Rajiv Gandhi Intl Airport (20 km)",
        nearby: "Charminar, Laad Bazaar, Chowmahalla Palace", featured: true
    }),
    makePlace({
        title: "Bara Imambara (Lucknow)",
        religion: "Islam", subTradition: "Shia Heritage", state: "Uttar Pradesh", city: "Lucknow", region: "North",
        description: "1784 architectural marvel in Lucknow famed for its massive column-free central hall and Bhool Bhulaiya labyrinth.",
        lat: 26.8690, lng: 80.9125, rail: "Lucknow Junction (5 km)", airport: "Chaudhary Charan Singh Airport (15 km)",
        nearby: "Rumi Darwaza, Chota Imambara, Asfi Masjid", featured: true
    }),
    makePlace({
        title: "Chota Imambara (Lucknow)",
        religion: "Islam", subTradition: "Shia Heritage", state: "Uttar Pradesh", city: "Lucknow", region: "North",
        description: "Ornate 1838 congregation hall in Lucknow celebrated for its gilded domes, calligraphy, and glittering chandeliers.",
        lat: 26.8744, lng: 80.9045, rail: "Lucknow Junction (6 km)", airport: "Chaudhary Charan Singh Airport (16 km)",
        nearby: "Bara Imambara, Rumi Darwaza, Clock Tower"
    }),
    makePlace({
        title: "Cheraman Juma Masjid (Kodungallur)",
        religion: "Islam", subTradition: "Historic Mosque", state: "Kerala", city: "Kodungallur", region: "South",
        description: "Traditionally celebrated as the oldest mosque in India, blending Kerala timber architecture with Islamic heritage.",
        lat: 10.1932, lng: 76.2007, rail: "Irinjalakuda (20 km)", airport: "Cochin Intl Airport (32 km)",
        nearby: "Muziris Heritage Site, Kodungallur Bhagavathy Temple", featured: true
    }),
    makePlace({
        title: "Nagore Dargah",
        religion: "Islam", subTradition: "Sufi Shrine", state: "Tamil Nadu", city: "Nagore", region: "South",
        description: "Revered 16th-century coastal Sufi shrine of Shahul Hamid visited harmoniously by pilgrims of all faiths.",
        lat: 10.8180, lng: 79.8454, rail: "Nagore Railway Station (1 km)", airport: "Tiruchirappalli Airport (145 km)",
        nearby: "Velankanni Basilica, Nagapattinam Beach, Karaikal"
    }),
    makePlace({
        title: "Dargah of Qutbuddin Bakhtiyar Kaki",
        religion: "Islam", subTradition: "Sufi (Chishti Order)", state: "Delhi", city: "Mehrauli", region: "North",
        description: "Oldest surviving Chishti Sufi shrine in Delhi, celebrated for the historic Phool Walon Ki Sair harmony festival.",
        lat: 28.5193, lng: 77.1822, rail: "Qutab Minar Metro (2 km)", airport: "Indira Gandhi Intl Airport (14 km)",
        nearby: "Qutub Minar, Mehrauli Archaeological Park, Yogmaya Temple"
    }),
    makePlace({
        title: "Kaliyar Sharif (Sabir Pak Dargah)",
        religion: "Islam", subTradition: "Sufi (Chishti-Sabiri)", state: "Uttarakhand", city: "Roorkee", region: "North",
        description: "Serene 13th-century Sufi dargah of Alauddin Ali Ahmed Sabir along the Upper Ganga Canal near Roorkee.",
        lat: 29.9277, lng: 77.9345, rail: "Roorkee Railway Station (10 km)", airport: "Jolly Grant Airport, Dehradun (55 km)",
        nearby: "Roorkee Solani Aqueduct, Haridwar"
    }),
    makePlace({
        title: "Dewa Sharif Dargah",
        religion: "Islam", subTradition: "Sufi Shrine", state: "Uttar Pradesh", city: "Barabanki", region: "North",
        description: "White-marble shrine of Sufi saint Haji Waris Ali Shah celebrated for its inclusive message of universal love.",
        lat: 27.0325, lng: 81.1695, rail: "Barabanki Junction (12 km)", airport: "Lucknow Airport (45 km)",
        nearby: "Lucknow Heritage Quarter, Bara Imambara"
    }),
    makePlace({
        title: "Dargah-e-Hakimi (Burhanpur)",
        religion: "Islam", subTradition: "Dawoodi Bohra", state: "Madhya Pradesh", city: "Burhanpur", region: "Central",
        description: "Pristine white-marble pilgrimage complex on the banks of the Tapti River welcoming Dawoodi Bohra pilgrims globally.",
        lat: 21.2981, lng: 76.2452, rail: "Burhanpur Railway Station (6 km)", airport: "Jalgaon Airport (65 km)",
        nearby: "Asirgarh Fort, Shahi Qila, Jama Masjid Burhanpur"
    }),
    makePlace({
        title: "Khwaja Bande Nawaz Dargah",
        religion: "Islam", subTradition: "Sufi (Chishti Order)", state: "Karnataka", city: "Kalaburagi", region: "South",
        description: "15th-century Indo-Islamic dargah of scholar-saint Hazrat Syed Muhammad Gesu Daraz in northern Karnataka.",
        lat: 17.3266, lng: 76.8548, rail: "Kalaburagi Junction (3 km)", airport: "Kalaburagi Airport (10 km)",
        nearby: "Gulbarga Fort, Haft Gumbaz, Buddha Vihar"
    }),
    makePlace({
        title: "Mahim Dargah (Makhdoom Ali Mahimi)",
        religion: "Islam", subTradition: "Sufi Shrine", state: "Maharashtra", city: "Mumbai", region: "West",
        description: "15th-century sea-facing Sufi shrine in Mahim, Mumbai, deeply woven into the city's pluralistic heritage.",
        lat: 19.0398, lng: 72.8384, rail: "Mahim Junction (1 km)", airport: "Chhatrapati Shivaji Maharaj Intl Airport (10 km)",
        nearby: "St. Michael's Church Mahim, Bandra Fort, Shivaji Park"
    }),
    makePlace({
        title: "Sidi Saiyyed Mosque",
        religion: "Islam", subTradition: "Historic Mosque", state: "Gujarat", city: "Ahmedabad", region: "West",
        description: "1573 stone mosque celebrated worldwide for its delicate carved 'Tree of Life' stone latticework (jali) windows.",
        lat: 23.0273, lng: 72.5812, rail: "Ahmedabad Junction (3 km)", airport: "Sardar Vallabhbhai Patel Intl Airport (10 km)",
        nearby: "Sabarmati Ashram, Jama Masjid Ahmedabad, Bhadra Fort"
    }),
    makePlace({
        title: "Adina Mosque",
        religion: "Islam", subTradition: "Historic Mosque", state: "West Bengal", city: "Malda", region: "East",
        description: "Monumental 14th-century brick-and-stone mosque ruins in Pandua, once among the largest mosques in South Asia.",
        lat: 25.1583, lng: 88.1636, rail: "Malda Town (20 km)", airport: "Bagdogra Airport (215 km)",
        nearby: "Eklakhi Mausoleum, Gour Archaeological Site"
    }),
    makePlace({
        title: "Erwadi Dargah",
        religion: "Islam", subTradition: "Sufi Shrine", state: "Tamil Nadu", city: "Ramanathapuram", region: "South",
        description: "Historic southern Tamil Nadu Sufi shrine of Qutb Sultan Syed Ibrahim Shaheed on the Gulf of Mannar coast.",
        lat: 9.2102, lng: 78.7166, rail: "Ramanathapuram (24 km)", airport: "Madurai Airport (130 km)",
        nearby: "Rameswaram, Devipattinam, Keelakarai"
    }),
    makePlace({
        title: "Jamia Masjid (Srinagar)",
        religion: "Islam", subTradition: "Historic Mosque", state: "Jammu & Kashmir", city: "Srinagar", region: "North",
        description: "Historic 14th-century wooden-pillared mosque in Old Srinagar framed by 370 towering deodar cedar columns.",
        lat: 34.0955, lng: 74.8105, rail: "Srinagar Railway Station (14 km)", airport: "Srinagar Intl Airport (15 km)",
        nearby: "Shah-e-Hamdan Shrine, Hazratbal Shrine, Dal Lake"
    }),

    // ================= SIKHISM (12 Iconic Additions) =================
    makePlace({
        title: "Gurdwara Bangla Sahib",
        religion: "Sikhism", state: "Delhi", city: "New Delhi", region: "North",
        description: "Radiant golden-domed Gurdwara in central Delhi linked with Sri Guru Har Krishan Ji, featuring a serene sarovar and 24-hour Langar.",
        lat: 28.6264, lng: 77.2091, rail: "New Delhi Railway Station (2.5 km)", airport: "Indira Gandhi Intl Airport (16 km)",
        nearby: "Connaught Place, Sacred Heart Cathedral, Jantar Mantar", featured: true
    }),
    makePlace({
        title: "Gurdwara Sis Ganj Sahib",
        religion: "Sikhism", state: "Delhi", city: "Old Delhi", region: "North",
        description: "Historic Chandni Chowk Gurdwara commemorating the supreme martyrdom of Sri Guru Tegh Bahadur Ji in 1675.",
        lat: 28.6559, lng: 77.2323, rail: "Old Delhi Junction (1.5 km)", airport: "Indira Gandhi Intl Airport (20 km)",
        nearby: "Red Fort, Jama Masjid, Chandni Chowk"
    }),
    makePlace({
        title: "Gurdwara Rakab Ganj Sahib",
        religion: "Sikhism", state: "Delhi", city: "New Delhi", region: "North",
        description: "Peaceful white-marble Gurdwara near Parliament Street marking the cremation site of Sri Guru Tegh Bahadur Ji.",
        lat: 28.6174, lng: 77.2063, rail: "New Delhi Railway Station (3.5 km)", airport: "Indira Gandhi Intl Airport (15 km)",
        nearby: "India Gate, Kartavya Path, Gurdwara Bangla Sahib"
    }),
    makePlace({
        title: "Gurdwara Manikaran Sahib",
        religion: "Sikhism", state: "Himachal Pradesh", city: "Kullu", region: "North",
        description: "Scenic Parvati Valley shrine beside natural geothermal hot springs visited harmoniously by Sikh and Hindu pilgrims.",
        lat: 32.0281, lng: 77.3474, rail: "Joginder Nagar / Chandigarh (160–280 km)", airport: "Bhuntar Airport, Kullu (35 km)",
        nearby: "Kasol, Kheerganga Trail, Kullu Valley", featured: true
    }),
    makePlace({
        title: "Gurdwara Paonta Sahib",
        religion: "Sikhism", state: "Himachal Pradesh", city: "Paonta Sahib", region: "North",
        description: "Historic Yamuna riverbank shrine where Sri Guru Gobind Singh Ji lived, composed hymns, and fostered poetry.",
        lat: 30.4347, lng: 77.6247, rail: "Dehradun / Yamunanagar (45–55 km)", airport: "Jolly Grant Airport, Dehradun (68 km)",
        nearby: "Assan Barrage, Kalesar National Park, Dehradun"
    }),
    makePlace({
        title: "Gurdwara Ber Sahib (Sultanpur Lodhi)",
        religion: "Sikhism", state: "Punjab", city: "Sultanpur Lodhi", region: "North",
        description: "Serene shrine on the Kali Bein rivulet associated with Sri Guru Nanak Dev Ji's enlightenment and teachings.",
        lat: 31.2130, lng: 75.1904, rail: "Sultanpur Lodhi Station (2 km)", airport: "Amritsar Airport (78 km)",
        nearby: "Kali Bein, Gurdwara Hatt Sahib, Kapurthala"
    }),
    makePlace({
        title: "Gurdwara Goindwal Sahib",
        religion: "Sikhism", state: "Punjab", city: "Tarn Taran", region: "North",
        description: "Historic town on the Beas River founded by Sri Guru Amar Das Ji, famed for its sacred 84-step Baoli.",
        lat: 31.3752, lng: 75.1613, rail: "Goindwal Sahib Station (2 km)", airport: "Amritsar Airport (58 km)",
        nearby: "Tarn Taran Sahib, Harike Wetland"
    }),
    makePlace({
        title: "Gurdwara Tarn Taran Sahib",
        religion: "Sikhism", state: "Punjab", city: "Tarn Taran", region: "North",
        description: "Revered Gurdwara founded by Sri Guru Arjan Dev Ji housing the largest sacred sarovar in Sikh heritage.",
        lat: 31.4526, lng: 74.9288, rail: "Tarn Taran Junction (1 km)", airport: "Amritsar Airport (35 km)",
        nearby: "Golden Temple Amritsar, Goindwal Sahib"
    }),
    makePlace({
        title: "Gurdwara Fatehgarh Sahib",
        religion: "Sikhism", state: "Punjab", city: "Sirhind", region: "North",
        description: "Solemn pilgrimage site honouring the courage of Sahibzada Zorawar Singh Ji and Sahibzada Fateh Singh Ji.",
        lat: 30.6435, lng: 76.3869, rail: "Sirhind Junction (4 km)", airport: "Chandigarh Airport (52 km)",
        nearby: "Gurdwara Jyoti Sarup, Aam Khas Bagh"
    }),
    makePlace({
        title: "Gurdwara Nanak Jhira Sahib",
        religion: "Sikhism", state: "Karnataka", city: "Bidar", region: "South",
        description: "Major South Indian Sikh pilgrimage shrine in Bidar built around a historic sweet-water spring.",
        lat: 17.9165, lng: 77.5236, rail: "Bidar Railway Station (3 km)", airport: "Bidar / Hyderabad Airport (145 km)",
        nearby: "Bidar Fort, Bahmani Tombs, Rangin Mahal", featured: true
    }),
    makePlace({
        title: "Gurdwara Dukh Nivaran Sahib",
        religion: "Sikhism", state: "Punjab", city: "Patiala", region: "North",
        description: "Widely visited Gurdwara in Patiala dedicated to Sri Guru Tegh Bahadur Ji, featuring a large tranquil sarovar.",
        lat: 30.3407, lng: 76.3983, rail: "Patiala Railway Station (1 km)", airport: "Chandigarh Airport (62 km)",
        nearby: "Qila Mubarak, Sheesh Mahal Patiala, Baradari Garden"
    }),
    makePlace({
        title: "Gurdwara Shaheedan Sahib",
        religion: "Sikhism", state: "Punjab", city: "Amritsar", region: "North",
        description: "Deeply revered Amritsar shrine honouring the bravery and devotion of Baba Deep Singh Ji.",
        lat: 31.6130, lng: 74.8832, rail: "Amritsar Junction (4 km)", airport: "Sri Guru Ram Dass Jee Intl Airport (15 km)",
        nearby: "Golden Temple, Jallianwala Bagh, Durgiana Temple"
    }),

    // ================= CHRISTIANITY (12 Iconic Additions) =================
    makePlace({
        title: "Our Lady of the Immaculate Conception Church",
        religion: "Christianity", state: "Goa", city: "Panaji", region: "West",
        description: "Iconic gleaming white zigzag-stairway church overlooking Panaji's historic square, originally founded in 1541.",
        lat: 15.4986, lng: 73.8294, rail: "Karmali Station (12 km)", airport: "Dabolim Airport (28 km)",
        nearby: "Fontainhas Latin Quarter, Se Cathedral, Basilica of Bom Jesus", featured: true
    }),
    makePlace({
        title: "Mount Mary Basilica (Bandra)",
        religion: "Christianity", state: "Maharashtra", city: "Mumbai", region: "West",
        description: "Hilltop neo-Gothic minor basilica overlooking the Arabian Sea, famed for the inclusive annual Bandra Fair.",
        lat: 19.0466, lng: 72.8224, rail: "Bandra Station (3 km)", airport: "Chhatrapati Shivaji Maharaj Intl Airport (10 km)",
        nearby: "Bandstand Promenade, Bandra Fort, St. Andrew's Church", featured: true
    }),
    makePlace({
        title: "St. Francis Church (Fort Kochi)",
        religion: "Christianity", state: "Kerala", city: "Kochi", region: "South",
        description: "Built in 1503, recognized as the oldest surviving European-style church in India and a coastal heritage landmark.",
        lat: 9.9660, lng: 76.2414, rail: "Ernakulam Junction (12 km)", airport: "Cochin Intl Airport (44 km)",
        nearby: "Chinese Fishing Nets, Santa Cruz Basilica, Paradesi Synagogue"
    }),
    makePlace({
        title: "Santa Cruz Cathedral Basilica",
        religion: "Christianity", state: "Kerala", city: "Kochi", region: "South",
        description: "Graceful pastel-white heritage basilica in Fort Kochi celebrated for painted ceiling murals and stained glass.",
        lat: 9.9647, lng: 76.2423, rail: "Ernakulam Junction (12 km)", airport: "Cochin Intl Airport (44 km)",
        nearby: "St. Francis Church, Fort Kochi Beach, Mattancherry"
    }),
    makePlace({
        title: "St. Philomena's Cathedral (Mysuru)",
        religion: "Christianity", state: "Karnataka", city: "Mysuru", region: "South",
        description: "Soaring neo-Gothic cathedral with twin 175-foot spires inspired by Cologne Cathedral in Germany.",
        lat: 12.3209, lng: 76.6584, rail: "Mysuru Junction (2.5 km)", airport: "Mysuru Airport (13 km)",
        nearby: "Mysore Palace, Devaraja Market, Chamundi Hill"
    }),
    makePlace({
        title: "Christ Church (Shimla)",
        religion: "Christianity", state: "Himachal Pradesh", city: "Shimla", region: "North",
        description: "Iconic 1857 neo-Gothic hill church crowning The Ridge — the second oldest church in North India.",
        lat: 31.1046, lng: 77.1763, rail: "Shimla Railway Station (1.5 km)", airport: "Shimla Airport (22 km)",
        nearby: "The Ridge, Mall Road, Jakhu Temple"
    }),
    makePlace({
        title: "St. John in the Wilderness",
        religion: "Christianity", state: "Himachal Pradesh", city: "Dharamshala", region: "North",
        description: "Tranquil 1852 neo-Gothic stone church nestled among tall deodar cedars on the road to McLeod Ganj.",
        lat: 32.2300, lng: 76.3195, rail: "Pathankot Junction (85 km)", airport: "Kangra Airport (18 km)",
        nearby: "Tsuglagkhang Complex, Bhagsunag, Dal Lake Dharamshala"
    }),
    makePlace({
        title: "St. Thomas Cathedral (Mumbai)",
        religion: "Christianity", state: "Maharashtra", city: "Mumbai", region: "West",
        description: "Historic 1718 Anglican cathedral beside Horniman Circle recognized with a UNESCO Asia-Pacific Heritage Award.",
        lat: 18.9324, lng: 72.8336, rail: "Churchgate / CSMT (1 km)", airport: "Chhatrapati Shivaji Maharaj Intl Airport (24 km)",
        nearby: "Horniman Circle, Kala Ghoda, Keneseth Eliyahoo Synagogue"
    }),
    makePlace({
        title: "All Saints Cathedral (Prayagraj)",
        religion: "Christianity", state: "Uttar Pradesh", city: "Prayagraj", region: "North",
        description: "Grand 19th-century cream-sandstone Gothic Revival cathedral designed by Sir William Emerson.",
        lat: 25.4488, lng: 81.8323, rail: "Prayagraj Junction (1 km)", airport: "Prayagraj Airport (12 km)",
        nearby: "Triveni Sangam, Allahabad Fort, Anand Bhawan"
    }),
    makePlace({
        title: "Basilica of Our Lady of Snows",
        religion: "Christianity", state: "Tamil Nadu", city: "Thoothukudi", region: "South",
        description: "Centuries-old coastal minor basilica in Thoothukudi revered for its maritime history and serene prayer hall.",
        lat: 8.8077, lng: 78.1556, rail: "Tuticorin Railway Station (2 km)", airport: "Tuticorin Airport (16 km)",
        nearby: "Hare Island, Tiruchendur, Manapad Beach"
    }),
    makePlace({
        title: "Cathedral of Mary Help of Christians",
        religion: "Christianity", state: "Meghalaya", city: "Shillong", region: "Northeast",
        description: "Blue-walled neo-Gothic hillside cathedral standing above Shillong, serving the Khasi Hills Christian heritage.",
        lat: 25.5736, lng: 91.8893, rail: "Guwahati (100 km)", airport: "Shillong Airport, Umroi (30 km)",
        nearby: "Ward's Lake, Don Bosco Museum, Shillong Peak", featured: true
    }),
    makePlace({
        title: "Our Lady of Lourdes Church (Tiruchirappalli)",
        religion: "Christianity", state: "Tamil Nadu", city: "Tiruchirappalli", region: "South",
        description: "Striking white Gallo-Catholic church with soaring spires built in 1840 near the historic Rockfort precinct.",
        lat: 10.8286, lng: 78.6980, rail: "Tiruchirappalli Junction (5 km)", airport: "Tiruchirappalli Airport (9 km)",
        nearby: "Rockfort, Srirangam, St. Joseph's College"
    }),

    // ================= BUDDHISM (12 Iconic Additions) =================
    makePlace({
        title: "Rumtek Monastery",
        religion: "Buddhism", state: "Sikkim", city: "Gangtok", region: "Northeast",
        description: "Grand Tibetan Buddhist monastery overlooking Gangtok, renowned for vibrant murals, golden stupa, and chanting halls.",
        lat: 27.2886, lng: 88.5612, rail: "New Jalpaiguri (120 km)", airport: "Pakyong / Bagdogra Airport (35–125 km)",
        nearby: "Enchey Monastery, Namgyal Institute of Tibetology, Gangtok", featured: true
    }),
    makePlace({
        title: "Tawang Monastery",
        religion: "Buddhism", state: "Arunachal Pradesh", city: "Tawang", region: "Northeast",
        description: "India's largest Buddhist monastery, perched dramatically at 3,000 m in the Eastern Himalayas of Arunachal Pradesh.",
        lat: 27.5861, lng: 91.8594, rail: "Rangapara / Guwahati", airport: "Tezpur Airport (320 km via mountain road)",
        nearby: "Sela Pass, Tawang War Memorial, Madhuri Lake", featured: true
    }),
    makePlace({
        title: "Thiksey Monastery",
        religion: "Buddhism", state: "Ladakh", city: "Leh", region: "North",
        description: "Twelve-storey hilltop monastery in the Indus Valley famed for its colossal Maitreya Buddha statue and dawn prayers.",
        lat: 34.0566, lng: 77.6673, rail: "Jammu Tawi (road link)", airport: "Kushok Bakula Rimpochee Airport, Leh (19 km)",
        nearby: "Hemis Monastery, Shey Palace, Pangong Lake"
    }),
    makePlace({
        title: "Key Monastery (Spiti Valley)",
        religion: "Buddhism", state: "Himachal Pradesh", city: "Spiti", region: "North",
        description: "Centuries-old terraced Tibetan monastery perched at 4,166 m above the Spiti River in Himachal Pradesh.",
        lat: 32.2977, lng: 78.0119, rail: "Shimla / Joginder Nagar", airport: "Bhuntar Airport, Kullu (250 km)",
        nearby: "Kibber Village, Kaza, Tabo Monastery"
    }),
    makePlace({
        title: "Tabo Monastery",
        religion: "Buddhism", state: "Himachal Pradesh", city: "Spiti", region: "North",
        description: "Founded in 996 CE, celebrated as the oldest continuously functioning Buddhist monastery in India and the Himalayas.",
        lat: 32.0947, lng: 78.3822, rail: "Shimla (road link)", airport: "Shimla / Kullu Airport",
        nearby: "Dhankar Monastery, Pin Valley, Key Monastery"
    }),
    makePlace({
        title: "Diskit Monastery (Nubra Valley)",
        religion: "Buddhism", state: "Ladakh", city: "Nubra", region: "North",
        description: "Oldest and largest monastery in Ladakh's Nubra Valley, crowned by a towering 32 m Maitreya Buddha statue.",
        lat: 34.5425, lng: 77.5608, rail: "Jammu Tawi (road link)", airport: "Leh Airport (115 km via Khardung La)",
        nearby: "Hunder Sand Dunes, Shyok River, Samstanling Monastery"
    }),
    makePlace({
        title: "Namgyal Monastery (McLeod Ganj)",
        religion: "Buddhism", state: "Himachal Pradesh", city: "Dharamshala", region: "North",
        description: "Heart of Tibetan Buddhist learning and meditation in the Dhauladhar foothills within the Tsuglagkhang complex.",
        lat: 32.2256, lng: 76.3257, rail: "Pathankot Junction (85 km)", airport: "Kangra Airport (20 km)",
        nearby: "Tibet Museum, St. John in the Wilderness, Triund"
    }),
    makePlace({
        title: "Enchey Monastery",
        religion: "Buddhism", state: "Sikkim", city: "Gangtok", region: "Northeast",
        description: "Peaceful 200-year-old hilltop Nyingma monastery above Gangtok surrounded by prayer flags and pine groves.",
        lat: 27.3358, lng: 88.6191, rail: "New Jalpaiguri (125 km)", airport: "Bagdogra / Pakyong Airport",
        nearby: "MG Marg, Do Drul Chorten, Rumtek Monastery"
    }),
    makePlace({
        title: "Ajanta Caves",
        religion: "Buddhism", state: "Maharashtra", city: "Jalgaon / Aurangabad", region: "West",
        description: "UNESCO World Heritage rock-cut Buddhist chaityas and viharas (2nd c. BCE – 6th c. CE) preserving exquisite ancient murals.",
        lat: 20.5519, lng: 75.7033, rail: "Jalgaon Junction (60 km)", airport: "Aurangabad Airport (100 km)",
        nearby: "Ellora Caves, Grishneshwar, Bibi Ka Maqbara", featured: true
    }),
    makePlace({
        title: "Shravasti (Jetavana Monastery)",
        religion: "Buddhism", state: "Uttar Pradesh", city: "Shravasti", region: "North",
        description: "Serene Buddhist pilgrimage site where the Buddha spent numerous monsoon retreats (vassa) teaching compassion.",
        lat: 27.5150, lng: 82.0497, rail: "Balrampur (17 km) / Gonda (45 km)", airport: "Shravasti / Lucknow Airport (170 km)",
        nearby: "Anandabodhi Tree, Sahet-Mahet, Kushinagar", circuits: ["buddhist-circuit"]
    }),
    makePlace({
        title: "Vikramashila Mahavihara",
        religion: "Buddhism", state: "Bihar", city: "Bhagalpur", region: "East",
        description: "Archaeological remains of a renowned Pala-era Buddhist monastic university featuring a central terraced stupa.",
        lat: 25.3245, lng: 87.2870, rail: "Kahalgaon Station (13 km)", airport: "Patna / Deoghar Airport",
        nearby: "Bhagalpur, Mandar Hill, Nalanda"
    }),
    makePlace({
        title: "Deekshabhoomi (Nagpur)",
        religion: "Buddhism", state: "Maharashtra", city: "Nagpur", region: "Central",
        description: "Iconic monumental white stupa where Dr. B. R. Ambedkar embraced Buddhism with hundreds of thousands of followers in 1956.",
        lat: 21.1281, lng: 79.0669, rail: "Nagpur Junction (4 km)", airport: "Dr. Babasaheb Ambedkar Intl Airport (7 km)",
        nearby: "Dragon Palace Temple, Ambazari Lake, Sitabuldi Fort", featured: true
    }),

    // ================= JAINISM (12 Iconic Additions) =================
    makePlace({
        title: "Sammed Shikharji (Parasnath Hill)",
        religion: "Jainism", state: "Jharkhand", city: "Giridih", region: "East",
        description: "Revered forested mountain peak where twenty of the twenty-four Jain Tirthankaras are believed to have attained liberation.",
        lat: 23.9617, lng: 86.1302, rail: "Parasnath Railway Station (18 km)", airport: "Deoghar / Ranchi Airport",
        nearby: "Madhuban Jain Temples, Bhomiyaji Maharaj Shrine", featured: true, circuits: ["jain-tirtha-circuit"]
    }),
    makePlace({
        title: "Pawapuri Jal Mandir",
        religion: "Jainism", state: "Bihar", city: "Nalanda", region: "East",
        description: "Radiant white marble Jain shrine standing at the centre of a serene lotus pond marking Lord Mahavira's liberation.",
        lat: 25.0914, lng: 85.5349, rail: "Pawapuri Road (5 km)", airport: "Gaya Intl Airport (85 km)",
        nearby: "Nalanda, Rajgir, Kundalpur (Nalanda)", featured: true
    }),
    makePlace({
        title: "Girnar Jain Temples (Junagadh)",
        religion: "Jainism", state: "Gujarat", city: "Junagadh", region: "West",
        description: "Exquisite ancient marble Jain shrines perched high on sacred Mount Girnar associated with Lord Neminatha.",
        lat: 21.5282, lng: 70.5280, rail: "Junagadh Junction (5 km)", airport: "Rajkot / Keshod Airport",
        nearby: "Uparkot Fort, Gir National Park, Somnath"
    }),
    makePlace({
        title: "Nakoda Ji Jain Temple",
        religion: "Jainism", state: "Rajasthan", city: "Balotra", region: "West",
        description: "Tranquil desert-hill Jain pilgrimage complex in Barmer/Balotra region dedicated to Lord Parshvanatha.",
        lat: 25.7889, lng: 72.1640, rail: "Balotra Junction (13 km)", airport: "Jodhpur Airport (110 km)",
        nearby: "Jodhpur, Osian Temples, Barmer"
    }),
    makePlace({
        title: "Kulpakji (Kolanupaka) Jain Temple",
        religion: "Jainism", state: "Telangana", city: "Yadadri Bhuvanagiri", region: "South",
        description: "2,000-year-old Shvetambara Jain tirtha in Telangana rebuilt in carved red sandstone and white marble.",
        lat: 17.6305, lng: 79.0189, rail: "Aler Railway Station (6 km)", airport: "Hyderabad Airport (95 km)",
        nearby: "Yadadri Temple, Bhongir Fort, Warangal"
    }),
    makePlace({
        title: "Thousand Pillar Temple (Moodabidri)",
        religion: "Jainism", state: "Karnataka", city: "Moodabidri", region: "South",
        description: "Historic 1430 Saavira Kambada Basadi in coastal Karnataka where no two of the 1,000 carved pillars match.",
        lat: 13.0699, lng: 74.9963, rail: "Mangaluru Central (35 km)", airport: "Mangaluru Intl Airport (25 km)",
        nearby: "Karkala Bahubali, Dharmasthala, Udupi"
    }),
    makePlace({
        title: "Karkala Bahubali Statue",
        religion: "Jainism", state: "Karnataka", city: "Karkala", region: "South",
        description: "1432 monolithic granite statue of Gommateshwara Bahubali standing 42 feet tall atop a peaceful rocky hill.",
        lat: 13.2145, lng: 74.9922, rail: "Udupi / Mangaluru (38–52 km)", airport: "Mangaluru Intl Airport (48 km)",
        nearby: "Chaturmukha Basadi, Moodabidri, Udupi"
    }),
    makePlace({
        title: "Mangi-Tungi Jain Tirtha",
        religion: "Jainism", state: "Maharashtra", city: "Nashik", region: "West",
        description: "Twin-peaked Sahyadri Digambar Jain sanctuary featuring rock-cut caves and the towering Statue of Ahimsa.",
        lat: 20.8407, lng: 74.0937, rail: "Manmad / Nashik Road (95–125 km)", airport: "Nashik Airport (100 km)",
        nearby: "Satana, Trimbakeshwar, Ellora"
    }),
    makePlace({
        title: "Kesariyaji (Rishabhdeo) Jain Temple",
        religion: "Jainism", state: "Rajasthan", city: "Udaipur", region: "West",
        description: "Venerated southern Rajasthan pilgrimage temple dedicated to Lord Rishabhdev, visited harmoniously by Jain, Hindu, and Bhil devotees.",
        lat: 24.0886, lng: 73.6947, rail: "Udaipur City (65 km)", airport: "Udaipur Airport (80 km)",
        nearby: "Udaipur, Eklingji, Dungarpur"
    }),
    makePlace({
        title: "Bawangaja (Chulgiri)",
        religion: "Jainism", state: "Madhya Pradesh", city: "Barwani", region: "Central",
        description: "Renowned Satpura hill Jain sanctuary featuring a remarkable 84-foot rock-cut statue of Lord Adinatha.",
        lat: 22.0080, lng: 74.8898, rail: "Indore Junction (150 km)", airport: "Indore Airport (155 km)",
        nearby: "Maheshwar, Omkareshwar, Mandu"
    }),
    makePlace({
        title: "Kumbhoj Bahubali",
        religion: "Jainism", state: "Maharashtra", city: "Kolhapur", region: "West",
        description: "Tranquil hilltop Jain tirtha in southern Maharashtra featuring gleaming white marble shrines and serene views.",
        lat: 16.7591, lng: 74.3849, rail: "Hatkanangale / Kolhapur (10–27 km)", airport: "Kolhapur Airport (25 km)",
        nearby: "Mahalaxmi Temple Kolhapur, Panhala Fort"
    }),
    makePlace({
        title: "Mahavir Ji (Chandangaon)",
        religion: "Jainism", state: "Rajasthan", city: "Karauli", region: "West",
        description: "Major Digambar Jain shrine on the banks of the Gambhir River in eastern Rajasthan welcoming pilgrims year-round.",
        lat: 26.6970, lng: 76.9259, rail: "Shri Mahavirji Station (7 km)", airport: "Jaipur Airport (160 km)",
        nearby: "Karauli, Ranthambore, Bharatpur"
    }),

    // ================= JUDAISM (9 Iconic Additions) =================
    makePlace({
        title: "Magen Abraham Synagogue",
        religion: "Judaism", subTradition: "Bene Israel Heritage", state: "Gujarat", city: "Ahmedabad", region: "West",
        description: "1934 Bene Israel heritage synagogue in Ahmedabad combining Art Deco geometry with traditional Jewish sanctuary design.",
        lat: 23.0211, lng: 72.5879, rail: "Ahmedabad Junction (2 km)", airport: "Sardar Vallabhbhai Patel Intl Airport (10 km)",
        nearby: "Sabarmati Ashram, Sidi Saiyyed Mosque, Adalaj Stepwell", image: IMG.Synagogue
    }),
    makePlace({
        title: "Ohel David Synagogue (Pune)",
        religion: "Judaism", subTradition: "Baghdadi Jewish Heritage", state: "Maharashtra", city: "Pune", region: "West",
        description: "Striking 1867 red-brick Gothic Revival synagogue in Pune Camp built by David Sassoon — locally known as Lal Deval.",
        lat: 18.5236, lng: 73.8768, rail: "Pune Junction (1.5 km)", airport: "Pune Airport (9 km)",
        nearby: "Aga Khan Palace, Shaniwar Wada, St. Mary's Church Pune", image: IMG.Synagogue, featured: true
    }),
    makePlace({
        title: "Beth El Synagogue (Kolkata)",
        religion: "Judaism", subTradition: "Baghdadi Jewish Heritage", state: "West Bengal", city: "Kolkata", region: "East",
        description: "1856 heritage synagogue in Kolkata's Burrabazar quarter showcasing neoclassical columns and stained-glass windows.",
        lat: 22.5784, lng: 88.3536, rail: "Howrah Junction (3.5 km)", airport: "Netaji Subhas Chandra Bose Intl Airport (16 km)",
        nearby: "Magen David Synagogue, Armenian Church, Howrah Bridge", image: IMG.Synagogue
    }),
    makePlace({
        title: "Mala Synagogue (Thrissur)",
        religion: "Judaism", subTradition: "Malabar Jewish Heritage", state: "Kerala", city: "Thrissur", region: "South",
        description: "Historic Malabar Jewish heritage site in Mala, Kerala, preserved as part of the Muziris intercultural heritage trail.",
        lat: 10.2512, lng: 76.2654, rail: "Chalakudy Station (14 km)", airport: "Cochin Intl Airport (28 km)",
        nearby: "Cheraman Juma Masjid, Chendamangalam Synagogue, Fort Kochi", image: IMG.Synagogue
    }),
    makePlace({
        title: "Shaar Hashamaim Synagogue",
        religion: "Judaism", subTradition: "Bene Israel Heritage", state: "Maharashtra", city: "Thane", region: "West",
        description: "Long-standing 1879 Bene Israel synagogue in Thane continuing community prayer traditions in the Mumbai metropolitan region.",
        lat: 19.1931, lng: 72.9760, rail: "Thane Station (1 km)", airport: "Chhatrapati Shivaji Maharaj Intl Airport (23 km)",
        nearby: "Upvan Lake, Kopineshwar Temple, Sanjay Gandhi National Park", image: IMG.Synagogue
    }),
    makePlace({
        title: "Chendamangalam Synagogue",
        religion: "Judaism", subTradition: "Malabar Jewish Heritage", state: "Kerala", city: "Ernakulam", region: "South",
        description: "Restored 1614 Kerala synagogue museum part of the Muziris Heritage Project celebrating centuries of coexistence.",
        lat: 10.1753, lng: 76.2335, rail: "Aluva Station (16 km)", airport: "Cochin Intl Airport (24 km)",
        nearby: "Paliam Palace, Paravur Synagogue, Cheraman Juma Masjid", image: IMG.Synagogue
    }),
    makePlace({
        title: "Paravur Synagogue",
        religion: "Judaism", subTradition: "Malabar Jewish Heritage", state: "Kerala", city: "North Paravur", region: "South",
        description: "Historic 1616 synagogue restored as the Kerala Jews History Museum showcasing coastal maritime and cultural history.",
        lat: 10.1456, lng: 76.2248, rail: "Aluva Station (15 km)", airport: "Cochin Intl Airport (22 km)",
        nearby: "Chendamangalam Synagogue, Kottakkavu Church, Fort Kochi", image: IMG.Synagogue
    }),
    makePlace({
        title: "Kadavumbhagam Ernakulam Synagogue",
        religion: "Judaism", subTradition: "Malabar Jewish Heritage", state: "Kerala", city: "Kochi", region: "South",
        description: "Historic Malabar Jewish synagogue in Ernakulam Market featuring ornate carved teakwood and traditional lamps.",
        lat: 9.9781, lng: 76.2775, rail: "Ernakulam Junction (2.5 km)", airport: "Cochin Intl Airport (32 km)",
        nearby: "Paradesi Synagogue, Marine Drive Kochi, Fort Kochi", image: IMG.Synagogue
    }),
    makePlace({
        title: "Magen Hassidim Synagogue",
        religion: "Judaism", subTradition: "Bene Israel Heritage", state: "Maharashtra", city: "Mumbai", region: "West",
        description: "Largest Bene Israel synagogue in Mumbai, consecrated in 1931 in Agripada with graceful arched interiors.",
        lat: 18.9762, lng: 72.8286, rail: "Mumbai Central (1.5 km)", airport: "Chhatrapati Shivaji Maharaj Intl Airport (19 km)",
        nearby: "Haji Ali Dargah, Byculla Zoo, Keneseth Eliyahoo Synagogue", image: IMG.Synagogue
    }),

    // ================= ZOROASTRIANISM / PARSI (8 Iconic Additions) =================
    makePlace({
        title: "Dadyseth Atash Behram (Mumbai)",
        religion: "Zoroastrianism (Parsi)", subTradition: "Parsi Fire Temple", state: "Maharashtra", city: "Mumbai", region: "West",
        description: "Historic 1783 Zoroastrian fire temple in Mumbai's Fanaswadi precinct (outer heritage appreciation for non-Zoroastrians).",
        lat: 18.9502, lng: 72.8254, rail: "Marine Lines / Charni Road (0.8 km)", airport: "Chhatrapati Shivaji Maharaj Intl Airport (22 km)",
        nearby: "Marine Drive, Mani Bhavan, Flora Fountain", image: IMG.Parsi
    }),
    makePlace({
        title: "Wadia Atash Behram (Mumbai)",
        religion: "Zoroastrianism (Parsi)", subTradition: "Parsi Fire Temple", state: "Maharashtra", city: "Mumbai", region: "West",
        description: "Distinguished 1830 neoclassical Zoroastrian Atash Behram near Dhobi Talao (inner sanctum reserved for Zoroastrians).",
        lat: 18.9438, lng: 72.8286, rail: "Marine Lines (0.5 km)", airport: "Chhatrapati Shivaji Maharaj Intl Airport (22 km)",
        nearby: "Kala Ghoda, St. Thomas Cathedral, Girgaon Chowpatty", image: IMG.Parsi
    }),
    makePlace({
        title: "Anjuman Atash Behram (Mumbai)",
        religion: "Zoroastrianism (Parsi)", subTradition: "Parsi Fire Temple", state: "Maharashtra", city: "Mumbai", region: "West",
        description: "Grand 1897 Persepolitan-inspired Zoroastrian fire temple in Marine Lines (exterior viewing only for general visitors).",
        lat: 18.9457, lng: 72.8270, rail: "Marine Lines (0.4 km)", airport: "Chhatrapati Shivaji Maharaj Intl Airport (22 km)",
        nearby: "Wadia Atash Behram, Horniman Circle, Chhatrapati Shivaji Terminus", image: IMG.Parsi
    }),
    makePlace({
        title: "Navsari Atash Behram",
        religion: "Zoroastrianism (Parsi)", subTradition: "Parsi Fire Temple", state: "Gujarat", city: "Navsari", region: "West",
        description: "Revered Zoroastrian heritage town in southern Gujarat known for centuries-old Parsi fire temples, libraries, and museums.",
        lat: 20.9467, lng: 72.9270, rail: "Navsari Railway Station (2 km)", airport: "Surat Airport (38 km)",
        nearby: "Dandi Beach, Udvada, Meherjirana Library", image: IMG.Parsi, featured: true
    }),
    makePlace({
        title: "Sanjan Stambh Memorial",
        religion: "Zoroastrianism (Parsi)", subTradition: "Parsi Heritage Monument", state: "Gujarat", city: "Sanjan", region: "West",
        description: "Open heritage memorial column commemorating the historic landing and peaceful welcome of Zoroastrians in Gujarat.",
        lat: 20.1930, lng: 72.8012, rail: "Sanjan Railway Station (3 km)", airport: "Surat Airport (130 km)",
        nearby: "Udvada, Daman, Nargol Beach", image: IMG.Parsi, featured: true
    }),
    makePlace({
        title: "Modi Atash Behram (Surat)",
        religion: "Zoroastrianism (Parsi)", subTradition: "Parsi Fire Temple", state: "Gujarat", city: "Surat", region: "West",
        description: "Prominent 1823 Zoroastrian fire temple in Surat's historic Parsi precinct (exterior viewing for non-Zoroastrians).",
        lat: 21.1959, lng: 72.8260, rail: "Surat Railway Station (3 km)", airport: "Surat Airport (14 km)",
        nearby: "Dutch Garden, Surat Castle, Navsari", image: IMG.Parsi
    }),
    makePlace({
        title: "Banaji Atash Behram (Mumbai)",
        religion: "Zoroastrianism (Parsi)", subTradition: "Parsi Fire Temple", state: "Maharashtra", city: "Mumbai", region: "West",
        description: "Historic 1845 Atash Behram in Charni Road showcasing traditional Parsi architectural artistry (exterior viewing).",
        lat: 18.9532, lng: 72.8180, rail: "Charni Road Station (0.4 km)", airport: "Chhatrapati Shivaji Maharaj Intl Airport (21 km)",
        nearby: "Girgaon Chowpatty, Marine Drive, Mani Bhavan", image: IMG.Parsi
    }),
    makePlace({
        title: "Vakil Atash Behram (Surat)",
        religion: "Zoroastrianism (Parsi)", subTradition: "Parsi Fire Temple", state: "Gujarat", city: "Surat", region: "West",
        description: "Revered 1823 Shehenshahi Zoroastrian fire temple in Surat sustaining centuries of Parsi heritage in Gujarat.",
        lat: 21.1942, lng: 72.8232, rail: "Surat Railway Station (3.5 km)", airport: "Surat Airport (14 km)",
        nearby: "Modi Atash Behram, Tapi Riverfront, Navsari", image: IMG.Parsi
    }),

    // ================= BAHÁ'Í FAITH (4 Iconic Additions) =================
    makePlace({
        title: "New Era High School & Bahá'í Centre (Panchgani)",
        religion: "Bahá'í Faith", subTradition: "Bahá'í Education & Heritage", state: "Maharashtra", city: "Panchgani", region: "West",
        description: "Serene Sahyadri hill centre inspired by Bahá'í ideals of world citizenship, unity, and service since 1945.",
        lat: 17.9265, lng: 73.7972, rail: "Satara / Pune (50–100 km)", airport: "Pune Airport (105 km)",
        nearby: "Table Land Panchgani, Mahabaleshwar, Mapro Garden", image: IMG["Other Traditions"], featured: true
    }),
    makePlace({
        title: "Barli Development Institute (Indore)",
        religion: "Bahá'í Faith", subTradition: "Bahá'í Service Institute", state: "Madhya Pradesh", city: "Indore", region: "Central",
        description: "Internationally recognized Bahá'í-inspired institute advancing rural women's education, sustainability, and harmony.",
        lat: 22.6812, lng: 75.8732, rail: "Indore Junction (8 km)", airport: "Devi Ahilya Bai Airport, Indore (14 km)",
        nearby: "Rajwada Palace, Kanch Mandir, Omkareshwar", image: IMG["Other Traditions"]
    }),
    makePlace({
        title: "Bahá'í House of Worship Site (Bihar Sharif)",
        religion: "Bahá'í Faith", subTradition: "Planned Sanctuary", state: "Bihar", city: "Bihar Sharif", region: "East",
        description: "Designated site for India's future local Bahá'í House of Worship dedicated to peace, unity, and community service.",
        lat: 25.2048, lng: 85.5174, rail: "Bihar Sharif Junction (3 km)", airport: "Patna Airport (72 km)",
        nearby: "Nalanda, Pawapuri Jal Mandir, Rajgir", image: IMG["Other Traditions"]
    }),
    makePlace({
        title: "Bahá'í Information Centre (Jaipur)",
        religion: "Bahá'í Faith", subTradition: "Community Centre", state: "Rajasthan", city: "Jaipur", region: "West",
        description: "Welcoming gathering space hosting interfaith dialogues, devotional reflections, and educational programs in Jaipur.",
        lat: 26.8982, lng: 75.8065, rail: "Jaipur Junction (6 km)", airport: "Jaipur Intl Airport (10 km)",
        nearby: "Birla Mandir Jaipur, Moti Doongri, Albert Hall Museum", image: IMG["Other Traditions"]
    }),

    // ================= INTERFAITH & UNIVERSAL (5 Iconic Additions) =================
    makePlace({
        title: "Matrimandir (Auroville)",
        religion: "Interfaith & Universal", subTradition: "Universal / Contemplative", state: "Puducherry", city: "Auroville", region: "South",
        description: "Golden geodesic sphere of quiet concentration dedicated to human unity — welcoming visitors by prior advance pass.",
        lat: 12.0069, lng: 79.8105, rail: "Puducherry Station (12 km)", airport: "Puducherry Airport (10 km)",
        nearby: "Sri Aurobindo Ashram, Promenade Beach, Basilica of the Sacred Heart", image: IMG["Other Traditions"], featured: true
    }),
    makePlace({
        title: "Sri Aurobindo Ashram (Puducherry)",
        religion: "Interfaith & Universal", subTradition: "Integral Yoga / Contemplative", state: "Puducherry", city: "Puducherry", region: "South",
        description: "Serene courtyard sanctuary in Puducherry's White Town dedicated to contemplative practice and inner peace.",
        lat: 11.9369, lng: 79.8342, rail: "Puducherry Station (2 km)", airport: "Puducherry Airport (6 km)",
        nearby: "Matrimandir, Promenade Beach, Immaculate Conception Cathedral", image: IMG["Other Traditions"]
    }),
    makePlace({
        title: "Shirdi Sai Baba Sansthan",
        religion: "Interfaith & Universal", subTradition: "Syncretic / Sabka Malik Ek", state: "Maharashtra", city: "Shirdi", region: "West",
        description: "Beloved pilgrimage town honouring Sai Baba of Shirdi, whose teachings ('Sabka Malik Ek') unite devotees across all faiths.",
        lat: 19.7662, lng: 74.4762, rail: "Sainagar Shirdi Station (3 km)", airport: "Shirdi Airport (15 km)",
        nearby: "Dwarkamai Masjid, Chavadi, Shani Shingnapur", image: IMG["Other Traditions"], featured: true
    }),
    makePlace({
        title: "Kabir Chaura Math (Varanasi)",
        religion: "Interfaith & Universal", subTradition: "Bhakti-Sufi Heritage", state: "Uttar Pradesh", city: "Varanasi", region: "North",
        description: "Historic monastery marking the home of mystic poet-saint Sant Kabir, whose verses transcend religious boundaries.",
        lat: 25.3204, lng: 83.0080, rail: "Varanasi Junction (3.5 km)", airport: "Lal Bahadur Shastri Airport (23 km)",
        nearby: "Kashi Vishwanath Dham, Sarnath, Manikarnika Ghat", image: IMG["Other Traditions"]
    }),
    makePlace({
        title: "Sevagram Ashram (Wardha)",
        religion: "Interfaith & Universal", subTradition: "Sarva Dharma Sambhava", state: "Maharashtra", city: "Wardha", region: "Central",
        description: "Simple serene ashram of Mahatma Gandhi celebrating non-violence, daily interfaith prayer, and service.",
        lat: 20.7336, lng: 78.6626, rail: "Wardha Junction (8 km)", airport: "Nagpur Airport (75 km)",
        nearby: "Paunar Ashram, Deekshabhoomi Nagpur", image: IMG["Other Traditions"]
    }),

    // ================= EXTRA REGIONAL GEMS ACROSS ALL OTHER 6 FAITHS (+19) =================
    makePlace({
        title: "Kailasanathar Temple (Kanchipuram)",
        religion: "Hinduism", state: "Tamil Nadu", city: "Kanchipuram", region: "South",
        description: "Oldest surviving Pallava sandstone structure in Kanchipuram (c. 700 CE) with serene pillared shrines.",
        lat: 12.8422, lng: 79.6897, rail: "Kanchipuram Station (2 km)", airport: "Chennai Intl Airport (65 km)",
        nearby: "Ekambareswarar Temple, Kamakshi Amman Temple"
    }),
    makePlace({
        title: "Kamakshi Amman Temple",
        religion: "Hinduism", state: "Tamil Nadu", city: "Kanchipuram", region: "South",
        description: "Ancient Shakti sanctuary anchoring the historic temple city of Kanchipuram in Tamil Nadu.",
        lat: 12.8407, lng: 79.7032, rail: "Kanchipuram Station (1.5 km)", airport: "Chennai Intl Airport (65 km)",
        nearby: "Kailasanathar Temple, Varadharaja Perumal Temple"
    }),
    makePlace({
        title: "Chamundeshwari Temple (Mysuru)",
        religion: "Hinduism", state: "Karnataka", city: "Mysuru", region: "South",
        description: "Hilltop Shakti Peetha overlooking Mysuru city from the scenic summit of Chamundi Hill.",
        lat: 12.2725, lng: 76.6705, rail: "Mysuru Junction (13 km)", airport: "Mysuru Airport (15 km)",
        nearby: "Mysore Palace, St. Philomena's Cathedral, Nandi Statue"
    }),
    makePlace({
        title: "Mahalaxmi (Ambabai) Temple",
        religion: "Hinduism", state: "Maharashtra", city: "Kolhapur", region: "West",
        description: "Historic Shakti Peetha in Kolhapur built in Chalukyan stone architecture visited by pilgrims across Maharashtra.",
        lat: 16.6950, lng: 74.2229, rail: "Kolhapur Railway Station (3 km)", airport: "Kolhapur Airport (10 km)",
        nearby: "Rankala Lake, New Palace, Kumbhoj Bahubali"
    }),
    makePlace({
        title: "Kaal Bhairav Temple (Ujjain)",
        religion: "Hinduism", state: "Madhya Pradesh", city: "Ujjain", region: "Central",
        description: "Ancient guardian shrine of Ujjain situated along the sacred Shipra River near Mahakaleshwar.",
        lat: 23.2266, lng: 75.7886, rail: "Ujjain Junction (7 km)", airport: "Indore Airport (60 km)",
        nearby: "Mahakaleshwar Jyotirlinga, Ram Ghat, Harsiddhi Mata"
    }),
    makePlace({
        title: "Shah-e-Hamdan (Khanqah-e-Moula)",
        religion: "Islam", subTradition: "Sufi Heritage Mosque", state: "Jammu & Kashmir", city: "Srinagar", region: "North",
        description: "14th-century wooden Sufi khanqah on the Jhelum River famed for papier-mâché interiors and Kashmiri craftsmanship.",
        lat: 34.0867, lng: 74.8058, rail: "Srinagar Railway Station (13 km)", airport: "Srinagar Intl Airport (14 km)",
        nearby: "Jamia Masjid Srinagar, Hazratbal Shrine, Dal Lake"
    }),
    makePlace({
        title: "Dargah of Salim Chishti (Fatehpur Sikri)",
        religion: "Islam", subTradition: "Sufi (Chishti Order)", state: "Uttar Pradesh", city: "Agra", region: "North",
        description: "Radiant white-marble Sufi mausoleum inside the UNESCO World Heritage courtyard of Fatehpur Sikri near Agra.",
        lat: 27.0945, lng: 77.6679, rail: "Agra Cantt (38 km)", airport: "Agra Airport (35 km)",
        nearby: "Buland Darwaza, Jama Masjid Fatehpur Sikri, Taj Mahal", featured: true
    }),
    makePlace({
        title: "Masjid-e-Ala (Srirangapatna)",
        religion: "Islam", subTradition: "Historic Mosque", state: "Karnataka", city: "Mandya", region: "South",
        description: "Graceful 1787 twin-minaret mosque within the historic island fortress town of Srirangapatna near Mysuru.",
        lat: 12.4235, lng: 76.6852, rail: "Srirangapatna Station (1 km)", airport: "Mysuru Airport (24 km)",
        nearby: "Ranganathaswamy Temple, Daria Daulat Bagh, Mysuru"
    }),
    makePlace({
        title: "Khuldabad Sufi Dargah Precinct",
        religion: "Islam", subTradition: "Sufi (Chishti Order)", state: "Maharashtra", city: "Chhatrapati Sambhajinagar", region: "West",
        description: "Historic 'Valley of Saints' housing revered Chishti Sufi shrines minutes from the Ellora Caves.",
        lat: 20.0110, lng: 75.1890, rail: "Aurangabad Station (25 km)", airport: "Aurangabad Airport (30 km)",
        nearby: "Ellora Caves, Grishneshwar Jyotirlinga, Daulatabad Fort"
    }),
    makePlace({
        title: "Gurdwara Nada Sahib",
        religion: "Sikhism", state: "Haryana", city: "Panchkula", region: "North",
        description: "Serene Shivalik-foothill shrine beside the Ghaggar River honouring Sri Guru Gobind Singh Ji's visit after Bhangani.",
        lat: 30.6908, lng: 76.8819, rail: "Chandigarh Junction (11 km)", airport: "Chandigarh Airport (18 km)",
        nearby: "Chandigarh Rock Garden, Sukhna Lake, Pinjore Gardens"
    }),
    makePlace({
        title: "Gurdwara Amb Sahib (Mohali)",
        religion: "Sikhism", state: "Punjab", city: "Mohali", region: "North",
        description: "Historic shrine associated with Sri Guru Har Rai Ji known for its peaceful courtyard and community Langar.",
        lat: 30.6974, lng: 76.7279, rail: "Mohali Railway Station (4 km)", airport: "Chandigarh Airport (12 km)",
        nearby: "Nada Sahib, Chandigarh Sukhna Lake"
    }),
    makePlace({
        title: "Gurdwara Majnu Ka Tilla",
        religion: "Sikhism", state: "Delhi", city: "New Delhi", region: "North",
        description: "Historic Yamuna riverbank shrine in North Delhi linked to Sri Guru Nanak Dev Ji and Sri Guru Hargobind Sahib Ji.",
        lat: 28.7024, lng: 77.2289, rail: "Old Delhi Junction (7 km)", airport: "Indira Gandhi Intl Airport (25 km)",
        nearby: "Delhi University North Campus, Red Fort, Sis Ganj Sahib"
    }),
    makePlace({
        title: "Basilica of the Sacred Heart of Jesus (Puducherry)",
        religion: "Christianity", state: "Puducherry", city: "Puducherry", region: "South",
        description: "1908 Gothic Revival terracotta-and-white minor basilica near Puducherry railway station featuring vivid stained glass.",
        lat: 11.9267, lng: 79.8286, rail: "Puducherry Station (0.4 km)", airport: "Puducherry Airport (6 km)",
        nearby: "Promenade Beach, Sri Aurobindo Ashram, Matrimandir"
    }),
    makePlace({
        title: "Church of St. Cajetan (Old Goa)",
        religion: "Christianity", state: "Goa", city: "Old Goa", region: "West",
        description: "17th-century UNESCO heritage church modelled after St. Peter's Basilica in Rome amid palm-lined Old Goa.",
        lat: 15.5059, lng: 73.9149, rail: "Karmali Station (3 km)", airport: "Dabolim Airport (28 km)",
        nearby: "Se Cathedral, Basilica of Bom Jesus, Viceroy's Arch"
    }),
    makePlace({
        title: "St. Andrew's Basilica (Arthunkal)",
        religion: "Christianity", state: "Kerala", city: "Alappuzha", region: "South",
        description: "Historic coastal minor basilica on the Arabian Sea hosting a beloved annual multi-faith feast each January.",
        lat: 9.6562, lng: 76.2923, rail: "Cherthala Station (8 km)", airport: "Cochin Intl Airport (65 km)",
        nearby: "Alappuzha Backwaters, Marari Beach, Fort Kochi"
    }),
    makePlace({
        title: "Shanti Stupa (Leh)",
        religion: "Buddhism", state: "Ladakh", city: "Leh", region: "North",
        description: "Gleaming white hilltop peace pagoda overlooking Leh valley and the surrounding Zanskar mountain range.",
        lat: 34.1739, lng: 77.5750, rail: "Jammu Tawi (road link)", airport: "Leh Airport (6 km)",
        nearby: "Leh Palace, Thiksey Monastery, Hemis Monastery"
    }),
    makePlace({
        title: "Do Drul Chorten Stupa (Gangtok)",
        religion: "Buddhism", state: "Sikkim", city: "Gangtok", region: "Northeast",
        description: "Striking white stupa encircled by 108 prayer wheels near the Namgyal Institute of Tibetology in Gangtok.",
        lat: 27.3159, lng: 88.6048, rail: "New Jalpaiguri (120 km)", airport: "Pakyong / Bagdogra Airport",
        nearby: "Rumtek Monastery, Enchey Monastery, Namgyal Institute"
    }),
    makePlace({
        title: "Chaturmukha Basadi (Karkala)",
        religion: "Jainism", state: "Karnataka", city: "Karkala", region: "South",
        description: "16th-century granite Jain temple standing on a rocky knoll with symmetrical doorways facing all four cardinal directions.",
        lat: 13.2111, lng: 74.9963, rail: "Udupi Station (38 km)", airport: "Mangaluru Intl Airport (48 km)",
        nearby: "Karkala Bahubali Statue, Moodabidri Thousand Pillar Temple"
    }),
    makePlace({
        title: "Parasnath Jain Temple (Kolkata)",
        religion: "Jainism", state: "West Bengal", city: "Kolkata", region: "East",
        description: "Ornate 1867 glass-mosaic and marble Shvetambara Jain temple complex set amid reflective gardens in North Kolkata.",
        lat: 22.6001, lng: 88.3749, rail: "Sealdah / Kolkata Station (3 km)", airport: "Netaji Subhas Chandra Bose Intl Airport (13 km)",
        nearby: "Dakshineswar, Belur Math, Magen David Synagogue"
    })
];

module.exports = { ADDITIONAL_PLACES };

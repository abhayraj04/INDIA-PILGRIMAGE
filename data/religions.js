// data/religions.js
// Equal, respectful metadata for all major religious & spiritual traditions of India.

const RELIGIONS = [
    {
        slug: "hinduism",
        name: "Hinduism",
        shortName: "Hindu",
        icon: "🛕",
        symbol: "ॐ",
        accent: "#B84A14",
        accentSoft: "#FDF1E8",
        tagline: "Ancient dhams, river ghats, jyotirlingas, and living temple traditions spanning the subcontinent.",
        heroImage: "https://s7ap1.scene7.com/is/image/incredibleindia/1-vaishno-devi-jammu-jk-attr-hero?qlt=82&ts=1726729280423",
        overview: "Hindu pilgrimage (tirtha-yatra) invites seekers to sacred riverbanks, Himalayan peaks, and historic temple towns where architecture, music, philosophy, and daily devotion intersect. Traditions include the Char Dham, twelve Jyotirlingas, Shakti Peethas, and ancient temple corridors from Kedarnath to Rameswaram.",
        history: "For millennia, Sanskrit texts and regional devotional movements (Bhakti) mapped India as a living sacred geography. Pilgrims travelled along river systems like the Ganga, Yamuna, Godavari, and Kaveri, sustaining towns such as Varanasi, Ayodhya, Dwarka, Puri, and Tirupati as centres of learning, art, and hospitality.",
        significance: "Pilgrimage emphasizes humility, gratitude, contemplation, and service (seva). Sacred cities welcome visitors year-round with dawn prayers (Mangala Aarti), evening lamp rituals along river ghats, and community food halls (Annadanam).",
        flagshipTitles: [
            "Kedarnath",
            "Badrinath",
            "Varanasi (Kashi)",
            "Tirupati (Sri Venkateswara Temple)",
            "Ayodhya (Shri Ram Janmabhoomi)",
            "Rameswaram (Ramanathaswamy Temple)",
            "Dwarka",
            "Puri Jagannath Temple"
        ],
        etiquette: [
            "Dress modestly, covering shoulders and knees; several South Indian shrines require traditional attire (dhoti, saree, or salwar with dupatta).",
            "Remove footwear at designated stands before entering temple premises.",
            "Respect photography rules — many inner sanctums (garbhagriha) prohibit cameras and phones.",
            "Wait patiently in queues and follow shrine-board registration rules for high-footfall sites."
        ],
        festivals: [
            { name: "Maha Shivratri", period: "February / March", note: "Night-long prayers at Shiva shrines and Jyotirlingas." },
            { name: "Rath Yatra", period: "June / July", note: "Grand chariot procession in Puri, Odisha." },
            { name: "Navratri & Durga Puja", period: "September / October", note: "Nine nights of devotion across India." },
            { name: "Diwali & Dev Deepawali", period: "October / November", note: "Festival of lights, illuminated ghats in Varanasi and Ayodhya." }
        ],
        travelTips: "Book official online darshan passes early for Tirupati, Kashi Vishwanath, and Kedarnath/Badrinath (Uttarakhand biometric registration required for Char Dham). Carry valid government photo ID."
    },
    {
        slug: "islam",
        name: "Islam",
        shortName: "Islam",
        icon: "☪️",
        symbol: "☪",
        accent: "#0E6245",
        accentSoft: "#EAF5F0",
        tagline: "Historic mosques, revered Sufi dargahs, timeless Qawwali, and enduring hospitality.",
        heroImage: "https://www.tripsavvy.com/thmb/eRyYu4TvGU_0an3ZXpYVAU6xV70=/960x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-458883319-5ae032ba1d64040037f70a8e.jpg",
        overview: "India's Islamic and Sufi heritage bridges architectural grandeur and deeply inclusive spiritual devotion. Monumental mosques like Delhi's Jama Masjid and Sufi shrines such as Ajmer Sharif, Hazrat Nizamuddin Dargah, and Haji Ali Dargah welcome seekers of every background seeking solace, poetry, and community.",
        history: "Islamic architecture and Sufi brotherhoods (Chishti, Qadiri, Naqshbandi, Suhrawardi) shaped Indian culture from the early medieval period onward. Sufi saints preached compassion, humility, and harmony across communities, leaving legacies of music (Qawwali), literature, and charity kitchens (langar/tabarruk).",
        significance: "Dargahs and historic mosques are living spaces of prayer, reflection, and generosity. Weekly Thursday evening Qawwali sessions and annual Urs commemorations bring together pilgrims from across India and the world.",
        flagshipTitles: [
            "Ajmer Sharif Dargah",
            "Haji Ali Dargah",
            "Jama Masjid",
            "Hazrat Nizamuddin Dargah",
            "Hazratbal Shrine",
            "Fatehpur Sikri (Dargah of Salim Chishti)"
        ],
        etiquette: [
            "Dress modestly with arms and legs covered; both men and women should cover their heads inside dargahs and prayer areas.",
            "Remove shoes before entering mosque courtyards and shrine halls (socks are fine in summer heat).",
            "Maintain quiet reverence during scheduled congregational prayers (namaz); non-worshippers may observe politely from designated areas.",
            "Avoid walking directly in front of someone who is praying, and seek permission before photographing worshippers."
        ],
        festivals: [
            { name: "Urs of Khwaja Moinuddin Chishti", period: "Rajab (Lunar)", note: "Six-day commemoration at Ajmer Sharif with continuous prayers and Qawwali." },
            { name: "Eid-ul-Fitr", period: "Shawwal (Lunar)", note: "Festive celebration concluding Ramadan with community prayers and charity." },
            { name: "Eid-ul-Adha", period: "Dhul Hijjah (Lunar)", note: "Festival honoring sacrifice, generosity, and care for those in need." },
            { name: "Urs of Hazrat Nizamuddin Auliya", period: "Rabi' al-Thani (Lunar)", note: "Beloved gathering in New Delhi featuring Sufi poetry and music." }
        ],
        travelTips: "Check tide timings before visiting Haji Ali Dargah in Mumbai (the causeway floods at high tide). Keep valuables secure in crowded bazaars near Ajmer Sharif and Jama Masjid, and prefer early mornings for peaceful visits."
    },
    {
        slug: "sikhism",
        name: "Sikhism",
        shortName: "Sikh",
        icon: "☬",
        symbol: "ੴ",
        accent: "#A66A04",
        accentSoft: "#FCF4E3",
        tagline: "Gurdwaras of radiant humility, continuous Kirtan, selfless Seva, and Langar for all.",
        heroImage: "https://cdn.educba.com/academy/wp-content/uploads/2022/12/Tips.jpg",
        overview: "Sikh Gurdwaras embody universal equality, hospitality, and devotion. From the shimmering waters of Sri Harmandir Sahib (Golden Temple) in Amritsar to the historic Five Takhts and the high-altitude sanctuary of Hemkund Sahib, every Gurdwara opens its doors to all humanity without distinction.",
        history: "Rooted in the teachings of Guru Nanak Dev Ji and the ten Sikh Gurus, Sikhism developed sacred institutions such as Pangat (sharing free community meals together) and Sangat (congregational fellowship). Five seats of temporal authority — the Panj Takhts — guide Sikh heritage across Punjab, Bihar, and Maharashtra.",
        significance: "Gurdwaras are places of living community service: free meals (Langar) cooked and served by volunteers, peaceful sarovars (sacred pools), and continuous recitation of the Guru Granth Sahib Ji (Gurbani Kirtan).",
        flagshipTitles: [
            "Golden Temple (Harmandir Sahib)",
            "Anandpur Sahib",
            "Takht Sri Patna Sahib",
            "Takht Sri Hazur Sahib",
            "Hemkund Sahib"
        ],
        etiquette: [
            "Cover your head respectfully at all times inside the Gurdwara complex (scarves/rumaals are provided free at entrances).",
            "Remove shoes and deposit them at the free Joda Ghar, and wash feet in the shallow trough before stepping onto the parikrama.",
            "Do not carry tobacco, alcohol, or intoxicants anywhere on Gurdwara premises.",
            "Sit humbly on the floor during Langar and accept only what you can finish so no food is wasted."
        ],
        festivals: [
            { name: "Vaisakhi (Khalsa Sajna Diwas)", period: "April 13 / 14", note: "Commemorates the founding of the Khalsa at Anandpur Sahib." },
            { name: "Guru Nanak Gurpurab", period: "November (Kartik Purnima)", note: "Illuminated Gurdwaras, Akhand Path, and Nagar Kirtan processions." },
            { name: "Hola Mohalla", period: "March", note: "Vibrant Sikh festival of courage, music, and heritage at Anandpur Sahib." },
            { name: "Bandhi Chhor Divas", period: "October / November", note: "Spectacular illumination of the Golden Temple in Amritsar." }
        ],
        travelTips: "Many major Gurdwaras offer clean, modest Sarai accommodations for pilgrims at nominal rates or free. Hemkund Sahib is open seasonally (usually late May to early October) and requires preparation for high altitude (4,632 m)."
    },
    {
        slug: "christianity",
        name: "Christianity",
        shortName: "Christian",
        icon: "✝️",
        symbol: "✝",
        accent: "#1E4478",
        accentSoft: "#EDF2FA",
        tagline: "Centuries-old basilicas, coastal shrines, hill chapels, and timeless choral heritage.",
        heroImage: "https://tse3.mm.bing.net/th/id/OIP.pXXjsO_oDTy8xDo-HbfVcAHaD4?rs=1&pid=ImgDetMain&o=7&rm=3",
        overview: "Christianity in India stretches back nearly two millennia, blending ancient St. Thomas traditions in South India with Baroque basilicas in Goa, Marian pilgrimage sanctuaries like Velankanni, and stately neo-Gothic cathedrals in Delhi, Mumbai, Kolkata, and Shillong.",
        history: "Tradition holds that St. Thomas the Apostle arrived on the Malabar coast of Kerala in 52 CE and later preached in Tamil Nadu. In the 16th century, coastal heritage sites such as the Basilica of Bom Jesus in Old Goa added distinctive architectural and liturgical layers to India's spiritual tapestry.",
        significance: "Christian pilgrimage centers across India emphasize peace, healing, charity, and community fellowship. Annual feasts draw millions of devotees of all faiths seeking blessings and quiet reflection.",
        flagshipTitles: [
            "Basilica of Bom Jesus",
            "Velankanni Church",
            "St. Thomas Mount",
            "San Thome Basilica",
            "Sacred Heart Cathedral",
            "St. Paul's Cathedral"
        ],
        etiquette: [
            "Dress modestly with shoulders and knees covered; remove hats when entering sanctuaries.",
            "Maintain silence inside churches, especially during Holy Mass, confession, or personal prayer.",
            "Turn off phone ringers and avoid flash photography inside historic shrines and relic chapels.",
            "If you are not receiving Communion, you may remain respectfully seated during the liturgy."
        ],
        festivals: [
            { name: "Feast of Our Lady of Good Health", period: "August 29 – September 8", note: "Major Marian pilgrimage gathering at Velankanni Basilica, Tamil Nadu." },
            { name: "Feast of St. Francis Xavier", period: "December 3", note: "Solemn feast at the Basilica of Bom Jesus, Old Goa." },
            { name: "Christmas", period: "December 25", note: "Midnight Mass, carols, and festive illuminations across India." },
            { name: "Easter & Holy Week", period: "March / April", note: "Solemn liturgical services and processions celebrating renewal and hope." }
        ],
        travelTips: "Combine Old Goa's Basilica of Bom Jesus and Se Cathedral in a single morning. In Chennai, St. Thomas Mount and San Thome Basilica are easily covered in half a day. Check Sunday Mass timings before planning interior photography."
    },
    {
        slug: "buddhism",
        name: "Buddhism",
        shortName: "Buddhist",
        icon: "☸️",
        symbol: "☸",
        accent: "#702C43",
        accentSoft: "#F8EEF2",
        tagline: "Sacred stupas, ancient universities, Himalayan monasteries, and paths of mindfulness.",
        heroImage: "https://tse4.mm.bing.net/th/id/OIP.V3VoasQhiiHbdx0WOhaK2AHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
        overview: "India is the birthplace of Buddhism — the land where Siddhartha Gautama attained enlightenment, taught the middle path, and inspired monastic scholarship that reshaped Asia. Pilgrims walk serene pathways across Bodh Gaya, Sarnath, Kushinagar, Sanchi, Nalanda, and Himalayan gompas in Ladakh, Sikkim, and Himachal Pradesh.",
        history: "Following the Buddha's enlightenment at Bodh Gaya (circa 5th–6th century BCE) and Emperor Ashoka's patronage (3rd century BCE), stupas, rock-cut viharas, and renowned centres of learning such as Nalanda and Vikramashila flourished across India, welcoming scholars from across the ancient world.",
        significance: "Buddhist sites cultivate stillness, compassion (karuna), and mindful awareness. Visitors can join silent meditation beneath the Bodhi Tree, circumambulate ancient stupas clockwise, and learn from living monastic communities.",
        flagshipTitles: [
            "Mahabodhi Temple, Bodh Gaya",
            "Sarnath",
            "Kushinagar",
            "Sanchi Stupa",
            "Nalanda",
            "Hemis Monastery"
        ],
        etiquette: [
            "Walk clockwise around stupas, shrines, and prayer walls (kora / pradakshina).",
            "Remove shoes before entering temple interiors and monastery assembly halls.",
            "Dress modestly and speak softly so meditators and monks remain undisturbed.",
            "Avoid turning your back directly to a Buddha statue for selfies, and do not point feet toward altars."
        ],
        festivals: [
            { name: "Buddha Purnima (Vesak)", period: "April / May", note: "Commemorates the birth, enlightenment, and Mahaparinirvana of the Buddha." },
            { name: "Hemis Festival", period: "June / July", note: "Sacred masked Cham dances and monastic gatherings in Ladakh." },
            { name: "Losar", period: "February / March", note: "Himalayan Buddhist New Year celebrated in Sikkim, Ladakh, and Dharamshala." },
            { name: "Kathina & Rain Retreat", period: "October / November", note: "Monastic robe-offering ceremonies at Bodh Gaya and Sarnath." }
        ],
        travelTips: "October to March offers the most comfortable weather for the plains Buddhist Circuit (Bodh Gaya, Rajgir, Nalanda, Sarnath, Kushinagar). May to September is best for high-altitude monasteries in Ladakh and Spiti."
    },
    {
        slug: "jainism",
        name: "Jainism",
        shortName: "Jain",
        icon: "🌸",
        symbol: "卐",
        accent: "#0B636E",
        accentSoft: "#EAF5F6",
        tagline: "Exquisite marble tirthas, hilltop sanctuaries, ahimsa, and serene architectural mastery.",
        heroImage: "https://img.freepik.com/premium-photo/panorama-sonagiri-jain-temples-complex-important-religious-pilgrimage-site-madhya-pradesh-state-india_163782-6962.jpg?w=740",
        overview: "Jain pilgrimage sites (tirthas) showcase some of India's finest marble artistry and quietest mountain sanctuaries. From the hundreds of shrines crowning Shatrunjaya hill in Palitana to the intricate ceilings of Dilwara and Ranakpur and the monumental Gommateshwara statue at Shravanabelagola, Jain heritage radiates precision, discipline, and non-violence (ahimsa).",
        history: "Jainism's unbroken lineage of twenty-four Tirthankaras — culminating in Bhagwan Mahavira — established sacred sites on tranquil hills and forests where renunciants attained spiritual liberation (moksha). Merchant guilds and scholars preserved extraordinary manuscripts, stepwells, and carved marble temples across Rajasthan, Gujarat, Karnataka, Madhya Pradesh, and Jharkhand.",
        significance: "Jain tirthas invite every visitor to reflect on non-violence, truthfulness, restraint, and inner clarity. Pure vegetarian and Jain-compliant dining (bhojanshala) is widely available near major pilgrimage hills.",
        flagshipTitles: [
            "Palitana",
            "Ranakpur",
            "Dilwara Temples (Mount Abu)",
            "Shravanabelagola",
            "Shikharji (Parasnath Hill)",
            "Sonagiri"
        ],
        etiquette: [
            "Remove all leather items (belts, wallets, watch straps, bags) before entering Jain temples.",
            "Dress modestly and conservatively; silence mobile phones and maintain calm, soft speech.",
            "Strictly respect no-photography rules inside sanctums and avoid bringing any outside food or drink onto sacred hills.",
            "Check visiting hours for non-Jain tourists — sites like Dilwara and Ranakpur often open to general visitors after morning puja (around noon)."
        ],
        festivals: [
            { name: "Mahavir Jayanti", period: "March / April", note: "Honors the birth of the 24th Tirthankara with prayers and charitable drives." },
            { name: "Paryushana & Das Lakshan", period: "August / September", note: "Sacred period of fasting, study, and universal forgiveness (Michhami Dukkadam)." },
            { name: "Mahamastakabhisheka", period: "Every 12 years", note: "Grand ceremonial anointing of Gommateshwara Bahubali at Shravanabelagola." },
            { name: "Kartik Purnima (Palitana)", period: "November", note: "Opening of the Shatrunjaya pilgrimage season after monsoon." }
        ],
        travelTips: "Begin the 3,500+ step ascent of Shatrunjaya Hill in Palitana before sunrise to enjoy cool air (doli/palanquin services are available for seniors). Wear light, breathable clothing and carry reusable water bottles."
    },
    {
        slug: "other-traditions",
        name: "Other Traditions",
        shortName: "Other",
        icon: "🕊️",
        symbol: "✦",
        accent: "#563875",
        accentSoft: "#F3EEF8",
        tagline: "Parsi/Zoroastrian fire temples, historic Jewish synagogues, and the Bahá'í Lotus Temple.",
        heroImage: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop",
        overview: "India has long offered sanctuary and belonging to diverse spiritual communities from across the world. This heritage includes centuries-old Parsi/Zoroastrian Atash Behrams (Fire Temples), historic Jewish synagogues in Kochi, Mumbai, and Kolkata, and the iconic Bahá'í Lotus Temple in New Delhi — a modern architectural symbol of human unity.",
        history: "Jewish communities (Cochin Jews, Bene Israel, Baghdadi Jews) built thriving centres of worship in Kerala, Maharashtra, and Bengal; Zoroastrians arrived on Gujarat's coast over a thousand years ago establishing Udvada as the home of the sacred Iranshah flame; and the Bahá'í House of Worship (Lotus Temple, inaugurated 1986) welcomes millions regardless of faith.",
        significance: "Together, these sites exemplify India's pluralistic ethic of mutual respect, peace, and shared heritage. While active Zoroastrian fire-temple sanctums are reserved for community members, heritage exteriors, surrounding towns, synagogues, and the Lotus Temple offer deeply enriching visits.",
        flagshipTitles: [
            "Lotus Temple (Bahá'í House of Worship)",
            "Paradesi Synagogue, Kochi",
            "Iranshah Atash Behram, Udvada",
            "Magen David Synagogue, Kolkata",
            "Keneseth Eliyahoo Synagogue, Mumbai"
        ],
        etiquette: [
            "At the Lotus Temple, keep complete silence inside the prayer hall, remove shoes, and switch off phones; it is open to people of all faiths (closed Mondays).",
            "At Zoroastrian Fire Temples (Atash Behrams), please note that inner sanctums are traditionally restricted to practicing Zoroastrians — appreciate the architecture and serene heritage towns like Udvada respectfully from outside.",
            "At historic Jewish synagogues, dress modestly, follow photography restrictions (often prohibited inside sanctuaries), and check Sabbath (Friday evening–Saturday) closing hours.",
            "Carry government photo ID when visiting heritage synagogues and museums."
        ],
        festivals: [
            { name: "Navroz (Parsi New Year)", period: "March & August (Shahenshahi)", note: "Traditional Zoroastrian renewal celebration with thanksgiving and heritage feasts." },
            { name: "Hanukkah & Passover", period: "Winter / Spring (Lunar)", note: "Historic Jewish observances in Kochi, Mumbai, and Kolkata." },
            { name: "Ridván & Naw-Rúz", period: "March / April", note: "Bahá'í holy days observed with prayer, reflection, and unity." },
            { name: "World Religion Day", period: "Third Sunday of January", note: "Interfaith harmony gatherings across Bahá'í centres including New Delhi." }
        ],
        travelTips: "Check visitor entry guidelines in advance: Paradesi Synagogue (Mattancherry, Kochi) is closed on Fridays, Saturdays, and Jewish holidays; Lotus Temple is closed on Mondays; Udvada makes a peaceful day trip from Mumbai/Vapi."
    }
];

function getReligionBySlug(slug) {
    if (!slug) return null;
    const norm = String(slug).toLowerCase().trim();
    return RELIGIONS.find(r => r.slug === norm) || null;
}

function getReligionByName(name) {
    if (!name) return RELIGIONS[0];
    const norm = String(name).toLowerCase().trim();
    if (norm.includes("islam") || norm.includes("sufi") || norm.includes("muslim")) return getReligionBySlug("islam");
    if (norm.includes("sikh")) return getReligionBySlug("sikhism");
    if (norm.includes("christ")) return getReligionBySlug("christianity");
    if (norm.includes("buddh")) return getReligionBySlug("buddhism");
    if (norm.includes("jain")) return getReligionBySlug("jainism");
    if (norm.includes("other") || norm.includes("parsi") || norm.includes("zoro") || norm.includes("jew") || norm.includes("bah")) return getReligionBySlug("other-traditions");
    return getReligionBySlug("hinduism");
}

module.exports = {
    RELIGIONS,
    getReligionBySlug,
    getReligionByName
};

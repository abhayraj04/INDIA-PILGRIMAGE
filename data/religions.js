// data/religions.js
// Equal, respectful metadata for all major religious & spiritual traditions of India.

const RELIGIONS = [
    {
        slug: "hinduism",
        name: "Hinduism",
        shortName: "Hindu",
        icon: "🛕",
        symbol: "ॐ",
        greeting: "Namaste",
        greetingMeaning: "I bow to the divine within you",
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
        greeting: "Assalamu Alaikum",
        greetingMeaning: "Peace be upon you",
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
        greeting: "Sat Sri Akal",
        greetingMeaning: "Truth is the timeless reality",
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
        greeting: "Peace be with you",
        greetingMeaning: "Traditional greeting of fellowship & grace",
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
        greeting: "Namo Buddhaya",
        greetingMeaning: "Homage to the Awakened One",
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
        greeting: "Jai Jinendra",
        greetingMeaning: "Honouring the victorious conquerors of the self",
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
        slug: "zoroastrianism",
        name: "Zoroastrianism (Parsi)",
        shortName: "Parsi",
        icon: "🔥",
        symbol: "✦",
        greeting: "Hamazor",
        greetingMeaning: "May we be united in righteousness",
        accent: "#9E3B16",
        accentSoft: "#FDF0EA",
        tagline: "Millennium-old sacred flames, coastal heritage towns, and enduring Parsi/Zoroastrian tradition.",
        heroImage: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?q=80&w=1200&auto=format&fit=crop",
        overview: "India is home to the world's oldest continuous Zoroastrian (Parsi) diaspora, arriving along Gujarat's western coast over a thousand years ago. Centres like Udvada, Navsari, Sanjan, Surat, and Mumbai's historic Atash Behrams preserve an extraordinary heritage of good thoughts, good words, and good deeds.",
        history: "According to the Qissa-i Sanjan, Zoroastrian refugees landed in Gujarat seeking peace and vowed to enrich their adopted homeland like sugar in milk. Their sacred Iranshah flame was consecrated permanently at Udvada in 1742, while Parsi philanthropy helped build India's modern universities, hospitals, and civic institutions.",
        significance: "Zoroastrianism venerates fire (Atar) as a symbol of divine purity and wisdom. While inner sanctums of active fire temples are reserved for practicing Zoroastrians, heritage towns like Udvada, Sanjan Memorial Column, museums, and architectural exteriors welcome respectful visitors.",
        flagshipTitles: [
            "Iranshah Atash Behram, Udvada",
            "Navsari Atash Behram",
            "Dadyseth Atash Behram (Mumbai)",
            "Wadia Atash Behram (Mumbai)",
            "Anjuman Atash Behram (Mumbai)",
            "Sanjan Stambh Memorial"
        ],
        etiquette: [
            "Inner sanctums of active Zoroastrian fire temples (Atash Behrams and Agiaries) are traditionally restricted to practicing Zoroastrians.",
            "Non-Zoroastrian visitors may respectfully appreciate historic exteriors, museums (such as the Zoroastrian Information Centre in Udvada), and heritage memorials.",
            "Dress modestly and speak quietly near active temple precincts.",
            "Ask permission before photographing community members or active worship doorways."
        ],
        festivals: [
            { name: "Navroz (Parsi New Year)", period: "March (Jamshedi) & August (Shahenshahi)", note: "Thanksgiving, renewal, family gatherings, and traditional Parsi cuisine." },
            { name: "Khordad Sal", period: "August (Shahenshahi)", note: "Celebrates the birth anniversary of Prophet Zarathushtra." },
            { name: "Pateti", period: "Eve of Parsi New Year", note: "Day of introspection, forgiveness, and letting go of past regrets." }
        ],
        travelTips: "Udvada is an easy day trip by train from Mumbai or Vapi. Combine with Daman or Navsari for a peaceful coastal heritage weekend."
    },
    {
        slug: "judaism",
        name: "Judaism",
        shortName: "Jewish",
        icon: "✡️",
        symbol: "✡",
        greeting: "Shalom",
        greetingMeaning: "Peace, harmony, and wholeness",
        accent: "#1F4F7A",
        accentSoft: "#ECF3F9",
        tagline: "Centuries-old synagogues across Kochi, Mumbai, Pune, Kolkata, and Ahmedabad.",
        heroImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop",
        overview: "Jewish communities — Cochin Jews, Bene Israel, and Baghdadi Jews — have enriched India for over two millennia in an atmosphere of mutual respect. Their beautifully preserved synagogues in Kerala, Maharashtra, West Bengal, and Gujarat are treasured architectural and spiritual landmarks.",
        history: "From the 1568 Paradesi Synagogue in Mattancherry and the historic Muziris Jewish trail to Mumbai's turquoise Keneseth Eliyahoo, Pune's red-brick Ohel David, and Kolkata's grand Magen David, India's synagogues preserve unique blends of European, Middle Eastern, and Indian craftsmanship.",
        significance: "These living and heritage sanctuaries witness India's long tradition of pluralism, scholarship, maritime trade, and enduring friendship across faiths.",
        flagshipTitles: [
            "Paradesi Synagogue, Kochi",
            "Magen David Synagogue, Kolkata",
            "Keneseth Eliyahoo Synagogue, Mumbai",
            "Ohel David Synagogue (Pune)",
            "Magen Abraham Synagogue",
            "Beth El Synagogue (Kolkata)"
        ],
        etiquette: [
            "Verify Sabbath (Friday evening through Saturday) and Jewish holiday closures before planning your visit.",
            "Carry original government photo ID — security registration is mandatory at most heritage synagogues.",
            "Dress modestly covering shoulders and knees; men may be asked to wear a head covering (kippah/cap) inside active prayer halls.",
            "Follow interior photography restrictions carefully — many historic sanctuaries prohibit flash or cameras inside."
        ],
        festivals: [
            { name: "Rosh Hashanah & Yom Kippur", period: "September / October (Lunar)", note: "High Holy Days of reflection, renewal, and atonement." },
            { name: "Hanukkah", period: "November / December (Lunar)", note: "Eight-day Festival of Lights." },
            { name: "Passover (Pesach)", period: "March / April (Lunar)", note: "Spring commemoration of freedom and heritage." }
        ],
        travelTips: "In Kerala, pair Paradesi Synagogue with Chendamangalam, Paravur, and Mala synagogues along the Muziris Heritage Trail. In Mumbai, Keneseth Eliyahoo and St. Thomas Cathedral are a short walk apart."
    },
    {
        slug: "bahai",
        name: "Bahá'í Faith",
        shortName: "Bahá'í",
        icon: "🪷",
        symbol: "✦",
        greeting: "Alláh-u-Abhá",
        greetingMeaning: "God is the All-Glorious",
        accent: "#6B4E9B",
        accentSoft: "#F3EFFA",
        tagline: "Sanctuaries of silence, unity, and human oneness open warmly to people of every faith.",
        heroImage: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop",
        overview: "The Bahá'í Faith emphasizes the oneness of humanity, harmony of religions, and selfless service. India is home to one of the world's most iconic modern sacred spaces — the 27-petal white marble Lotus Temple in New Delhi — along with historic regional Bahá'í centres across the country.",
        history: "Inaugurated in 1986 and designed by Fariborz Sahba, the Lotus Temple quickly became one of the most visited architectural sanctuaries on earth. Bahá'í educational institutes and centres in Panchgani, Indore, Jaipur, and Mumbai continue a quiet mission of community service and youth empowerment.",
        significance: "All Bahá'í Houses of Worship are open without distinction to people of every religion or no religion — there are no sermons, idols, or clergy inside, only serene silence and shared scripture readings.",
        flagshipTitles: [
            "Lotus Temple (Bahá'í House of Worship)",
            "New Era High School & Bahá'í Centre (Panchgani)",
            "Barli Development Institute (Indore)",
            "Bahá'í House of Worship Site (Bihar Sharif)"
        ],
        etiquette: [
            "The Lotus Temple is closed on Mondays; plan visits Tuesday through Sunday.",
            "Remove shoes before entering (free bag-check provided), switch phones to silent/off, and maintain complete silence inside the prayer hall.",
            "Photography is welcome in the exterior gardens and pools, but prohibited inside the main sanctuary.",
            "Entry is always free and open to everyone regardless of faith background."
        ],
        festivals: [
            { name: "Naw-Rúz", period: "March 20 / 21", note: "Bahá'í New Year celebrated on the spring equinox." },
            { name: "Festival of Ridván", period: "April 21 – May 2", note: "Twelve-day festival marking the founding of the Bahá'í Faith." },
            { name: "World Religion Day", period: "Third Sunday of January", note: "Interfaith reflections and unity gatherings across Bahá'í centres." }
        ],
        travelTips: "Arrive at the Lotus Temple shortly after opening or late afternoon for peaceful golden light over the nine reflecting pools. Kalkaji Mandir Metro station is a short walk away."
    },
    {
        slug: "interfaith",
        name: "Interfaith & Universal",
        shortName: "Interfaith",
        icon: "🕊️",
        symbol: "✦",
        greeting: "Peace to All",
        greetingMeaning: "Shared reverence across every path",
        accent: "#563875",
        accentSoft: "#F3EEF8",
        tagline: "Shared spiritual sanctuaries uniting seekers across religions in peace, service, and devotion.",
        heroImage: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop",
        overview: "Across India stand beloved sanctuaries intentionally shared across religious boundaries — from Shirdi Sai Baba's enduring message of 'Sabka Malik Ek' and Kabir's poetry in Varanasi to Puducherry's contemplative Matrimandir and Sri Aurobindo Ashram.",
        history: "Bhakti poets, Sufi mystics, and modern spiritual teachers repeatedly invited Indians to look beyond rigid divisions toward compassion, truthfulness, and inner awakening. Their shrines and centres remain living monuments to unity in diversity.",
        significance: "These spaces warmly welcome travellers of every background seeking silence, shared humanity, meditation, and reflection.",
        flagshipTitles: [
            "Shirdi Sai Baba Sansthan",
            "Matrimandir (Auroville)",
            "Sri Aurobindo Ashram (Puducherry)",
            "Kabir Chaura Math (Varanasi)",
            "Belur Math (Interfaith Harmony)"
        ],
        etiquette: [
            "Check advance viewing passes where required (e.g., Matrimandir inner chamber requires prior booking at Auroville Visitors Centre).",
            "Maintain calm silence inside meditation halls and courtyard samadhis.",
            "Dress modestly and follow photography rules inside active shrines and reading rooms."
        ],
        festivals: [
            { name: "International Day of Peace", period: "September 21", note: "Silent meditation and interfaith unity gatherings." },
            { name: "Guru Purnima", period: "July (Full Moon)", note: "Honouring teachers of compassion and wisdom at Shirdi and ashrams." },
            { name: "Kabir Jayanti", period: "June (Jyeshtha Purnima)", note: "Poetry, bhajans, and harmony celebrations in Varanasi." }
        ],
        travelTips: "Combine Puducherry's Sri Aurobindo Ashram, Matrimandir, and historic coastal churches in a serene 2–3 day retreat."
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
    if (norm.includes("zoro") || norm.includes("parsi") || norm.includes("atash")) return getReligionBySlug("zoroastrianism");
    if (norm.includes("jew") || norm.includes("juda") || norm.includes("synag")) return getReligionBySlug("judaism");
    if (norm.includes("bah") || norm.includes("lotus")) return getReligionBySlug("bahai");
    if (norm.includes("interfaith") || norm.includes("universal") || norm.includes("other")) return getReligionBySlug("interfaith");
    return getReligionBySlug("hinduism");
}

module.exports = {
    RELIGIONS,
    getReligionBySlug,
    getReligionByName
};

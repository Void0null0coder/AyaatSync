import React, { useState, useEffect } from 'react';

// Database of 80 Ayats (20 per mood) including original Arabic script
const ayatsDB = {
  Happy: [
    { arabic: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ", text: "If you are grateful, I will surely increase you [in favor].", reference: "Surah Ibrahim | 14:7" },
    { arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ", text: "So remember Me; I will remember you.", reference: "Surah Al-Baqarah | 2:152" },
    { arabic: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ", text: "And your Lord is going to give you, and you will be satisfied.", reference: "Surah Ad-Duhaa | 93:5" },
    { arabic: "قُلْ بِفَضْلِ اللَّهِ وَبِرَحْمَتِهِ فَبِذَٰلِكَ فَلْيَفْرَحُوا", text: "Say, 'In the bounty of Allah and in His mercy - in that let them rejoice.'", reference: "Surah Yunus | 10:58" },
    { arabic: "وَآتَاكُم مِّن كُلِّ مَا سَأَلْتُمُوهُ", text: "And He gave you from all you asked of Him.", reference: "Surah Ibrahim | 14:34" },
    { arabic: "إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُم بِغَيْرِ حِسَابٍ", text: "Indeed, the patient will be given their reward without account.", reference: "Surah Az-Zumar | 39:10" },
    { arabic: "وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ", text: "My mercy encompasses all things.", reference: "Surah Al-A'raf | 7:156" },
    { arabic: "وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ", text: "And the next life is certainly far better for you than this one.", reference: "Surah Ad-Duhaa | 93:4" },
    { arabic: "وَاللَّهُ خَيْرُ الرَّازِقِينَ", text: "And Allah is the best of providers.", reference: "Surah Al-Jumu'ah | 62:11" },
    { arabic: "سَلَامٌ عَلَيْكُم بِمَا صَبَرْتُمْ", text: "Peace be upon you for what you patiently endured.", reference: "Surah Ar-Ra'd | 13:24" },
    { arabic: "وَوَجَدَكَ ضَالًّا فَهَدَىٰ", text: "And He found you lost and guided [you].", reference: "Surah Ad-Duhaa | 93:7" },
    { arabic: "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ", text: "So which of the favors of your Lord would you deny?", reference: "Surah Ar-Rahman | 55:13" },
    { arabic: "وَعَدَ اللَّهُ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ ۙ لَهُم مَّغْفِرَةٌ وَأَجْرٌ عَظِيمٌ", text: "Allah has promised those who believe and do righteous deeds [that] for them there is forgiveness and great reward.", reference: "Surah Al-Ma'idah | 5:9" },
    { arabic: "كُلُوا وَاشْرَبُوا هَنِيئًا بِمَا أَسْلَفْتُمْ فِي الْأَيَّامِ الْخَالِيَةِ", text: "Eat and drink in satisfaction for what you put forth in the days past.", reference: "Surah Al-Haqqah | 69:24" },
    { arabic: "وَأَبْشِرُوا بِالْجَنَّةِ الَّتِي كُنتُمْ تُوعَدُونَ", text: "Rejoice in the glad tidings of Paradise which you have been promised.", reference: "Surah Fussilat | 41:30" },
    { arabic: "لَهُم مَّا يَشَاءُونَ فِيهَا وَلَدَيْنَا مَزِيدٌ", text: "Therein they will have whatever they desire, and with Us is more.", reference: "Surah Qaf | 50:35" },
    { arabic: "وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ", text: "And He will provide for him from where he does not expect.", reference: "Surah At-Talaq | 65:3" },
    { arabic: "إِنَّ رَبِّي لَسَمِيعُ الدُّعَاءِ", text: "Indeed, my Lord is Hearing of supplication.", reference: "Surah Ibrahim | 14:39" },
    { arabic: "ذَٰلِكَ فَضْلُ اللَّهِ يُؤْتِيهِ مَن يَشَاءُ", text: "That is the grace of Allah, which He gives to whom He wills.", reference: "Surah Al-Jumu'ah | 62:4" },
    { arabic: "وَاللَّهُ ذُو فَضْلٍ عَلَى الْمُؤْمِنِينَ", text: "And Allah is full of bounty to the believers.", reference: "Surah Ali 'Imran | 3:152" }
  ],
  Sad: [
    { arabic: "وَلَا تَهِنُوا وَلَا تَحْزَنُوا", text: "Do not lose hope, nor be sad.", reference: "Surah Ali 'Imran | 3:139" },
    { arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", text: "Verily, with hardship comes ease.", reference: "Surah Ash-Sharh | 94:5" },
    { arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا", text: "Allah does not burden a soul beyond that it can bear.", reference: "Surah Al-Baqarah | 2:286" },
    { arabic: "إِنَّهُ عَلِيمٌ بِذَاتِ الصُّدُورِ", text: "He knows what is within the breasts.", reference: "Surah Al-Mulk | 67:13" },
    { arabic: "إِنَّ رَبِّي قَرِيبٌ مُّجِيبٌ", text: "Indeed, my Lord is near and responsive.", reference: "Surah Hud | 11:61" },
    { arabic: "فَاصْبِرْ صَبْرًا جَمِيلًا", text: "So be patient with gracious patience.", reference: "Surah Al-Ma'arij | 70:5" },
    { arabic: "وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ", text: "He is with you wherever you are.", reference: "Surah Al-Hadid | 57:4" },
    { arabic: "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ", text: "And whoever relies upon Allah - then He is sufficient for him.", reference: "Surah At-Talaq | 65:3" },
    { arabic: "وَلَقَدْ خَلَقْنَا الْإِنسَانَ وَنَعْلَمُ مَا تُوَسْوِسُ بِهِ نَفْسُهُ", text: "And We have already created man and know what his soul whispers to him.", reference: "Surah Qaf | 50:16" },
    { arabic: "ادْعُونِي أَسْتَجِبْ لَكُمْ", text: "Call upon Me; I will respond to you.", reference: "Surah Ghafir | 40:60" },
    { arabic: "قَالَ إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ", text: "He said, 'I only complain of my suffering and my grief to Allah.'", reference: "Surah Yusuf | 12:86" },
    { arabic: "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ", text: "Your Lord has not taken leave of you, [O Muhammad], nor has He detested [you].", reference: "Surah Ad-Duhaa | 93:3" },
    { arabic: "إِنَّ رَحْمَتَ اللَّهِ قَرِيبٌ مِّنَ الْمُحْسِنِينَ", text: "Indeed, the mercy of Allah is near to the doers of good.", reference: "Surah Al-A'raf | 7:56" },
    { arabic: "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَتَوَفَّنَا مُسْلِمِينَ", text: "Our Lord, pour upon us patience and let us die as Muslims [in submission to You].", reference: "Surah Al-A'raf | 7:126" },
    { arabic: "وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ", text: "And be patient, for indeed, Allah does not allow to be lost the reward of those who do good.", reference: "Surah Hud | 11:115" },
    { arabic: "وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ", text: "And despair not of relief from Allah.", reference: "Surah Yusuf | 12:87" },
    { arabic: "وَيَسْتَجِيبُ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ", text: "And He answers [the supplication of] those who believe and do righteous deeds.", reference: "Surah Ash-Shuraa | 42:26" },
    { arabic: "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ", text: "Say, 'O My servants who have transgressed against themselves, do not despair of the mercy of Allah.'", reference: "Surah Az-Zumar | 39:53" },
    { arabic: "سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ", text: "Peace it is until the emergence of dawn.", reference: "Surah Al-Qadr | 97:5" },
    { arabic: "وَهُوَ الْغَفُورُ الْوَدُودُ", text: "And He is the Forgiving, the Affectionate.", reference: "Surah Al-Buruj | 85:14" }
  ],
  Angry: [
    { arabic: "وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ ۗ وَاللَّهُ يُحِبِّ الْمُحْسِنِينَ", text: "Those who suppress their anger, and forgive other people - assuredly, Allah loves those who do good.", reference: "Surah Ali 'Imran | 3:134" },
    { arabic: "وَإِذَا مَا غَضِبُوا هُمْ يَغْفِرُونَ", text: "And when they are angry, they forgive.", reference: "Surah Ash-Shuraa | 42:37" },
    { arabic: "خُذِ الْعَفْوَ وَأْمُرْ بِالْعُرْفِ وَأَعْرِضْ عَنِ الْجَاهِلِينَ", text: "Show forgiveness, enjoin what is good, and turn away from the foolish.", reference: "Surah Al-A'raf | 7:199" },
    { arabic: "ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ", text: "Repel [evil] by that [deed] which is better.", reference: "Surah Fussilat | 41:34" },
    { arabic: "وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا وَإِذَا خَاطَبَهُمُ الْجَاهِلُونَ قَالُوا سَلَامًا", text: "And the servants of the Most Merciful are those who walk upon the earth easily, and when the ignorant address them [harshly], they say [words of] peace.", reference: "Surah Al-Furqan | 25:63" },
    { arabic: "فَاصْفَحِ الصَّفْحَ الْجَمِيلَ", text: "So forgive with gracious forgiveness.", reference: "Surah Al-Hijr | 15:85" },
    { arabic: "وَلَمَن صَبَرَ وَغَفَرَ إِنَّ ذَٰلِكَ لَمِنْ عَزْمِ الْأُمُورِ", text: "But whoever is patient and forgives - indeed, that is of the matters [requiring] determination.", reference: "Surah Ash-Shuraa | 42:43" },
    { arabic: "وَلْيَعْفُوا وَلْيَصْفَحُوا ۗ أَلَا تُحِبُّونَ أَن يَغْفِرَ اللَّهُ لَكُمْ", text: "And let them pardon and overlook. Would you not like that Allah should forgive you?", reference: "Surah An-Nur | 24:22" },
    { arabic: "وَقُولُوا لِلنَّاسِ حُسْنًا", text: "And speak to people good [words].", reference: "Surah Al-Baqarah | 2:83" },
    { arabic: "قَوْلٌ مَّعْرُوفٌ وَمَغْفِرَةٌ خَيْرٌ مِّن صَدَقَةٍ يَتْبَعُهَا أَذًى", text: "A kind word and forgiveness is better than charity followed by injury.", reference: "Surah Al-Baqarah | 2:263" },
    { arabic: "وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ", text: "And seek help through patience and prayer.", reference: "Surah Al-Baqarah | 2:45" },
    { arabic: "وَإِمَّا يَنزَغَنَّكَ مِنَ الشَّيْطَانِ نَزْغٌ فَاسْتَعِذْ بِاللَّهِ ۚ إِنَّهُ سَمِيعٌ عَلِيمٌ", text: "And if an evil suggestion comes to you from Satan, then seek refuge in Allah. Indeed, He is Hearing and Knowing.", reference: "Surah Al-A'raf | 7:200" },
    { arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", text: "O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient.", reference: "Surah Al-Baqarah | 2:153" },
    { arabic: "وَلَا تَنَازَعُوا فَتَفْشَلُوا وَتَذْهَبَ رِيحُكُمْ ۖ وَاصْبِرُوا", text: "And do not dispute and [thus] lose courage and [then] your strength would depart; and be patient.", reference: "Surah Al-Anfal | 8:46" },
    { arabic: "وَاصْبِرْ وَمَا صَبْرُكَ إِلَّا بِاللَّهِ", text: "And be patient, and your patience is not but through Allah.", reference: "Surah An-Nahl | 16:127" },
    { arabic: "وَجَزَاءُ سَيِّئَةٍ سَيِّئَةٌ مِّثْلُهَا ۖ فَمَنْ عَفَا وَأَصْلَحَ فَأَجْرُهُ عَلَى اللَّهِ", text: "And the retribution for an evil act is an evil one like it, but whoever pardons and makes reconciliation - his reward is [due] from Allah.", reference: "Surah Ash-Shuraa | 42:40" },
    { arabic: "وَسَارِعُوا إِلَىٰ مَغْفِرَةٍ مِّن رَّبِّكُمْ وَجَنَّةٍ عَرْضُهَا السَّمَاوَاتُ وَالْأَرْضُ", text: "And hasten to forgiveness from your Lord and a garden as wide as the heavens and earth, prepared for the righteous.", reference: "Surah Ali 'Imran | 3:133" },
    { arabic: "إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ", text: "Indeed, Allah orders justice and good conduct.", reference: "Surah An-Nahl | 16:90" },
    { arabic: "وَالَّذِينَ صَبَرُوا ابْتِغَاءَ وَجْهِ رَبِّهِمْ", text: "And those who patiently seek the countenance of their Lord...", reference: "Surah Ar-Ra'd | 13:22" },
    { arabic: "الصَّابِرِينَ وَالصَّادِقِينَ وَالْقَانِتِينَ", text: "The patient, the true, the obedient...", reference: "Surah Ali 'Imran | 3:17" }
  ],
  Anxious: [
    { arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", text: "Verily, in the remembrance of Allah do hearts find rest.", reference: "Surah Ar-Ra'd | 13:28" },
    { arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", text: "Allah is sufficient for us, and He is the best Disposer of affairs.", reference: "Surah Ali 'Imran | 3:173" },
    { arabic: "قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا هُوَ مَوْلَانَا", text: "Say, 'Never will we be struck except by what Allah has decreed for us; He is our protector.'", reference: "Surah At-Tawbah | 9:51" },
    { arabic: "وَتَوَكَّلْ عَلَى اللَّهِ ۚ وَكَفَىٰ بِاللَّهِ وَكِيلًا", text: "And put your trust in Allah, and sufficient is Allah as a Disposer of affairs.", reference: "Surah Al-Ahzab | 33:3" },
    { arabic: "أَلَيْسَ اللَّهُ بِكَافٍ عَبْدَهُ", text: "Is not Allah sufficient for His Servant?", reference: "Surah Az-Zumar | 39:36" },
    { arabic: "لَا تَخَافَا ۖ إِنَّنِي مَعَكُمَا أَسْمَعُ وَأَرَىٰ", text: "Do not fear, indeed I am with you both; I hear and I see.", reference: "Surah Taha | 20:46" },
    { arabic: "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا", text: "And whoever fears Allah - He will make for him a way out.", reference: "Surah At-Talaq | 65:2" },
    { arabic: "كَلَّا ۖ إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ", text: "Indeed, with us is my Lord; He will guide me.", reference: "Surah Ash-Shu'ara | 26:62" },
    { arabic: "وَلَا تَهِنُوا وَلَا تَحْزَنُوا", text: "So do not weaken and do not grieve.", reference: "Surah Ali 'Imran | 3:139" },
    { arabic: "وَتَوَكَّلْ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ", text: "And rely upon the Ever-Living who does not die.", reference: "Surah Al-Furqan | 25:58" },
    { arabic: "إِنَّ اللَّهَ لَهُ مُلْكُ السَّمَاوَاتِ وَالْأَرْضِ ۖ يُحْيِي وَيُمِيتُ", text: "Indeed, to Allah belongs the dominion of the heavens and the earth; He gives life and causes death.", reference: "Surah At-Tawbah | 9:116" },
    { arabic: "وَمَا مِن دَابَّةٍ فِي الْأَرْضِ إِلَّا عَلَى اللَّهِ رِزْقُهَا", text: "And there is no creature on earth but that upon Allah is its provision.", reference: "Surah Hud | 11:6" },
    { arabic: "إِن يَنصُرْكُمُ اللَّهُ فَلَا غَالِبَ لَكُمْ", text: "If Allah should aid you, no one can overcome you.", reference: "Surah Ali 'Imran | 3:160" },
    { arabic: "وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ ۚ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ", text: "My success is not but through Allah. Upon him I have relied, and to Him I return.", reference: "Surah Hud | 11:88" },
    { arabic: "فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ", text: "And when you have decided, then rely upon Allah. Indeed, Allah loves those who rely [upon Him].", reference: "Surah Ali 'Imran | 3:159" },
    { arabic: "اللَّهُ وَلِيُّ الَّذِينَ آمَنُوا يُخْرِجُهُم مِّنَ الظُّلُمَاتِ إِلَى النُّورِ", text: "Allah is the ally of those who believe. He brings them out from darknesses into the light.", reference: "Surah Al-Baqarah | 2:257" },
    { arabic: "وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا", text: "And hold firmly to the rope of Allah all together and do not become divided.", reference: "Surah Ali 'Imran | 3:103" },
    { arabic: "إِنَّ مَعَ الْعُسْرِ يُسْرًا", text: "Indeed, with hardship [will be] ease.", reference: "Surah Ash-Sharh | 94:6" },
    { arabic: "يُدَبِّرُ الْأَمْرَ مِنَ السَّمَاءِ إِلَى الْأَرْضِ", text: "He arranges [each] matter from the heaven to the earth.", reference: "Surah As-Sajdah | 32:5" },
    { arabic: "وَلَا يَحْزُنكَ قَوْلُهُمْ ۘ إِنَّ الْعِزَّةَ لِلَّهِ جَمِيعًا", text: "And let not their speech grieve you. Indeed, honor belongs to Allah entirely.", reference: "Surah Yunus | 10:65" }
  ]
};

const shuffleArray = (array) => {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

export default function App() {
  const [view, setView] = useState('home'); // 'home', 'moods', 'ayat', 'reflections'
  const [currentAyat, setCurrentAyat] = useState(null);
  const [showArabic, setShowArabic] = useState(true);
  const [favorites, setFavorites] = useState([]);
  const [copySuccess, setCopySuccess] = useState(false);
  
  const [queues, setQueues] = useState({
    Happy: [], Sad: [], Angry: [], Anxious: []
  });

  // Dynamic queue initialization (Supports any amount of ayats in the DB)
  useEffect(() => {
    const initQueues = {};
    Object.keys(ayatsDB).forEach(mood => {
      // Create an array [0, 1, 2, ... up to mood length - 1] and shuffle it
      initQueues[mood] = shuffleArray(Array.from({ length: ayatsDB[mood].length }, (_, i) => i));
    });
    setQueues(initQueues);

    const savedFavs = localStorage.getItem('divineComfortFavorites');
    if (savedFavs) {
      try {
        setFavorites(JSON.parse(savedFavs));
      } catch (e) {
        console.error("Failed to load favorites");
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('divineComfortFavorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleMoodSelect = (mood) => {
    let currentQueue = [...queues[mood]];
    
    // Reshuffle dynamically if queue is empty
    if (currentQueue.length === 0) {
      currentQueue = shuffleArray(Array.from({ length: ayatsDB[mood].length }, (_, i) => i));
    }
    
    const ayatIndex = currentQueue.pop();
    setQueues(prev => ({ ...prev, [mood]: currentQueue }));
    setCurrentAyat(ayatsDB[mood][ayatIndex]);
    setView('ayat');
  };

  const toggleFavorite = (ayatToToggle) => {
    const exists = favorites.find(fav => fav.reference === ayatToToggle.reference);
    if (exists) {
      setFavorites(favorites.filter(fav => fav.reference !== ayatToToggle.reference));
    } else {
      setFavorites([...favorites, ayatToToggle]);
    }
  };

  const isFavorite = (reference) => {
    return favorites.some(fav => fav.reference === reference);
  };

  const handleShare = (ayat) => {
    const textToCopy = `"${ayat.text}"\n— ${ayat.reference}`;
    const textArea = document.createElement("textarea");
    textArea.value = textToCopy;
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 3000);
    } catch (err) {
      console.error('Unable to copy', err);
    }
    document.body.removeChild(textArea);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C363F] font-sans flex flex-col justify-between selection:bg-[#D4AF37] selection:text-white transition-colors duration-1000">
      
      {/* Decorative Minimalist Border */}
      <div className="fixed inset-3 md:inset-5 border-[0.5px] border-[#D4AF37]/30 pointer-events-none z-0 rounded-sm"></div>

      <main className="flex-grow flex flex-col items-center justify-center p-6 md:p-10 relative z-10 w-full max-w-5xl mx-auto">
        
        {/* --- Header / Navigation for all views except Home --- */}
        {view !== 'home' && (
          <div className="absolute top-8 w-full px-6 flex justify-between items-center max-w-5xl">
             <button 
              onClick={() => setView('home')}
              className="text-[#A3A8B0] hover:text-[#D4AF37] transition-colors uppercase tracking-[0.2em] text-[10px] md:text-xs font-light flex items-center gap-2"
            >
              <span>←</span> Return
            </button>
            <button 
              onClick={() => setView('reflections')}
              className="text-[#A3A8B0] hover:text-[#D4AF37] transition-colors uppercase tracking-[0.2em] text-[10px] md:text-xs font-light flex items-center gap-2"
            >
              My Reflections <span>♥</span>
            </button>
          </div>
        )}

        {/* --- VIEW 1: HOME --- */}
        {view === 'home' && (
          <div className="flex flex-col items-center justify-center animate-in fade-in duration-1000 ease-out h-full w-full">
            <button 
              onClick={() => setView('moods')}
              className="group flex flex-col items-center gap-6 cursor-pointer focus:outline-none"
            >
              <div className="w-16 h-16 rounded-full border border-[#D4AF37]/40 flex items-center justify-center bg-white shadow-sm transition-all duration-700 group-hover:scale-110 group-hover:border-[#D4AF37] group-hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] relative">
                <span className="text-[#D4AF37] opacity-80 group-hover:opacity-100 transition-opacity absolute">✦</span>
              </div>
              <span className="text-xl md:text-2xl font-serif text-[#4A4F55] group-hover:text-[#2C363F] tracking-wide font-light transition-colors duration-500">
                Seek comfort from Allah
              </span>
              <div className="h-[1px] w-0 bg-[#D4AF37]/50 group-hover:w-1/2 transition-all duration-700 ease-in-out"></div>
            </button>

            {favorites.length > 0 && (
              <button 
                onClick={() => setView('reflections')}
                className="absolute top-10 right-10 text-[#A3A8B0] hover:text-[#D4AF37] transition-colors uppercase tracking-[0.2em] text-[10px] font-light flex items-center gap-2 animate-in fade-in"
              >
                My Reflections ({favorites.length})
              </button>
            )}
          </div>
        )}

        {/* --- VIEW 2: MOOD SELECTION --- */}
        {view === 'moods' && (
          <div className="w-full flex flex-col items-center justify-center h-full animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out mt-12 md:mt-0">
            <h2 className="text-2xl md:text-3xl font-serif text-[#2C363F] mb-12 text-center font-light tracking-wide">
              How is your heart today?
            </h2>
            
            <div className="grid grid-cols-2 gap-4 md:gap-6 w-full max-w-2xl">
              {[
                { label: 'Happy', emoji: '🤍' },
                { label: 'Sad', emoji: '🥀' },
                { label: 'Angry', emoji: '🌪️' },
                { label: 'Anxious', emoji: '🍂' }
              ].map((mood) => (
                <button
                  key={mood.label}
                  onClick={() => handleMoodSelect(mood.label)}
                  className="flex flex-col items-center justify-center gap-3 py-8 md:py-10 bg-white border-[0.5px] border-[#E8E4D9] shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.08)] hover:border-[#D4AF37]/40 transition-all duration-500 group rounded-sm"
                >
                  <span className="text-2xl filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                    {mood.emoji}
                  </span>
                  <span className="text-sm md:text-lg font-serif text-[#6B7280] group-hover:text-[#2C363F] tracking-widest uppercase transition-colors duration-500">
                    {mood.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* --- VIEW 3: AYAT DISPLAY --- */}
        {view === 'ayat' && currentAyat && (
          <div className="w-full max-w-4xl flex flex-col items-center justify-center text-center animate-in fade-in zoom-in-95 duration-1000 ease-out min-h-[60vh] mt-16 md:mt-0">
            
            <div className="relative py-8 md:py-12 px-6 md:px-12 w-full">
              <span className="text-[#D4AF37]/30 text-3xl md:text-4xl block mb-8">✦</span>
              
              <div className="min-h-[200px] flex flex-col justify-center transition-all duration-700">
                {/* Arabic Script */}
                <div className={`transition-all duration-700 ease-in-out overflow-hidden ${showArabic ? 'opacity-100 max-h-[300px] mb-8' : 'opacity-0 max-h-0 mb-0'}`}>
                  <h1 
                    className="text-3xl md:text-5xl lg:text-6xl text-[#1A1C19] leading-[1.8] font-medium" 
                    dir="rtl"
                    style={{ fontFamily: "'Amiri', 'Scheherazade New', 'Noto Naskh Arabic', serif", lineHeight: "1.8" }}
                  >
                    {currentAyat.arabic}
                  </h1>
                </div>
                
                {/* English Translation */}
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif text-[#4A4F55] leading-relaxed md:leading-loose mb-10 font-light">
                  {currentAyat.text}
                </h2>
              </div>
              
              <div className="flex flex-col items-center justify-center gap-4">
                <div className="h-[1px] w-12 bg-[#D4AF37]/60"></div>
                <p className="text-[10px] md:text-xs text-[#8C929D] uppercase tracking-[0.25em] font-light">
                  {currentAyat.reference}
                </p>
              </div>

              {/* Action Toolbar */}
              <div className="flex items-center justify-center gap-8 mt-12 border-t border-[#E8E4D9] pt-8 w-max mx-auto">
                <button 
                  onClick={() => toggleFavorite(currentAyat)}
                  className="group flex flex-col items-center gap-2 focus:outline-none"
                  title="Save to Reflections"
                >
                  <svg className={`w-5 h-5 transition-colors duration-300 ${isFavorite(currentAyat.reference) ? 'fill-[#D4AF37] text-[#D4AF37]' : 'fill-none text-[#A3A8B0] group-hover:text-[#D4AF37]'}`} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                  </svg>
                </button>

                <button 
                  onClick={() => setShowArabic(!showArabic)}
                  className={`text-sm font-serif tracking-widest px-4 py-1 rounded-full border transition-all duration-300 ${showArabic ? 'border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/5' : 'border-[#E8E4D9] text-[#A3A8B0] hover:border-[#D4AF37]/50'}`}
                  title="Toggle Arabic Script"
                >
                  ع
                </button>

                <button 
                  onClick={() => handleShare(currentAyat)}
                  className="group flex flex-col items-center gap-2 focus:outline-none relative"
                  title="Copy Ayat"
                >
                  <svg className="w-5 h-5 text-[#A3A8B0] group-hover:text-[#D4AF37] transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
                  </svg>
                  {copySuccess && (
                    <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-[10px] tracking-widest text-[#D4AF37] uppercase w-max animate-in fade-in slide-in-from-bottom-2">
                      Copied!
                    </span>
                  )}
                </button>
              </div>

            </div>

            <button 
              onClick={() => setView('moods')}
              className="mt-8 px-8 py-3 border-[0.5px] border-[#D4AF37]/40 text-[#6B7280] hover:bg-[#D4AF37]/5 hover:text-[#2C363F] hover:border-[#D4AF37] transition-all duration-500 tracking-[0.15em] text-[10px] md:text-xs uppercase rounded-sm"
            >
              Choose another mood
            </button>
          </div>
        )}

        {/* --- VIEW 4: MY REFLECTIONS (Favorites) --- */}
        {view === 'reflections' && (
          <div className="w-full max-w-3xl flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out mt-16 md:mt-0 h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
            <h2 className="text-2xl md:text-3xl font-serif text-[#2C363F] mb-4 text-center font-light tracking-wide">
              My Reflections
            </h2>
            <div className="h-[1px] w-12 bg-[#D4AF37]/60 mb-12"></div>
            
            {favorites.length === 0 ? (
              <div className="text-center text-[#A3A8B0] flex flex-col items-center mt-10">
                <span className="text-4xl mb-4 opacity-50">🥀</span>
                <p className="font-light tracking-wide">Your heart hasn't saved any verses yet.</p>
              </div>
            ) : (
              <div className="w-full flex flex-col gap-6">
                {favorites.slice().reverse().map((ayat, index) => (
                  <div key={index} className="bg-white p-6 md:p-8 border-[0.5px] border-[#E8E4D9] rounded-sm relative group shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_4px_20px_rgba(212,175,55,0.05)] transition-all">
                    <button 
                      onClick={() => toggleFavorite(ayat)}
                      className="absolute top-4 right-4 text-[#D4AF37]/50 hover:text-[#D4AF37] transition-colors"
                      title="Remove from Reflections"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
                    </button>
                    <p className="text-[#1A1C19] text-xl md:text-2xl font-serif leading-relaxed mb-4 text-center md:text-left pr-6" dir="rtl" style={{ fontFamily: "'Amiri', serif" }}>
                      {ayat.arabic}
                    </p>
                    <p className="text-[#4A4F55] font-serif font-light mb-4 text-center md:text-left">
                      {ayat.text}
                    </p>
                    <p className="text-[10px] text-[#8C929D] uppercase tracking-[0.2em] font-light text-center md:text-left">
                      {ayat.reference}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </main>

      {/* --- FOOTER (Visible on Home Page) --- */}
      {view === 'home' && (
        <footer className="w-full py-8 text-center animate-in fade-in duration-1000 delay-700 z-10">
          <p className="text-[#A3A8B0] uppercase tracking-[0.3em] text-[9px] md:text-[10px] font-light">
            Created by Zarin Tahsina
          </p>
        </footer>
      )}

      {/* Basic styles for smooth scrollbar */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #E8E4D9; border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #D4AF37; }
      `}} />
    </div>
  );
}
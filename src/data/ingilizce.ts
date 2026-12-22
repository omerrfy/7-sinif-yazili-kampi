import { SubjectData } from '../types/curriculum';

export const ingilizceData: SubjectData = {
  id: 'ingilizce',
  name: 'İngilizce',
  shortName: 'İngilizce',
  emoji: '🇬🇧',
  tagline: 'Biyografiler, yaban hayatı ve TV tercihleriyle 100 puanı kap!',
  accentColor: '#0ea5e9',
  gradient: 'from-sky-500 to-cyan-600',
  examScopeNote:
    'MEB 2025-2026 / 2026-2027 7. Sınıf 1. Dönem 2. Yazılı konu-soru dağılım tablosuna uygun: Ağırlıklı olarak Unit 3 (Biographies), Unit 4 (Wild Animals) ve Unit 5 (Television) ile birlikte Unit 1 (Appearance & Personality) ve Unit 2 (Sports) tekrar kazanımları (E7.1–E7.5).',
  topics: [
    {
      id: 'ing-u1',
      unitNumber: 1,
      unitTitle: 'Unit 1: Appearance and Personality',
      title: 'Dış Görünüş, Kişilik ve Karşılaştırmalar (Comparatives)',
      emoji: '🧑‍🤝‍🧑',
      examWeight: 'Orta',
      mebKazanimi:
        'E7.1.R1 & E7.1.W1 — Dış görünüş ve kişilik özelliklerini betimleme, iki kişiyi veya varlığı karşılaştırma (Comparatives).',
      summaryPoints: [
        'Dış görünüşü sormak için "What does s/he look like?" (Nasıl görünür?) sorusu kullanılır: tall, short, medium height, slim, plump, well-built, straight/wavy/curly hair, hazel eyes.',
        'Kişiliği sormak için "What is s/he like?" (Nasıl biridir?) sorusu kullanılır: honest (dürüst), generous (cömert), stubborn (inatçı), punctual (dakik), clumsy (sakar), outgoing (dışa dönük), selfish (bencil).',
        'Karşılaştırma (Comparative) — Kısa sıfatların sonuna "-er + than" gelir: tall → taller than, slim → slimmer than, funny → funnier than ("y" düşer, "-ier" olur).',
        'Karşılaştırma — Uzun sıfatların (2+ heceli çoğu sıfat) önüne "more ... than" gelir: more generous than, more hardworking than, more outgoing than.',
        'Düzensiz (Irregular) sıfatlar kural tanımaz, mutlaka ezberle: good → better than, bad → worse than, far → farther/further than, little → less than, much/many → more than.'
      ],
      keyTerms: [
        { term: 'punctual', definition: 'Dakik — Randevularına ve derslerine hep zamanında gelen.' },
        { term: 'stubborn', definition: 'İnatçı — Fikrini kolay kolay değiştirmeyen.' },
        { term: 'generous / stingy', definition: 'Cömert (paylaşmayı seven) / Cimri (paylaşmayı sevmeyen).' },
        { term: 'clumsy', definition: 'Sakar — Sık sık bir şeyleri düşüren veya kıran.' },
        { term: 'outgoing / shy', definition: 'Dışa dönük, sosyal / Utangaç, çekingen.' }
      ],
      examTips: [
        'Hocanın Favori Tuzağı: "What does Ali like?" (Ali neyi sever?) ile "What is Ali like?" (Ali nasıl biridir?) ve "What does Ali look like?" (Ali dışarıdan nasıl görünür?) sorularını ASLA karıştırma!',
        'Comparative cümlesinde "more taller" veya "gooder" yazmak puan götürür: kısa sıfatlarda sadece "-er", "good" yerine her zaman "better" yaz!',
        'Diyalog tamamlamada "never tells a lie" ipucunu görürsen cevap "honest / reliable"; "always arrives on time" görürsen "punctual" gelir.'
      ],
      workedExamples: [
        {
          question:
            'Boşlukları parantez içindeki sıfatların Comparative hâliyle doldurun:\n1) Defne is ______________ (tall) her sister.\n2) Mert is ______________ (generous) Kerem, and his English is ______________ (good) mine.',
          solution:
            '1) taller than ("tall" kısa sıfat → -er + than)\n2) more generous than ("generous" uzun sıfat → more + sıfat + than), better than ("good" düzensiz sıfattır → better + than).',
          tip: 'Her karşılaştırma yapısından sonra "than" kelimesini yazmayı unutma!'
        },
        {
          question:
            'Soruyla doğru cevabı eşleştirin:\nA: What does your new teacher look like?\nB: ____________________________',
          solution:
            'Doğru cevap fiziksel görünüş anlatmalıdır. Örnek: "She is tall and slim with long wavy brown hair and green eyes."',
          tip: 'Soruda "look like" varsa dış görünüş (hair, eyes, tall, slim) anlatılır; "funny, helpful" gibi kişilik sıfatları yazılmaz.'
        }
      ],
      flashcards: [
        {
          id: 'ing-fc-1',
          front: 'What does he look like? vs What is he like?',
          back: 'look like → Dış görünüş (tall, slim, curly hair)\nis he like → Kişilik (honest, punctual, outgoing)',
          tag: 'Soru Tuzağı'
        },
        {
          id: 'ing-fc-2',
          front: 'good & bad sıfatlarının Comparative hâlleri nedir?',
          back: 'good → better than\nbad → worse than\n(Asla "gooder" veya "badder" olmaz!)',
          tag: 'Grammar'
        },
        {
          id: 'ing-fc-3',
          front: 'punctual / stubborn / clumsy',
          back: 'punctual = dakik\nstubborn = inatçı\nclumsy = sakar',
          tag: 'Vocabulary'
        },
        {
          id: 'ing-fc-4',
          front: 'generous / thoughtful / easy-going',
          back: 'generous = cömert\nthoughtful = düşünceli\neasy-going = uyumlu, geçinmesi kolay',
          tag: 'Vocabulary'
        },
        {
          id: 'ing-fc-5',
          front: 'Uzun sıfatlarla (ör. hardworking) karşılaştırma nasıl yapılır?',
          back: 'more + sıfat + than\nÖrnek: Zeynep is more hardworking than Arda.',
          tag: 'Grammar'
        }
      ]
    },
    {
      id: 'ing-u2',
      unitNumber: 2,
      unitTitle: 'Unit 2: Sports',
      title: 'Sporlar, Ekipmanlar ve Sıklık Zarfları (Simple Present)',
      emoji: '🏹',
      examWeight: 'Yüksek',
      mebKazanimi:
        'E7.2.R1 & E7.2.W1 — Spor rutinleri, ekipmanlar ve sıklık ifadeleriyle ilgili kısa metinleri anlama ve yazma.',
      summaryPoints: [
        'Spor türleri 4 grupta sınıflandırılır: Individual (bireysel: archery, swimming, cycling), Team (takım: football, volleyball), Indoor (salon: gymnastics, table tennis) ve Outdoor (açık hava: trekking, skiing).',
        'Spor fiilleri kuralı: Top/takım oyunlarında "play" (play basketball), "-ing" ile biten açık hava sporlarında "go" (go swimming, go trekking), bireysel/salon/dövüş sporlarında "do" (do archery, do yoga, do karate) kullanılır.',
        'Simple Present Tense (Geniş Zaman): I/You/We/They öznelerinde fiil yalın; He/She/It öznelerinde olumlu cümlede fiile "-s / -es / -ies" gelir (He goes swimming). Soru ve olumsuzda "does / doesn\'t" gelince fiil tekrar yalın olur!',
        'Sıklık sormak için "How often...?" kullanılır. Cevapta: always (%100), usually (%80), often (%60), sometimes (%40), rarely/seldom (%15), never (%0) veya once a week, twice a day, three times a month ifadeleri gelir.',
        'Maç ve spor kelimeleri: spectators (seyirciler), train hard (sıkı antrenman yapmak), beat (yenmek), draw (berabere kalmak), hit (vurmak), win a gold medal (altın madalya kazanmak).'
      ],
      keyTerms: [
        { term: 'archery (bow & arrow)', definition: 'Okçuluk — Yay (bow) ve ok (arrow) ekipmanlarıyla yapılan bireysel spor.' },
        { term: 'equipment', definition: 'Ekipman / malzeme (helmet: kask, goggles: yüzücü gözlüğü, knee pads: dizlik, racket: raket).' },
        { term: 'draw (a match)', definition: 'Berabere kalmak — İki takımın da aynı skoru alması (ör. 2–2).' },
        { term: 'spectators', definition: 'Seyirciler — Maçı tribünden izleyen izleyiciler.' },
        { term: 'once / twice a week', definition: 'Haftada bir kez / haftada iki kez.' }
      ],
      examTips: [
        'MEB Senaryo 1\'de E7.2.R1 banko okuma sorusudur: Metinde "on Mondays and Fridays" geçiyorsa "How often?" sorusunun cevabı "twice a week" olur!',
        'Sıklık zarflarının yeri: "always, usually, never" ana fiilden ÖNCE (She always trains at 7 a.m.), ama "am/is/are"dan SONRA (He is never late) gelir.',
        '"doesn\'t plays" yazmak en klasik sınav hatasıdır: "doesn\'t" gelince fiildeki "-s" düşer → "He doesn\'t play tennis."'
      ],
      workedExamples: [
        {
          question:
            'Kısa metni okuyup soruları cevaplayın:\n"Mete Gazoz is a famous Turkish archer. He trains six days a week and eats healthy food. He uses a bow and arrows."\n1) How often does he train?\n2) What equipment does he need?',
          solution:
            '1) He trains six days a week.\n2) He needs a bow and arrows.',
          tip: 'Soru "does he...?" ile sorulduğu için olumlu cevap verirken fiile "-s" eklemeyi (trains / needs) unutma!'
        },
        {
          question:
            'Doğru fiili seçin (play / go / do):\n1) My sister _______ gymnastics on Wednesdays.\n2) We _______ trekking in the mountains at weekends.',
          solution:
            '1) does ("My sister" = she → do + es = does gymnastics)\n2) go (trekking "-ing" ile bittiği için "go trekking")',
          tip: 'Özne "he/she/it" olduğunda sadece doğru fiili bulmak yetmez, "-s/-es" takısını da eklemelisin.'
        }
      ],
      flashcards: [
        {
          id: 'ing-fc-6',
          front: 'play / go / do spor kuralı nasıldır?',
          back: 'play → takım/top (play volleyball)\ngo → -ing sporları (go cycling, go swimming)\ndo → bireysel/salon (do archery, do karate)',
          tag: 'Grammar'
        },
        {
          id: 'ing-fc-7',
          front: 'How often do you...? sorusuna nasıl cevap verilir?',
          back: 'once a day (günde 1 kez), twice a week (haftada 2 kez), three times a month, every day, rarely, never.',
          tag: 'Wh-Questions'
        },
        {
          id: 'ing-fc-8',
          front: 'Archery, swimming ve cycling için gereken ekipmanlar?',
          back: 'Archery → bow and arrow\nSwimming → goggles & swimsuit\nCycling → helmet & knee pads',
          tag: 'Vocabulary'
        },
        {
          id: 'ing-fc-9',
          front: 'beat vs draw vs lose',
          back: 'beat = yenmek\ndraw = berabere kalmak\nlose = kaybetmek',
          tag: 'Vocabulary'
        },
        {
          id: 'ing-fc-10',
          front: 'Sıklık zarfları (always, never) cümlede nereye konur?',
          back: 'Fiilden ÖNCE: I always wake up early.\n"am/is/are"dan SONRA: She is never late.',
          tag: 'Grammar'
        }
      ]
    },
    {
      id: 'ing-u3',
      unitNumber: 3,
      unitTitle: 'Unit 3: Biographies',
      title: 'Biyografiler, Tarihler ve Geçmiş Zaman (Simple Past Tense)',
      emoji: '🏆',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'E7.3.R1 & E7.3.W1 — Geçmiş olaylarla ilgili metinlerde isim, tarih ve bilgi bulma; biyografi hakkında kısa metin yazma.',
      summaryPoints: [
        'İsim, sıfat ve yer bildiren geçmiş zaman cümlelerinde (fiil yoksa) "was / were" kullanılır: I/He/She/It → was (wasn\'t); You/We/They → were (weren\'t). Örnek: "Aziz Sancar was born in Mardin in 1946."',
        'Fiil cümlelerinde olumlu yapı "Subject + V2" şeklindedir. Düzenli fiiller "-ed" alır (graduated, moved, discovered, invented, studied, died); düzensiz fiiller (irregular) şekil değiştirir (born, grew up, got married, won, wrote, became, went, had, left).',
        'Olumsuz ve soru cümlelerinde "did / didn\'t" devreye girer ve fiil DAİMA 1. HÂLE (YALIN) döner: "Did Marie Curie win the Nobel Prize?" / "He didn\'t move to Paris."',
        'Tarih edatları (IN – ON kuralı): Sadece yıl veya ay varsa "in" (in 1923, in May); gün + ay birlikteyse "on" (on May 19th, 1919) kullanılır.',
        'Yılların okunuşu: 1900\'lü yıllar ikişerli okunur (1946 → nineteen forty-six, 1881 → eighteen eighty-one). 2000–2009 arası "two thousand (and) ..." şeklinde okunur (2005 → two thousand five).'
      ],
      keyTerms: [
        { term: 'be born / grow up', definition: 'Doğmak (was/were born) / Büyümek (grew up).' },
        { term: 'graduate from', definition: 'Bir okuldan/üniversiteden mezun olmak (graduated from).' },
        { term: 'discover vs invent', definition: 'discover = var olanı keşfetmek (radium); invent = yeni bir icat yapmak (telephone).' },
        { term: 'get an award / win a prize', definition: 'Ödül kazanmak (got an award / won a prize).' },
        { term: 'raise / get married / move to', definition: 'Yetiştirmek / evlenmek (got married) / taşınmak (moved to).' }
      ],
      examTips: [
        'Yazılının EN KRİTİK tuzağı: "didn\'t" ve "Did ...?" gördüğün yerde fiili ASLA V2 yazma! "Did he went?" YANLIŞ → "Did he go?" DOĞRU!',
        'MEB biyografi okuma metinlerinde 4 klasik Wh- sorusu sorulur: Where was s/he born? (nerede), When did s/he graduate? (ne zaman), What did s/he discover/invent? (ne keşfetti/icat etti), How many awards did s/he win? (kaç ödül).',
        'Biyografi yazma (E7.3.W1) sorusunda verilen notları tam cümleye çevirirken özne + V2 + zaman/yer sırasını koru: "He graduated from university in 1969."'
      ],
      workedExamples: [
        {
          question:
            'Parantez içindeki fiilleri Simple Past Tense ile yazın:\n"Marie Curie (1) ________ (be) born in 1867. She (2) ________ (discover) radium and (3) ________ (win) two Nobel Prizes. She (4) ________ (not / stop) working until her death."',
          solution:
            '(1) was\n(2) discovered (düzenli: -ed)\n(3) won (düzensiz: win → won)\n(4) didn\'t stop (olumsuzda didn\'t + yalın fiil!)',
          tip: '"not / stop" olumsuz olduğu için "didn\'t stopped" değil, "didn\'t stop" yazılır.'
        },
        {
          question:
            'Verilen bilgi kartından 2 geçmiş zaman cümlesi yazın:\n• Name: Cahit Arf\n• Birth: 1910, Thessaloniki\n• Achievement: Invent the Arf invariant / Become a brilliant mathematician',
          solution:
            '1) Cahit Arf was born in Thessaloniki in 1910.\n2) He became a brilliant mathematician.',
          tip: 'Şehir ve yıl birlikteyse ikisinin de önüne "in" gelir (in Thessaloniki in 1910).'
        }
      ],
      flashcards: [
        {
          id: 'ing-fc-11',
          front: 'Biyografi ünitesinin en sık çıkan 6 düzensiz fiili (V1 → V2)?',
          back: 'grow up → grew up\nget → got\nwin → won\nwrite → wrote\nbecome → became\nleave → left',
          tag: 'Irregular Verbs'
        },
        {
          id: 'ing-fc-12',
          front: '"didn\'t" veya "Did" kullanılan cümlede fiil nasıl yazılır?',
          back: 'Daima V1 (YALIN HÂLDE)!\nDoğru: Did she win? / He didn\'t move.\nYanlış: Did she won? / He didn\'t moved.',
          tag: 'Sınav Tuzağı'
        },
        {
          id: 'ing-fc-13',
          front: 'Tarihlerde "in" mi "on" mu kullanılır?',
          back: 'Sadece yıl/ay: IN (in 1923, in October)\nGün + Ay varsa: ON (on October 29th, 1923)',
          tag: 'Prepositions'
        },
        {
          id: 'ing-fc-14',
          front: 'discover ve invent arasındaki fark nedir?',
          back: 'discover = doğada zaten var olanı keşfetmek (discover America / radium)\ninvent = yoktan yeni bir araç icat etmek (invent the telephone)',
          tag: 'Vocabulary'
        },
        {
          id: 'ing-fc-15',
          front: '"1946" ve "1881" yılları İngilizce nasıl okunur?',
          back: '1946 → nineteen forty-six\n1881 → eighteen eighty-one',
          tag: 'Dates'
        }
      ]
    },
    {
      id: 'ing-u4',
      unitNumber: 4,
      unitTitle: 'Unit 4: Wild Animals',
      title: 'Yaban Hayatı, Hayvan Grupları ve Koruma (Should / Shouldn\'t)',
      emoji: '🦁',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'E7.4.R1, E7.4.R2 & E7.4.W1 — Yaban hayvanlarını, yaşam alanlarını ve koruma önerilerini (should/shouldn\'t) anlama ve yazma.',
      summaryPoints: [
        'Hayvan sınıfları: Mammals (memeliler: elephant, lion, whale, dolphin, panda), Reptiles (sürüngenler: snake, crocodile, lizard, turtle), Birds (kuşlar: eagle, owl, falcon, penguin), Insects (böcekler) ve Fish (balıklar: shark).',
        'Beslenme türleri: Carnivore (etçil: lion, tiger, eagle), Herbivore (otçil: elephant, giraffe, zebra, panda), Omnivore (hepçil: bear, chimpanzee).',
        'Yaşam alanları (Habitats) ve vücut parçaları: jungle (balta girmemiş orman), savannah (savan), desert (çöl), forest (orman), ocean (okyanus), the Arctic (Kuzey Kutbu); trunk (fil hortumu), tusks (fil dişi), claws (pençe), fur (kürk), scales (pul), wings (kanat), beak (gaga).',
        'Yaban hayatını korumak için tavsiye/gereklilik verirken "should / shouldn\'t + V1 (yalın fiil)" kullanılır: "We should protect wildlife and plant trees." / "We shouldn\'t hunt endangered animals or destroy their habitats."',
        'Kritik fark: Endangered (nesli tehlikede — giant panda, snow leopard, Siberian tiger) hâlâ yaşıyor ama koruma altında; Extinct (nesli tükenmiş — dinosaurs, dodo birds, Tasmanian tigers) artık tamamen yok olmuştur.'
      ],
      keyTerms: [
        { term: 'endangered / extinct', definition: 'Nesli tehlike altında olan / Nesli tamamen tükenmiş olan.' },
        { term: 'habitat / habitat loss', definition: 'Bir canlının doğal yaşam alanı / yaşam alanı kaybı.' },
        { term: 'carnivore / herbivore', definition: 'Etçil (sadece et yiyen) / Otçil (sadece bitki yiyen).' },
        { term: 'prey / hunt (overhunting)', definition: 'Av / avlamak (aşırı ve kaçak avlanma).' },
        { term: 'survive / protect', definition: 'Hayatta kalmak / korumak.' }
      ],
      examTips: [
        'Hocanın Favori Tuzağı: Balina (whale) ve yunus (dolphin) okyanusta yaşar ama balık DEĞİLDİR — "mammals" (memeliler) grubundadır!',
        '"should / shouldn\'t" sonrasında fiile ASLA "-s, -ed, -ing" veya "to" ekleme: "We should to protect" YANLIŞ → "We should protect" DOĞRU!',
        'MEB yazılılarında (E7.4.W1) "How can we protect wild animals? Write 2 sentences." sorusu neredeyse her yıl çıkar: "We should stop overhunting." ve "We shouldn\'t cut down trees / destroy habitats." cümlelerini cepte tut!'
      ],
      workedExamples: [
        {
          question:
            'Kısa bilgiyi okuyup cevaplayın:\n"Elephants are enormous mammals. They live in Africa and Asia. They are herbivores and eat leaves and grass. People hunt them illegally for their ivory tusks."\n1) What kind of animals are elephants?\n2) Why do people hunt elephants?',
          solution:
            '1) They are mammals (and herbivores).\n2) People hunt them illegally for their ivory tusks.',
          tip: '"Why?" sorusuna cevap verirken "Because..." veya "for their tusks" yapısını kullanmak tam puan getirir.'
        },
        {
          question:
            'Yaban hayatını korumak için "should" ve "shouldn\'t" ile birer cümle yazın.',
          solution:
            '1) We should protect endangered animals and keep their habitats clean.\n2) We shouldn\'t hunt wild animals or pollute the seas and forests.',
          tip: 'Biri olumlu (should), biri olumsuz (shouldn\'t) iki net eylem yazarsan yazma rubriğinden tam puan alırsın.'
        }
      ],
      flashcards: [
        {
          id: 'ing-fc-16',
          front: 'carnivore / herbivore / omnivore ne demektir?',
          back: 'carnivore = etçil (lion, shark)\nherbivore = otçil (giraffe, panda)\nomnivore = hepçil (bear)',
          tag: 'Classification'
        },
        {
          id: 'ing-fc-17',
          front: 'endangered ile extinct arasındaki fark nedir?',
          back: 'endangered = nesli tehlikede (panda, tiger)\nextinct = nesli tamamen tükenmiş (dinosaurs, dodo birds)',
          tag: 'Vocabulary'
        },
        {
          id: 'ing-fc-18',
          front: 'should / shouldn\'t kuralı nasıldır?',
          back: 'Subject + should / shouldn\'t + V1 (yalın fiil)\nÖrnek: We shouldn\'t destroy forests.',
          tag: 'Grammar'
        },
        {
          id: 'ing-fc-19',
          front: 'tusks / trunk / claws / scales / beak',
          back: 'tusks = fil dişi\ntrunk = fil hortumu\nclaws = pençe\nscales = pul\nbeak = gaga',
          tag: 'Body Parts'
        },
        {
          id: 'ing-fc-20',
          front: 'Whale ve dolphin hangi hayvan grubundadır?',
          back: 'Mammals (Memeliler)! Denizde yaşasalar da balık (fish) değillerdir.',
          tag: 'Sınav Tuzağı'
        }
      ]
    },
    {
      id: 'ing-u5',
      unitNumber: 5,
      unitTitle: 'Unit 5: Television',
      title: 'TV Programları, Akıllı İşaretler ve Tercihler (Prefer)',
      emoji: '📺',
      examWeight: 'Yüksek',
      mebKazanimi:
        'E7.5.R1 & E7.5.R2 — Televizyon programları, izleme tercihleri (prefer) ve geçmiş olaylarla ilgili basit metinleri anlama.',
      summaryPoints: [
        'Başlıca TV program türleri: documentary (belgesel), quiz show (bilgi yarışması), sitcom (durum komedisi), soap opera (pembe dizi), talk show (sohbet programı), reality show (gerçek yaşam programı), the news (haberler), commercials (reklamlar), series (dizi), discussion (tartışma programı).',
        'Tercih bildirirken "prefer" kullanılır — İki temel kalıp vardır:\n• İsimle: Subject + prefer(s) + Noun 1 + to + Noun 2 (I prefer documentaries to soap operas.)\n• Fiille: Subject + prefer(s) + V-ing + to + V-ing (She prefers watching quiz shows to watching reality shows.)',
        'Görüş bildiren sıfatlar: informative (bilgilendirici), educational (eğitici), amusing/funny (eğlenceli), exciting (heyecanlı), boring (sıkıcı), nonsensical/ridiculous (saçma).',
        'TV Akıllı İşaretleri (TV Signs): General Audiences (genel izleyici), Violence / Horror (şiddet / korku), Negative Examples (olumsuz örnek), 7+ / 13+ / 18+ (yaş sınırı).',
        'Sık çıkan deyim ve kelimeler: couch potato (televizyon bağımlısı, sürekli koltukta TV izleyen), remote control (uzaktan kumanda), episode (bölüm), recommend (tavsiye etmek).'
      ],
      keyTerms: [
        { term: 'documentary', definition: 'Belgesel — Doğa, bilim veya tarih hakkında gerçek bilgiler veren bilgilendirici program.' },
        { term: 'sitcom / soap opera', definition: 'Durum komedisi (güldüren dizi) / Duygusal, uzun soluklu pembe dizi.' },
        { term: 'commercials', definition: 'Reklamlar — Program aralarında ürün tanıtan kısa yayınlar.' },
        { term: 'couch potato', definition: 'TV bağımlısı — Saatlerce koltukta oturup hareketsiz televizyon izleyen kişi.' },
        { term: 'General Audiences', definition: 'Genel izleyici kitlesi — Ailece her yaştan kişinin izleyebileceği program işareti.' }
      ],
      examTips: [
        'Hocanın EN SEVDİĞİ TUZAK: "prefer" yapısında iki şeyi kıyaslarken ASLA "than" kullanma! Her zaman "to" gelir: "I prefer sitcoms TO commercials."',
        'Özne "He / She / It" olduğunda "prefer" fiiline "-s" eklemeyi unutma (Ali prefers...) ve fiil geliyorsa her iki fiile de "-ing" koy (watching ... to watching ...).',
        'Okuma sorularında "test general knowledge / answer questions" görürsen → quiz show; "real facts about wild animals" görürsen → documentary; "makes me laugh" görürsen → sitcom / comedy!'
      ],
      workedExamples: [
        {
          question:
            'Tablodaki işaretlere göre "prefer" kullanarak 2 tam cümle yazın:\n• Ece: Documentaries (✓) / Soap operas (✗)\n• Berat: Watch quiz shows (✓) / Watch commercials (✗)',
          solution:
            '1) Ece prefers documentaries to soap operas.\n2) Berat prefers watching quiz shows to watching commercials.',
          tip: 'Hem Ece hem Berat tekil özne (she/he) olduğu için "prefers" yazdık; ikinci cümlede fiil olduğu için "watching ... to watching" kalıbını kullandık!'
        },
        {
          question:
            'Diyaloğu okuyup soruyu cevaplayın:\n"Kaan: Did you watch the football match last night?\nBora: No, I didn\'t. I watched a great documentary about penguins because I think documentaries are educational."\nSoru: Why does Bora prefer documentaries?',
          solution:
            'Because he thinks documentaries are educational.',
          tip: 'Metinde "I" ile söylenen ifadeyi üçüncü kişiye (he) çevirirken "thinks" (-s takısı) yapmayı unutma.'
        }
      ],
      flashcards: [
        {
          id: 'ing-fc-21',
          front: '"prefer" ile fiil kullanırken formül nedir?',
          back: 'prefer(s) + V-ing + TO + V-ing\nÖrnek: She prefers watching sitcoms to watching the news.\n(ASLA "than" kullanılmaz!)',
          tag: 'Grammar'
        },
        {
          id: 'ing-fc-22',
          front: 'documentary / quiz show / sitcom / commercials',
          back: 'documentary = belgesel\nquiz show = bilgi yarışması\nsitcom = durum komedisi\ncommercials = reklamlar',
          tag: 'TV Genres'
        },
        {
          id: 'ing-fc-23',
          front: 'couch potato & remote control ne demektir?',
          back: 'couch potato = televizyon bağımlısı\nremote control = uzaktan kumanda',
          tag: 'Vocabulary'
        },
        {
          id: 'ing-fc-24',
          front: 'Başlıca TV Akıllı İşaretlerinin İngilizcesi?',
          back: 'General Audiences (Genel izleyici)\nViolence / Horror (Şiddet / Korku)\nNegative Examples (Olumsuz örnekler)',
          tag: 'TV Signs'
        }
      ]
    }
  ],
  practiceQuestions: [
    {
      id: 'ing-pq-1',
      topicId: 'ing-u1',
      type: 'mcq',
      difficulty: 'kolay',
      prompt:
        'Read the sentences and choose the correct word:\n"Selin never changes her mind easily. She always wants things her own way. She is a very ________ girl."',
      options: ['generous', 'stubborn', 'punctual', 'clumsy'],
      correctIndex: 1,
      hint: '"Fikrini kolay kolay değiştirmeyen" kişi için hangi kişilik sıfatı kullanılır?',
      explanation:
        '"Never changes her mind" (fikrini asla kolay değiştirmez) ifadesi "stubborn" (inatçı) sıfatını tanımlar. Generous = cömert, punctual = dakik, clumsy = sakar demektir.'
    },
    {
      id: 'ing-pq-2',
      topicId: 'ing-u1',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt:
        'Complete the comparative sentence with the correct form of the adjective in brackets:\n"Emir plays basketball really well. He is ________ (good) than his brother."',
      acceptedAnswers: ['better'],
      blankPlaceholder: 'Örn: taller',
      hint: '"good" düzensiz (irregular) bir sıfattır; sonuna "-er" almaz!',
      explanation:
        '"good" sıfatının karşılaştırma (comparative) hâli düzensizdir ve "better" olur. Cümlede "than" zaten verildiği için boşluğa "better" yazılır.'
    },
    {
      id: 'ing-pq-3',
      topicId: 'ing-u1',
      type: 'true_false',
      difficulty: 'kolay',
      prompt:
        'True or False?\nWe ask "What does she look like?" when we want to learn about a person\'s physical appearance (height, hair, eyes).',
      correctBool: true,
      hint: '"look" fiili "görünmek" anlamına gelir.',
      explanation:
        'Doğru! "What does she look like?" dış görünüşü (tall, slim, curly hair, blue eyes vb.) sorar. Kişiliği sormak için ise "What is she like?" kullanılır.'
    },
    {
      id: 'ing-pq-4',
      topicId: 'ing-u2',
      type: 'mcq',
      difficulty: 'kolay',
      prompt:
        'Choose the best question to complete the dialogue:\nA: ____________________________?\nB: Three times a week. I go to the sports hall on Mondays, Wednesdays and Fridays.',
      options: [
        'Where do you do archery',
        'How often do you train',
        'What equipment do you need',
        'Who do you play basketball with'
      ],
      correctIndex: 1,
      hint: 'Cevapta "Three times a week" (Haftada üç kez) şeklinde sıklık belirtilmiş!',
      explanation:
        'Bir eylemin ne sıklıkla yapıldığını sormak için "How often...?" sorusu kullanılır. Cevaptaki "Three times a week" doğrudan bu sorunun yanıtıdır.'
    },
    {
      id: 'ing-pq-5',
      topicId: 'ing-u2',
      type: 'matching',
      difficulty: 'orta',
      prompt: 'Match each sport with the equipment you need for it:',
      pairs: [
        { left: 'Archery', right: 'Bow and arrow' },
        { left: 'Swimming', right: 'Goggles' },
        { left: 'Cycling', right: 'Helmet' },
        { left: 'Tennis', right: 'Racket' }
      ],
      hint: 'Archery (okçuluk) ve swimming (yüzme) ekipmanlarından başlarsan diğerleri hemen oturur.',
      explanation:
        'Okçuluk (archery) için yay ve ok (bow and arrow), yüzme (swimming) için gözlük (goggles), bisiklet (cycling) için kask (helmet), tenis (tennis) için raket (racket) gerekir.'
    },
    {
      id: 'ing-pq-6',
      topicId: 'ing-u2',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt:
        'Complete the sentence in Simple Present Tense:\n"Kerem loves water sports. He usually ________ (go) swimming on Saturdays."',
      acceptedAnswers: ['goes'],
      blankPlaceholder: 'Fiilin doğru çekimini yazın',
      hint: 'Özne "He" (3. tekil şahıs) ve cümle Simple Present Tense (geniş zaman)!',
      explanation:
        'Geniş zamanda He/She/It özneleriyle "go" fiiline "-es" eklenir ve "goes" olur.'
    },
    {
      id: 'ing-pq-7',
      topicId: 'ing-u3',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Read the short biography and answer the question:\n"Prof. Dr. Aziz Sancar was born in Savur, Mardin in 1946. He graduated from Istanbul University Faculty of Medicine in 1969. Later, he moved to the USA and did important research on DNA repair. He won the Nobel Prize in Chemistry in 2015."\n\nWhich question DOES NOT have an answer in the text?',
      options: [
        'Where was Aziz Sancar born?',
        'When did he graduate from university?',
        'How many children does he have?',
        'Which prize did he win in 2015?'
      ],
      correctIndex: 2,
      hint: 'Metinde doğum yeri, mezuniyet yılı ve Nobel ödülü geçiyor; peki ailesi veya çocuk sayısı geçiyor mu?',
      explanation:
        'Metinde doğum yeri (Savur, Mardin), mezuniyet yılı (1969) ve 2015\'te kazandığı ödül (Nobel Prize in Chemistry) yer alıyor; ancak çocuk sayısından söz edilmiyor.'
    },
    {
      id: 'ing-pq-8',
      topicId: 'ing-u3',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt:
        'Write the Simple Past Tense (V2) form of the verb in brackets:\n"Albert Einstein ________ (win) the Nobel Prize in Physics in 1921."',
      acceptedAnswers: ['won'],
      blankPlaceholder: 'V2 hâlini yazın',
      hint: '"win" düzensiz bir fiildir; "winned" olmaz!',
      explanation:
        '"win" (kazanmak) fiilinin Simple Past (V2) hâli düzensizdir ve "won" şeklinde yazılır.'
    },
    {
      id: 'ing-pq-9',
      topicId: 'ing-u3',
      type: 'true_false',
      difficulty: 'orta',
      prompt:
        'True or False?\nThe sentence "Did Nikola Tesla invented the radio?" is grammatically CORRECT.',
      correctBool: false,
      hint: 'Soru cümlesinde "Did" varken ana fiile "-ed" gelir mi?',
      explanation:
        'Yanlış! Simple Past Tense soru ve olumsuz cümlelerinde "did / didn\'t" kullanıldığı için ana fiil daima yalın (V1) olur. Doğrusu: "Did Nikola Tesla invent the radio?"'
    },
    {
      id: 'ing-pq-10',
      topicId: 'ing-u3',
      type: 'mcq',
      difficulty: 'zor',
      prompt:
        'Choose the option that completes BOTH blanks correctly:\n"Mustafa Kemal Atatürk arrived in Samsun ________ May 19th, 1919 and founded the Republic of Türkiye ________ 1923."',
      options: ['in / on', 'on / in', 'at / in', 'on / on'],
      correctIndex: 1,
      hint: 'Gün + Ay içeren tam tarihlerde "on", sadece yıl olan tarihlerde "in" kullanılır.',
      explanation:
        '"May 19th, 1919" içinde gün (19th) geçtiği için "on" edatı alır; "1923" ise sadece yıl olduğu için "in" edatı alır. Doğru cevap: "on / in".'
    },
    {
      id: 'ing-pq-11',
      topicId: 'ing-u3',
      type: 'matching',
      difficulty: 'orta',
      prompt: 'Match each irregular verb (V1) with its Simple Past Tense form (V2):',
      pairs: [
        { left: 'grow up', right: 'grew up' },
        { left: 'become', right: 'became' },
        { left: 'write', right: 'wrote' },
        { left: 'leave', right: 'left' }
      ],
      hint: 'Biyografi sorularında en çok çıkan düzensiz fiiller!',
      explanation:
        'Doğru eşleştirmeler: grow up → grew up (büyümek), become → became (olmak), write → wrote (yazmak), leave → left (ayrılmak).'
    },
    {
      id: 'ing-pq-12',
      topicId: 'ing-u4',
      type: 'mcq',
      difficulty: 'kolay',
      prompt:
        'Read the clues and guess the wild animal:\n"I am a huge mammal. I live in Africa and Asia. I am a herbivore. I have got big ears, a long trunk and ivory tusks."\n\nWhich animal is it?',
      options: ['Crocodile', 'Giraffe', 'Elephant', 'Eagle'],
      correctIndex: 2,
      hint: '"trunk" (hortum) ve "ivory tusks" (fil dişi) hangi hayvanın özellikleridir?',
      explanation:
        'Büyük kulaklar, uzun hortum (trunk) ve fildişleri (tusks) olan devasa otçul memeli hayvan "Elephant" (fil)dir.'
    },
    {
      id: 'ing-pq-13',
      topicId: 'ing-u4',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Which of the following is NOT a good suggestion to protect wild animals?',
      options: [
        'We should protect endangered animals\' habitats.',
        'We shouldn\'t pollute rivers, lakes and oceans.',
        'We should cut down more trees in rainforests.',
        'We shouldn\'t hunt wild animals for their fur or tusks.'
      ],
      correctIndex: 2,
      hint: 'Olumsuz soruya dikkat (NOT)! Hangi cümle doğaya ZARAR veren bir öneri yapıyor?',
      explanation:
        '"We should cut down more trees" (Daha fazla ağaç kesmeliyiz) yaban hayatına zarar verir; tam tersine ağaç kesmemeliyiz (shouldn\'t cut down trees).'
    },
    {
      id: 'ing-pq-14',
      topicId: 'ing-u4',
      type: 'true_false',
      difficulty: 'kolay',
      prompt:
        'True or False?\nDinosaurs and dodo birds are extinct animals, which means none of them are alive on Earth today.',
      correctBool: true,
      hint: '"extinct" kelimesinin anlamını hatırla!',
      explanation:
        'Doğru! "Extinct" nesli tamamen tükenmiş demektir. Dinozorlar ve dodo kuşları artık dünyada yaşamayan soyu tükenmiş türlerdir.'
    },
    {
      id: 'ing-pq-15',
      topicId: 'ing-u4',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt:
        'Fill in the blank with "should" or "shouldn\'t":\n"We ________ destroy wild animals\' habitats because they need forests to survive."',
      acceptedAnswers: ["shouldn't", 'should not'],
      blankPlaceholder: 'should / shouldn\'t',
      hint: '"destroy" (yok etmek) olumsuz bir eylem olduğu için yapmamamız gerekir.',
      explanation:
        'Vahşi hayvanların hayatta kalmak için ormanlara ihtiyacı vardır; bu yüzden yaşam alanlarını yok etmemeliyiz → "shouldn\'t" (should not).'
    },
    {
      id: 'ing-pq-16',
      topicId: 'ing-u4',
      type: 'matching',
      difficulty: 'zor',
      prompt: 'Match each wildlife vocabulary word with its meaning:',
      pairs: [
        { left: 'Carnivore', right: 'An animal that eats only meat' },
        { left: 'Habitat', right: 'The natural home of a wild animal' },
        { left: 'Endangered', right: 'At risk of disappearing forever' },
        { left: 'Prey', right: 'An animal hunted by another animal for food' }
      ],
      hint: 'Carnivore = etçil, prey = av demektir.',
      explanation:
        'Carnivore (etçil: sadece et yer), Habitat (doğal yaşam alanı), Endangered (yok olma/nesli tükenme tehlikesi altında), Prey (başka bir hayvanın avladığı canlı).'
    },
    {
      id: 'ing-pq-17',
      topicId: 'ing-u5',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Choose the grammatically CORRECT sentence about TV preferences:',
      options: [
        'Efe prefer watching sitcoms than watching the news.',
        'Efe prefers watch sitcoms to watch the news.',
        'Efe prefers watching sitcoms to watching the news.',
        'Efe prefers watching sitcoms than watch the news.'
      ],
      correctIndex: 2,
      hint: 'Kuralı hatırla: He/She + prefers + V-ing + TO + V-ing!',
      explanation:
        '"Efe" 3. tekil şahıs olduğu için "prefers" olur; prefer yapısında fiiller "-ing" alır ve arada asla "than" değil "to" kullanılır: "Efe prefers watching sitcoms to watching the news."'
    },
    {
      id: 'ing-pq-18',
      topicId: 'ing-u5',
      type: 'mcq',
      difficulty: 'zor',
      prompt:
        'Read the speech bubble and choose the TV programme Tuna wants to watch:\n"Tuna: I love testing my general knowledge and answering interesting questions with my family in the evenings. I think this kind of programme is both exciting and educational!"',
      options: ['Soap opera', 'Commercials', 'Quiz show', 'Horror film'],
      correctIndex: 2,
      hint: '"testing my general knowledge" (genel kültürümü test etmek) ve "answering questions" (soruları yanıtlamak) hangi programdır?',
      explanation:
        'Genel kültür test edilen, soru-cevap şeklinde ilerleyen eğitici ve heyecanlı program "Quiz show" (bilgi yarışması)dur.'
    },
    {
      id: 'ing-pq-19',
      topicId: 'ing-u5',
      type: 'true_false',
      difficulty: 'zor',
      prompt:
        'True or False?\nA "couch potato" is a very sporty person who exercises outdoors every day.',
      correctBool: false,
      hint: '"couch" koltuk demektir — sürekli koltukta oturan biri sportif midir?',
      explanation:
        'Yanlış! "Couch potato", saatlerce koltukta oturup hareketsiz televizyon izleyen (TV bağımlısı) kişi demektir.'
    },
    {
      id: 'ing-pq-20',
      topicId: 'ing-u5',
      type: 'matching',
      difficulty: 'kolay',
      prompt: 'Match each TV programme with its description:',
      pairs: [
        { left: 'Documentary', right: 'Gives real facts about nature, science or history' },
        { left: 'Sitcom', right: 'A funny comedy series about daily life' },
        { left: 'Commercials', right: 'Short advertisements between programmes' },
        { left: 'The news', right: 'Reports current events from around the world' }
      ],
      hint: 'Commercials = reklamlar, sitcom = durum komedisi.',
      explanation:
        'Documentary (belgesel), Sitcom (komedi dizisi), Commercials (reklamlar), The news (güncel olayları aktaran haberler).'
    }
  ],
  examScenarios: [
    {
      id: 'ing-exam-1',
      title: 'MEB Senaryo 1 - Açık Uçlu & Klasik Yazılı',
      subtitle: 'MEB ÖDSGM ortak yazılı formatında 8 açık uçlu ve kısa cevaplı soru',
      durationMinutes: 40,
      difficulty: 'Standart MEB',
      scenarioNote:
        'MEB 7. Sınıf İngilizce 1. Dönem 2. Yazılı konu-soru dağılım tablosundaki E7.1–E7.5 kazanımlarına göre (ağırlık: Biographies, Wild Animals, Television) hazırlanmış tam 100 puanlık klasik sınav.',
      questions: [
        {
          id: 'ing-e1-q1',
          number: 1,
          points: 12,
          kazanim: 'E7.1.W1 — Dış görünüş ve kişilik karşılaştırmaları (Comparatives)',
          format: 'short_answer',
          prompt:
            'Look at the chart and write TWO comparative sentences about Arda and Mert.\n• Height: Arda (165 cm) / Mert (158 cm) → use "tall"\n• Personality: Arda (rarely shares) / Mert (always shares his things) → use "generous"',
          modelAnswer:
            '1) Arda is taller than Mert.\n2) Mert is more generous than Arda.',
          rubricItems: [
            { label: 'Kısa sıfatla doğru karşılaştırma cümlesi (Arda is taller than Mert.)', points: 6 },
            { label: 'Uzun sıfatla doğru karşılaştırma cümlesi (Mert is more generous than Arda.)', points: 6 }
          ],
          hint: '"tall" kısa sıfattır (-er than); "generous" uzun sıfattır (more ... than).'
        },
        {
          id: 'ing-e1-q2',
          number: 2,
          points: 12,
          kazanim: 'E7.2.R1 — Spor rutinleri ve ekipmanlarla ilgili basit metni anlama',
          format: 'open_ended',
          prompt:
            'Read the text and answer the questions in full sentences:\n"Elif is a 7th-grade student and she loves sports. She goes swimming on Tuesdays and Thursdays. She always takes her goggles and swimsuit with her. She never plays football because she thinks it is tiring."\n\n1) How often does Elif go swimming?\n2) What equipment does Elif need for swimming?',
          modelAnswer:
            '1) She goes swimming twice a week (on Tuesdays and Thursdays).\n2) She needs goggles and a swimsuit.',
          rubricItems: [
            { label: '1. soru: Sıklık ifadesini doğru bulma ve yazma (twice a week / on Tuesdays and Thursdays)', points: 6 },
            { label: '2. soru: İki ekipmanı da doğru yazma (goggles and swimsuit)', points: 6 }
          ],
          hint: 'Salı ve Perşembe = haftada iki kez (twice a week).'
        },
        {
          id: 'ing-e1-q3',
          number: 3,
          points: 15,
          kazanim: 'E7.3.R1 — Biyografi metninde isim, tarih ve belirli bilgileri bulma',
          format: 'open_ended',
          prompt:
            'Read the biography of Prof. Dr. Aziz Sancar and answer the questions:\n"Aziz Sancar was born in Savur, Mardin in 1946. He was a very hardworking student. He graduated from Istanbul University Faculty of Medicine in 1969. Then he moved to the USA to study biochemistry. In 2015, he won the Nobel Prize in Chemistry for his studies on DNA repair."\n\n1) Where and when was Aziz Sancar born?\n2) Which university did he graduate from?\n3) When did he win the Nobel Prize in Chemistry?',
          modelAnswer:
            '1) He was born in Savur, Mardin in 1946.\n2) He graduated from Istanbul University (Faculty of Medicine).\n3) He won the Nobel Prize in Chemistry in 2015.',
          rubricItems: [
            { label: '1. soru: Doğum yeri ve yılını eksiksiz yazma (Savur, Mardin / 1946)', points: 5 },
            { label: '2. soru: Mezun olduğu üniversiteyi Simple Past ile yazma (graduated from Istanbul University)', points: 5 },
            { label: '3. soru: Nobel ödülü yılını doğru yazma (won ... in 2015)', points: 5 }
          ],
          hint: 'Sorular geçmiş zamanda (was / did) sorulduğu için cevaplarda V2 (was born, graduated, won) kullan.'
        },
        {
          id: 'ing-e1-q4',
          number: 4,
          points: 15,
          kazanim: 'E7.3.W1 — Geçmiş olaylar hakkında kısa biyografi cümleleri yazma',
          format: 'open_ended',
          prompt:
            'Use the timeline notes below to write THREE sentences about Marie Curie in Simple Past Tense:\n• 1867 — be born in Warsaw, Poland\n• 1898 — discover radium\n• 1903 — win the Nobel Prize in Physics',
          modelAnswer:
            '1) Marie Curie was born in Warsaw, Poland in 1867.\n2) She discovered radium in 1898.\n3) She won the Nobel Prize in Physics in 1903.',
          rubricItems: [
            { label: '1. cümle: "was born" ve doğru edatlar (in Warsaw, Poland in 1867)', points: 5 },
            { label: '2. cümle: Düzenli fiilin doğru V2 çekimi (discovered radium in 1898)', points: 5 },
            { label: '3. cümle: Düzensiz fiilin doğru V2 çekimi (won the Nobel Prize in Physics in 1903)', points: 5 }
          ],
          hint: 'be born → was born, discover → discovered, win → won; yılların önüne "in" koy!'
        },
        {
          id: 'ing-e1-q5',
          number: 5,
          points: 12,
          kazanim: 'E7.4.R1 — Yaban hayatı metninde gerekçe ve açıklamaları anlama',
          format: 'open_ended',
          prompt:
            'Read the paragraph about giant pandas and answer the questions:\n"Giant pandas are black and white mammals. They live in the bamboo forests of China. They are herbivores and they eat bamboo almost all day. Today, giant pandas are endangered because people cut down bamboo forests and destroy their habitats."\n\n1) Where do giant pandas live and what do they eat?\n2) Why are giant pandas endangered?',
          modelAnswer:
            '1) They live in the bamboo forests of China, and they eat bamboo.\n2) They are endangered because people cut down bamboo forests and destroy their habitats.',
          rubricItems: [
            { label: '1. soru: Yaşam alanı (bamboo forests of China) ve beslenme (bamboo) bilgisini doğru yazma', points: 6 },
            { label: '2. soru: Nesillerinin tehlikede olma sebebini doğru yazma (cutting down bamboo forests / destroying habitats)', points: 6 }
          ],
          hint: '2. soruda metindeki "because..." ile başlayan gerekçe bölümüne odaklan.'
        },
        {
          id: 'ing-e1-q6',
          number: 6,
          points: 12,
          kazanim: 'E7.4.W1 — Yaban hayatını korumaya yönelik öneri cümleleri yazma',
          format: 'open_ended',
          prompt:
            'How can we protect wild animals? Write TWO sentences: one with "should" and one with "shouldn\'t".',
          modelAnswer:
            '1) We should protect wild animals\' habitats and plant more trees.\n2) We shouldn\'t hunt endangered animals or pollute the environment.',
          rubricItems: [
            { label: '"should + V1" ile anlamlı ve dilbilgisi doğru bir koruma önerisi yazma', points: 6 },
            { label: '"shouldn\'t + V1" ile anlamlı ve dilbilgisi doğru bir yasak/uyarı önerisi yazma', points: 6 }
          ],
          hint: '"should" ve "shouldn\'t" kelimelerinden sonra fiili yalın (protect, plant, hunt, pollute) kullan.'
        },
        {
          id: 'ing-e1-q7',
          number: 7,
          points: 12,
          kazanim: 'E7.5.R1 — Tercihleri "prefer ... to ..." yapısıyla ifade etme',
          format: 'open_ended',
          prompt:
            'Look at Can\'s and Zeynep\'s TV preferences and write ONE sentence for each person using "prefer(s) ... to ...":\n• Can: Documentaries (✓) / Reality shows (✗)\n• Zeynep: Watch quiz shows (✓) / Watch soap operas (✗)',
          modelAnswer:
            '1) Can prefers documentaries to reality shows.\n2) Zeynep prefers watching quiz shows to watching soap operas.',
          rubricItems: [
            { label: 'Can için doğru yapı (Can prefers documentaries to reality shows.)', points: 6 },
            { label: 'Zeynep için fiille doğru yapı (Zeynep prefers watching quiz shows to watching soap operas.)', points: 6 }
          ],
          hint: 'Her iki cümlede de "prefers" (-s takısı) ve "to" kullan; Zeynep cümlesinde fiillere "-ing" ekle!'
        },
        {
          id: 'ing-e1-q8',
          number: 8,
          points: 10,
          kazanim: 'E7.5.R2 — Geçmiş olaylar ve TV akıllı işaretleriyle ilgili metni anlama',
          format: 'short_answer',
          prompt:
            'Read the text and answer the questions:\n"Last night, Deniz watched a wildlife documentary at 8 p.m. She didn\'t watch the horror film at 10 p.m. because it had the 18+ and Violence/Horror signs."\n\n1) What did Deniz watch last night?\n2) Why didn\'t she watch the horror film?',
          modelAnswer:
            '1) She watched a wildlife documentary.\n2) Because it had the 18+ and Violence/Horror signs.',
          rubricItems: [
            { label: '1. soru: İzlediği programı doğru yazma (watched a wildlife documentary)', points: 5 },
            { label: '2. soru: İzlememe gerekçesini doğru yazma (18+ and Violence/Horror signs)', points: 5 }
          ],
          hint: 'Geçmiş zaman metninde neden-sonuç bağlacı olan "because" sonrasına dikkat et.'
        }
      ]
    },
    {
      id: 'ing-exam-2',
      title: 'MEB Senaryo 2 - Karma & Zorlayıcı Prova',
      subtitle: 'Çoktan seçmeli, boşluk doldurma, doğru-yanlış ve açık uçlu 9 soruluk okul provası',
      durationMinutes: 40,
      difficulty: 'Zorlayıcı Prova',
      scenarioNote:
        'Zorlayıcı öğretmen yazılıları ve MEB ileri bilişsel düzey senaryoları harmanlanarak hazırlanmış 9 soruluk karma prova (Toplam: 100 puan).',
      questions: [
        {
          id: 'ing-e2-q1',
          number: 1,
          points: 10,
          kazanim: 'E7.1.R1 — Dış görünüş, kişilik ve karşılaştırma ayrımı',
          format: 'mcq',
          prompt:
            'Choose the best option to complete the dialogue:\n"Ayşe: What is your new classmate Berk like?\nDuru: ________________________."',
          options: [
            'He is tall and well-built with short dark hair.',
            'He likes playing table tennis and cycling.',
            'He is very punctual, honest and easy-going.',
            'He is wearing a blue jacket and black trainers.'
          ],
          correctIndex: 2,
          modelAnswer: 'C) He is very punctual, honest and easy-going.',
          hint: '"What is he like?" dış görünüşü değil, kişiliği sorar!'
        },
        {
          id: 'ing-e2-q2',
          number: 2,
          points: 10,
          kazanim: 'E7.3.R1 — Simple Past Tense düzensiz fiil kullanımı',
          format: 'fill_blank',
          prompt:
            'Complete the sentence with the Simple Past Tense (V2) form of the verb in brackets:\n"Mustafa Kemal Atatürk ________ (become) the first President of the Republic of Türkiye in 1923."',
          acceptedAnswers: ['became'],
          modelAnswer: 'became',
          hint: '"become" fiilinin V2 hâlinde sadece bir harf değişir (o → a)!'
        },
        {
          id: 'ing-e2-q3',
          number: 3,
          points: 10,
          kazanim: 'E7.4.R2 — Yaban hayvanlarını sınıflandırma',
          format: 'true_false',
          prompt:
            'True or False?\n"Whales and dolphins live in the ocean, so they belong to the fish family, not mammals."',
          correctBool: false,
          modelAnswer: 'Yanlış (False) — Balinalar ve yunuslar denizde yaşasalar da memeliler (mammals) sınıfındadır.',
          hint: 'Balina ve yunuslar yumurtlamaz, yavrularını sütle besler!'
        },
        {
          id: 'ing-e2-q4',
          number: 4,
          points: 10,
          kazanim: 'E7.5.R1 — TV programı tercihlerini anlama',
          format: 'mcq',
          prompt:
            'Read the sentences and find which TV programme Oğuz prefers:\n"Oğuz thinks soap operas are boring and reality shows are nonsensical. He loves laughing and watching funny episodes about a family\'s daily life."',
          options: ['The news', 'A sitcom', 'A discussion programme', 'A wildlife documentary'],
          correctIndex: 1,
          modelAnswer: 'B) A sitcom',
          hint: '"laughing" (gülmek) ve "funny episodes about daily life" (günlük yaşamla ilgili komik bölümler) ipuçlarına bak!'
        },
        {
          id: 'ing-e2-q5',
          number: 5,
          points: 12,
          kazanim: 'E7.2.W1 — Spor türleri, fiilleri ve sıklık ifadeleriyle cümle yazma',
          format: 'short_answer',
          prompt:
            'Complete each sentence correctly using "play / go / do" in Simple Present Tense and write the frequency expression:\n1) Demir ________ (play/go/do) archery ________ (haftada bir kez).\n2) Leyla ________ (play/go/do) cycling ________ (hafta sonları).',
          modelAnswer:
            '1) Demir does archery once a week.\n2) Leyla goes cycling at weekends (on weekends).',
          rubricItems: [
            { label: '1. cümle: "does archery" ve "once a week" doğru kullanımı', points: 6 },
            { label: '2. cümle: "goes cycling" ve "at/on weekends" doğru kullanımı', points: 6 }
          ],
          hint: 'Her iki özne de 3. tekil şahıs (he/she) olduğu için do → does, go → goes olur.'
        },
        {
          id: 'ing-e2-q6',
          number: 6,
          points: 12,
          kazanim: 'E7.3.R1 — Biyografi okuma metninden çıkarım ve bilgi bulma',
          format: 'open_ended',
          prompt:
            'Read the biography of Sabiha Gökçen and answer the questions:\n"Sabiha Gökçen was born in Bursa in 1913. Mustafa Kemal Atatürk adopted her in 1925 and supported her education. She attended the Türkkuşu Aviation School in 1935 and became the world\'s first female combat pilot. She retired in 1964 and died in Ankara in 2001."\n\n1) When did Sabiha Gökçen attend the aviation school and what did she become?\n2) How old was she when she retired in 1964?',
          modelAnswer:
            '1) She attended the aviation school in 1935 and became the world\'s first female combat pilot.\n2) She was 51 years old when she retired (1964 − 1913 = 51).',
          rubricItems: [
            { label: '1. soru: Okula başlama yılı (1935) ve unvanını (first female combat pilot) doğru yazma', points: 6 },
            { label: '2. soru: Emeklilik yaşını doğru hesaplayıp tam cümleyle yazma (51 years old)', points: 6 }
          ],
          hint: '2. soruda emeklilik yılından (1964) doğum yılını (1913) çıkar!'
        },
        {
          id: 'ing-e2-q7',
          number: 7,
          points: 12,
          kazanim: 'E7.4.R1 — Bilgi kartından yaban hayvanı hakkında soruları yanıtlama',
          format: 'open_ended',
          prompt:
            'Read the fact file about African Elephants and answer the questions:\n• Class: Mammal | Diet: Herbivore (leaves, grass, fruit)\n• Habitat: African savannah and forests\n• Lifespan: 60–70 years | Status: Endangered\n• Biggest Threat: Illegal hunting for ivory tusks & habitat loss\n\n1) What is the African elephant\'s habitat and diet?\n2) What are the two main reasons why African elephants are endangered?',
          modelAnswer:
            '1) They live in the African savannah and forests, and they are herbivores (they eat leaves, grass and fruit).\n2) Illegal hunting for their ivory tusks and habitat loss.',
          rubricItems: [
            { label: '1. soru: Habitat ve beslenme türünü doğru yazma', points: 6 },
            { label: '2. soru: Nesillerinin tehlikede olmasının iki temel sebebini yazma', points: 6 }
          ],
          hint: '"Status" (durum) ve "Biggest Threat" (en büyük tehdit) satırlarını dikkatlice oku.'
        },
        {
          id: 'ing-e2-q8',
          number: 8,
          points: 14,
          kazanim: 'E7.4.W1 — Yaban hayatını betimleyen ve koruma önerileri içeren kısa paragraf yazma',
          format: 'open_ended',
          prompt:
            'Write a short paragraph (at least 3 sentences) about an endangered wild animal (for example: Siberian tiger, polar bear, or sea turtle). Include:\n• Its class & habitat (1 sentence)\n• One "should" suggestion to protect it (1 sentence)\n• One "shouldn\'t" warning to save it (1 sentence)',
          modelAnswer:
            'Polar bears are large carnivores and mammals that live in the Arctic. They are endangered because of global warming and melting ice. We should stop global warming and protect their natural habitat. We shouldn\'t pollute the environment or hunt wild animals.',
          rubricItems: [
            { label: 'Hayvanın sınıfı ve yaşam alanını doğru İngilizceyle betimleme', points: 4 },
            { label: '"should + V1" ile doğru koruma önerisi yazma', points: 5 },
            { label: '"shouldn\'t + V1" ile doğru yasak/uyarı cümlesi yazma', points: 5 }
          ],
          hint: 'Basit, net ve dilbilgisi doğru 3–4 cümle kurmak en yüksek puanı getirir.'
        },
        {
          id: 'ing-e2-q9',
          number: 9,
          points: 10,
          kazanim: 'E7.5.R1 — TV Akıllı İşaretlerini tanıma ve sağlıklı TV alışkanlığı yorumlama',
          format: 'short_answer',
          prompt:
            '1) Write the English names of these two TV Smart Signs:\n   a) Suitable for everyone in the family: ____________________\n   b) Contains fighting or scary scenes: ____________________\n2) What does "couch potato" mean? Explain briefly in English or Turkish.',
          modelAnswer:
            '1) a) General Audiences  b) Violence / Horror\n2) A couch potato is a person who spends too much time sitting on the sofa and watching TV without doing exercise (televizyon bağımlısı).',
          rubricItems: [
            { label: '1a: General Audiences ifadesini doğru yazma', points: 3 },
            { label: '1b: Violence / Horror ifadesini doğru yazma', points: 3 },
            { label: '2: "couch potato" deyimini doğru açıklama', points: 4 }
          ],
          hint: 'Ailece izlenen işaret "General Audiences", şiddet/korku "Violence / Horror"!'
        }
      ]
    }
  ]
};

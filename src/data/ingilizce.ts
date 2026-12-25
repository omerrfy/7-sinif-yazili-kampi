import { SubjectData } from '../types/curriculum';

export const ingilizceData: SubjectData = {
  id: 'ingilizce',
  name: 'İngilizce',
  shortName: 'İngilizce',
  emoji: '🇬🇧',
  tagline: 'Senaryo 1 (Unit 1–4): Appearance, Sports, Biographies ve Wild Animals ile 100 puanı kap!',
  accentColor: '#0ea5e9',
  gradient: 'from-sky-500 to-cyan-600',
  examScopeNote:
    'Okulunuzun 7. Sınıf İngilizce 1. Dönem 2. Ortak Yazılı Senaryo 1 tablosuyla %100 uyumlu (7 Soru — Unit 1–4): E7.1.R1 (1 soru), E7.2.W1 (1 soru), E7.3.R1 & E7.3.W1 (2 soru), E7.4.R1, E7.4.R2 & E7.4.W1 (3 soru). Unit 5 (Television) bu yazılıda çıkmadığı için erişime kapatıldı.',
  topics: [
    {
      id: 'ing-u1',
      unitNumber: 1,
      unitTitle: 'Unit 1: Appearance and Personality',
      title: 'Dış Görünüş, Kişilik ve Karşılaştırmalar (Comparatives)',
      emoji: '🧑‍🤝‍🧑',
      examWeight: 'Orta',
      mebKazanimi:
        'E7.1.R1 — Dış görünüş, kişilik ve karşılaştırmalarla ilgili açıklama ve gerekçe (because) içeren basit metinleri anlama (Senaryo 1: 1 soru).',
      summaryPoints: [
        'Dış görünüşü sormak için "What does s/he look like?" (Nasıl görünür?) kullanılır: tall, short, medium height, slim, plump, well-built, straight/wavy/curly hair, hazel eyes, headscarf.',
        'Kişiliği sormak için "What is s/he like?" (Nasıl biridir?) kullanılır: honest (dürüst), generous (cömert), stubborn (inatçı), punctual (dakik), clumsy (sakar), outgoing (dışa dönük), easy-going (uyumlu), selfish (bencil).',
        'Karşılaştırma (Comparative) — Kısa sıfatların sonuna "-er + than" gelir: tall → taller than, slim → slimmer than, funny → funnier than ("y" düşer, "-ier" olur).',
        'Karşılaştırma — Uzun sıfatların (2+ heceli çoğu sıfat) önüne "more ... than" gelir: more generous than, more hardworking than, more outgoing than.',
        'Düzensiz (Irregular) sıfatlar kural tanımaz: good → better than, bad → worse than, far → farther/further than, little → less than, much/many → more than.',
        'E7.1.R1 okuma metinlerinde gerekçeler "because" ile verilir: "Selin is more punctual than Ece because she never arrives late for school." (Why? sorusunun cevabı "because..." kısmındadır!)'
      ],
      keyTerms: [
        { term: 'punctual', definition: 'Dakik — Randevularına ve derslerine hep zamanında gelen.' },
        { term: 'stubborn', definition: 'İnatçı — Fikrini kolay kolay değiştirmeyen.' },
        { term: 'generous / selfish', definition: 'Cömert (paylaşmayı seven) / Bencil (sadece kendini düşünen).' },
        { term: 'clumsy', definition: 'Sakar — Sık sık bir şeyleri düşüren veya kıran.' },
        { term: 'outgoing / shy', definition: 'Dışa dönük, kolay arkadaş edinen / Utangaç, çekingen.' }
      ],
      examTips: [
        'Hocanın Favori Tuzağı: "What does Ali look like?" (dış görünüş), "What is Ali like?" (kişilik) ve "What does Ali like?" (hobileri) sorularını ASLA karıştırma!',
        'Senaryo 1\'de E7.1.R1 okuma sorusu çıkar: Metindeki "because" gerekçesini bulup soruyu tam cümleyle cevapla ("Because he always tells the truth.").',
        'Comparative cümlesinde "more taller" veya "gooder" yazmak puan götürür: kısa sıfatlarda sadece "-er", "good" yerine her zaman "better" yaz!'
      ],
      workedExamples: [
        {
          question:
            'Kısa metni okuyup soruları cevaplayın (E7.1.R1):\n"Arda is taller and slimmer than Mert. Mert is more outgoing than Arda because he loves making new friends, whereas Arda is a bit shy. However, Arda is more punctual than Mert because he is never late for class."\n1) Why is Mert more outgoing than Arda?\n2) Who is more punctual?',
          solution:
            '1) Because he loves making new friends.\n2) Arda is more punctual than Mert (because he is never late for class).',
          tip: '"Why?" sorusunun cevabını metindeki "because" bağlacının hemen arkasında bulursun!'
        },
        {
          question:
            'Boşlukları parantez içindeki sıfatların Comparative hâliyle doldurun:\n1) Defne is ______________ (tall) her sister.\n2) Mert is ______________ (generous) Kerem, and his English is ______________ (good) mine.',
          solution:
            '1) taller than ("tall" kısa sıfat → -er + than)\n2) more generous than ("generous" uzun sıfat → more + sıfat + than), better than ("good" düzensiz sıfattır → better + than).',
          tip: 'Her karşılaştırma yapısından sonra "than" kelimesini yazmayı unutma!'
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
      title: 'Spor Rutinleri ve Sıklık Zarflarıyla Yazma (E7.2.W1)',
      emoji: '🏹',
      examWeight: 'Orta',
      mebKazanimi:
        'E7.2.W1 — Sıklık zarfları (always, usually, often, sometimes, rarely, never; once/twice a week) kullanarak günlük rutinler ve spor aktiviteleri hakkında cümleler yazma (Senaryo 1: 1 soru).',
      summaryPoints: [
        'Sıklık zarfları (Frequency Adverbs) cümlede ana fiilden ÖNCE, "am/is/are"dan SONRA gelir: always (%100), usually (%80), often (%60), sometimes (%40), rarely/seldom (%15), never (%0). Örnek: "She always goes jogging in the morning." / "He is never late."',
        'Sayısal sıklık ifadeleri cümlenin SONUNA konur: every day (her gün), once a week (haftada 1 kez), twice a week (haftada 2 kez), three times a week (haftada 3 kez), at weekends (hafta sonları).',
        'Spor fiilleri kuralı: Top/takım oyunlarında "play" (play basketball, play table tennis), "-ing" sporlarında "go" (go swimming, go cycling, go jogging, go trekking), bireysel/salon/dövüş sporlarında "do" (do archery, do yoga, do karate, do gymnastics) kullanılır.',
        'Simple Present Tense (Geniş Zaman): I/You/We/They öznelerinde fiil yalın; He/She/It öznelerinde olumlu cümlede fiile "-s / -es / -ies" gelir (He goes swimming / She does archery). Soru ve olumsuzda "does / doesn\'t" gelince fiil yalın olur!',
        'Spor türleri ve ekipmanlar: Individual (archery, swimming, cycling), Team (volleyball, football), Indoor (gymnastics, table tennis), Outdoor (trekking, skiing); bow & arrow, goggles, helmet, knee pads, racket, trainers.'
      ],
      keyTerms: [
        { term: 'always / usually / often', definition: 'Her zaman (%100) / Genellikle (%80) / Sık sık (%60) — ana fiilden önce gelir.' },
        { term: 'sometimes / rarely / never', definition: 'Bazen (%40) / Nadiren (%15) / Asla (%0) — "never" olumlu cümlede olumsuz anlam verir.' },
        { term: 'once / twice / three times a week', definition: 'Haftada 1 kez / 2 kez / 3 kez — cümlenin sonuna yazılır.' },
        { term: 'archery (bow & arrow)', definition: 'Okçuluk — Yay (bow) ve ok (arrow) ile yapılan bireysel spor ("do archery").' },
        { term: 'equipment', definition: 'Ekipman / malzeme (helmet: kask, goggles: yüzücü gözlüğü, knee pads: dizlik, racket: raket).' }
      ],
      examTips: [
        'Senaryo 1\'de E7.2.W1 YAZMA sorusu çıkar! Tabloda "Mon & Thu" görürsen "twice a week", "Every day" görürsen "always", "0 days / ✗" görürsen "never" yaz!',
        'Hocanın Favori Tuzağı: "He goes always swimming" YANLIŞ → "He always goes swimming" DOĞRU! Sıklık zarfı fiilden ÖNCE gelir; "twice a week" gibi ifadeler ise cümle SONUNA gelir.',
        '"never" zaten olumsuz anlam taşır; bu yüzden "She doesn\'t never play football" YANLIŞ → "She never plays football" DOĞRU! (He/She/It\'te "-s" takısını unutma!)'
      ],
      workedExamples: [
        {
          question:
            'Tabloya bakarak E7.2.W1 kazanımına uygun 3 tam cümle yazın (Elif\'in haftalık programı):\n• Go swimming: Tuesdays & Fridays\n• Go jogging: Every morning\n• Play football: Never',
          solution:
            '1) Elif goes swimming twice a week.\n2) She always goes jogging in the morning.\n3) She never plays football.',
          tip: 'Özne "Elif / She" olduğu için fiillere "-es / -s" (goes, plays) eklemeyi ve "always / never"ı fiilden ÖNCE yazmayı unutma!'
        },
        {
          question:
            'Doğru fiili (play / go / do) ve sıklık zarfını doğru sırayla kullanarak cümleleri düzeltin:\n1) My brother (usually / do) archery at weekends.\n2) We (go / sometimes) trekking in the mountains.',
          solution:
            '1) My brother usually does archery at weekends.\n2) We sometimes go trekking in the mountains.',
          tip: '"My brother = he" olduğundan "do" fiili "does" olur; "sometimes" fiilden önce gelir.'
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
          front: 'Sıklık zarflarının (always, rarely, never) cümledeki yeri neresidir?',
          back: 'Ana fiilden ÖNCE: She always trains hard.\n"am/is/are"dan SONRA: He is never late.\n(once/twice a week → cümlenin SONUNA!)',
          tag: 'E7.2.W1 Yazma'
        },
        {
          id: 'ing-fc-8',
          front: 'How often do you...? sorusuna nasıl cevap verilir?',
          back: 'once a day (günde 1 kez), twice a week (haftada 2 kez), three times a month, every day, rarely, never.',
          tag: 'Wh-Questions'
        },
        {
          id: 'ing-fc-9',
          front: 'Archery, swimming ve cycling için gereken ekipmanlar?',
          back: 'Archery → bow and arrow\nSwimming → goggles & swimsuit\nCycling → helmet & knee pads',
          tag: 'Vocabulary'
        },
        {
          id: 'ing-fc-10',
          front: '"never" ile cümle kurarken yapılan klasik hata nedir?',
          back: 'Yanlış: He doesn\'t never play football.\nDoğru: He never plays football.\n("never" zaten olumsuz anlam verir, doesn\'t kullanılmaz!)',
          tag: 'Sınav Tuzağı'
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
        'E7.3.R1 & E7.3.W1 — Geçmiş olaylarla ilgili yazılı metinlerde isim ve tarihleri bulma; geçmiş olaylar hakkında kısa ve basit biyografi/rapor yazma (Senaryo 1: 2 soru).',
      summaryPoints: [
        'İsim, sıfat ve yer bildiren geçmiş zaman cümlelerinde (fiil yoksa) "was / were" kullanılır: I/He/She/It → was (wasn\'t); You/We/They → were (weren\'t). Örnek: "Aziz Sancar was born in Mardin in 1946."',
        'Fiil cümlelerinde olumlu yapı "Subject + V2" şeklindedir. Düzenli fiiller "-ed" alır (graduated, moved, discovered, invented, studied, retired, died); düzensiz fiiller (irregular) şekil değiştirir (grew up, got married, won, wrote, became, went, had, left).',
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
        'Senaryo 1\'de bu üniteden 2 SORU geliyor: 1 okuma sorusu (E7.3.R1 — isim ve tarih bulma) + 1 yazma sorusu (E7.3.W1 — zaman çizelgesinden geçmiş zaman cümleleri yazma)!',
        'Yazılının EN KRİTİK tuzağı: "didn\'t" ve "Did ...?" gördüğün yerde fiili ASLA V2 yazma! "Did he went?" YANLIŞ → "Did he go?" DOĞRU!',
        'Biyografi yazma (E7.3.W1) sorusunda verilen notları tam cümleye çevirirken "Özne + V2 + Nesne + Yer + Zaman" sırasını koru: "Marie Curie discovered radium in 1898."'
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
            'Verilen zaman çizelgesinden E7.3.W1 kazanımına uygun 2 geçmiş zaman cümlesi yazın:\n• 1913 — Sabiha Gökçen / be born in Bursa\n• 1935 — attend Türkkuşu Aviation School / become the first female combat pilot',
          solution:
            '1) Sabiha Gökçen was born in Bursa in 1913.\n2) She attended Türkkuşu Aviation School in 1935 and became the first female combat pilot.',
          tip: 'Şehir ve yıl birlikteyse ikisinin de önüne "in" gelir (in Bursa in 1913).'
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
      title: 'Yaban Hayatı: Geçmiş/Şimdi, Hayvan İsimleri ve Koruma (Should/Shouldn\'t)',
      emoji: '🦁',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'E7.4.R1, E7.4.R2 & E7.4.W1 — Geçmiş ve şimdiki olayları gerekçeleriyle anlama, yaban hayvanı isimlerini metinden bulma ve yaban hayatını betimleyip koruma önerisi yazma (Senaryo 1: 3 soru — En Yüksek Ağırlık!).',
      summaryPoints: [
        'Hayvan sınıfları (E7.4.R2): Mammals (memeliler: elephant, lion, tiger, whale, dolphin, panda, polar bear, giraffe, cheetah, camel), Reptiles (sürüngenler: snake, crocodile, lizard, sea turtle), Birds (kuşlar: eagle, owl, falcon, penguin), Insects (böcekler) ve Fish (balıklar: shark).',
        'Beslenme türleri ve yaşam alanları (Habitats): Carnivore (etçil: lion, shark, eagle), Herbivore (otçil: elephant, giraffe, zebra, panda), Omnivore (hepçil: bear); savannah (savan), jungle (balta girmemiş orman), desert (çöl), forest (orman), ocean (okyanus), rivers (nehirler), the Arctic (Kuzey Kutbu).',
        'Vücut parçaları: trunk (fil hortumu), tusks (fil dişi), claws (pençe), fur (kürk), scales (pul), wings (kanat), beak (gaga), tail (kuyruk), sharp teeth (keskin dişler), long neck (uzun boyun).',
        'Geçmiş ve şimdiki olaylar + gerekçeler (E7.4.R1): Geçmişte soyu tükenenler (Extinct — dinosaurs, dodo birds, Tasmanian tigers) için Simple Past + "because" kullanılır ("Dodo birds became extinct because people hunted them."). Günümüzde nesli tehlikede olanlar (Endangered — giant pandas, Siberian tigers, African elephants) için Simple Present + "because" kullanılır ("Pandas are endangered because people cut down bamboo forests.").',
        'Yaban hayatını betimleme ve koruma yazma (E7.4.W1): "should / shouldn\'t + V1 (yalın fiil)" kullanılır: "We should protect wildlife, plant trees and keep habitats clean." / "We shouldn\'t hunt wild animals, cut down trees or pollute the seas."'
      ],
      keyTerms: [
        { term: 'endangered / extinct', definition: 'Nesli tehlike altında olan (hâlâ yaşıyor) / Nesli tamamen tükenmiş olan (artık yok).' },
        { term: 'habitat / deforestation', definition: 'Doğal yaşam alanı / ormansızlaşma (ağaçların yok edilmesi).' },
        { term: 'carnivore / herbivore / omnivore', definition: 'Etçil (sadece et yer) / Otçil (sadece bitki yer) / Hepçil (hem et hem bitki yer).' },
        { term: 'prey / overhunting', definition: 'Av / aşırı ve kaçak avlanma.' },
        { term: 'survive / protect / destroy', definition: 'Hayatta kalmak / korumak / yok etmek.' }
      ],
      examTips: [
        'DİKKAT! Senaryo 1\'deki 7 sorunun 3 TANESİ (44 puan!) bu üniteden geliyor: E7.4.R1 (geçmiş/şimdi + because), E7.4.R2 (metinden hayvan adı bulma), E7.4.W1 (hayvan betimleme + should/shouldn\'t yazma)!',
        'Hocanın Favori Tuzağı: Balina (whale) ve yunus (dolphin) okyanusta yaşar ama balık DEĞİLDİR — "mammals" (memeliler) grubundadır!',
        '"should / shouldn\'t" sonrasında fiile ASLA "-s, -ed, -ing" veya "to" ekleme: "We should to protect" YANLIŞ → "We should protect" DOĞRU!'
      ],
      workedExamples: [
        {
          question:
            'Kısa metni okuyup soruları cevaplayın (E7.4.R1 & E7.4.R2):\n"Dodo birds lived on Mauritius Island in the past, and they became extinct in the 17th century because sailors hunted them. Today, African elephants are endangered herbivores because people hunt them illegally for their ivory tusks."\n1) Why did dodo birds become extinct in the past?\n2) Spot two wild animals in the text: one extinct and one endangered.',
          solution:
            '1) Because sailors hunted them.\n2) Extinct: Dodo birds | Endangered: African elephants.',
          tip: 'Metinde "in the past / became extinct" geçmişi, "Today / are endangered" bugünü anlatır!'
        },
        {
          question:
            'Yaban hayatını betimleyen ve koruma önerisi veren 3 cümle yazın (E7.4.W1 — Siberian Tigers):',
          solution:
            '1) Siberian tigers are endangered carnivores and mammals that live in snowy forests.\n2) We should protect their natural habitats and stop illegal hunting.\n3) We shouldn\'t hunt wild animals for their fur or cut down trees.',
          tip: '1 betimleme cümlesi + 1 "should" cümlesi + 1 "shouldn\'t" cümlesi yazarsan E7.4.W1\'den kesin tam puan alırsın!'
        }
      ],
      flashcards: [
        {
          id: 'ing-fc-16',
          front: 'carnivore / herbivore / omnivore ne demektir?',
          back: 'carnivore = etçil (lion, shark, eagle)\nherbivore = otçil (giraffe, elephant, panda)\nomnivore = hepçil (bear)',
          tag: 'Classification'
        },
        {
          id: 'ing-fc-17',
          front: 'endangered ile extinct arasındaki fark nedir?',
          back: 'endangered = nesli tehlikede (giant panda, Siberian tiger)\nextinct = nesli tamamen tükenmiş (dinosaurs, dodo birds, Tasmanian tigers)',
          tag: 'E7.4.R1 Banko'
        },
        {
          id: 'ing-fc-18',
          front: 'should / shouldn\'t kuralı nasıldır?',
          back: 'Subject + should / shouldn\'t + V1 (yalın fiil)\nÖrnek: We should protect wildlife.\nWe shouldn\'t destroy forests.',
          tag: 'E7.4.W1 Yazma'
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
          back: 'Mammals (Memeliler)! Denizde yaşasalar da balık (fish) veya sürüngen değillerdir.',
          tag: 'Sınav Tuzağı'
        },
        {
          id: 'ing-fc-21',
          front: 'En çok çıkan 6 yaban hayvanı ve yaşam alanı (E7.4.R2)?',
          back: 'Cheetah & Giraffe → Savannah\nPolar bear → The Arctic\nCrocodile → Rivers / Swamps\nCamel → Desert\nGiant panda → Bamboo forests',
          tag: 'E7.4.R2 Hayvanlar'
        }
      ]
    },
    {
      id: 'ing-u5',
      unitNumber: 5,
      unitTitle: 'Unit 5: Television',
      title: 'TV Programları, Akıllı İşaretler ve Tercihler (Prefer)',
      emoji: '📺',
      examWeight: 'Orta',
      locked: true,
      lockedReason: 'Senaryo 1 tablosunda yok (Unit 5 bu yazılıda çıkmıyor)',
      mebKazanimi:
        'E7.5.R1 & E7.5.R2 — Televizyon programları, izleme tercihleri (prefer) ve geçmiş olaylarla ilgili basit metinleri anlama.',
      summaryPoints: [
        'Başlıca TV program türleri: documentary (belgesel), quiz show (bilgi yarışması), sitcom (durum komedisi), soap opera (pembe dizi), talk show (sohbet programı), reality show, the news (haberler), commercials (reklamlar).',
        'Tercih bildirirken "prefer(s) + Noun/V-ing + to + Noun/V-ing" yapısı kullanılır (arada "than" değil "to" gelir).',
        'TV Akıllı İşaretleri: General Audiences (genel izleyici), Violence / Horror (şiddet / korku), Negative Examples (olumsuz örnek), 7+ / 13+ / 18+.',
        'Sık çıkan kelimeler: informative, educational, amusing, boring, nonsensical, couch potato, remote control, episode.'
      ],
      keyTerms: [
        { term: 'documentary', definition: 'Belgesel — Doğa, bilim veya tarih hakkında gerçek bilgiler veren program.' },
        { term: 'sitcom / soap opera', definition: 'Durum komedisi / Uzun soluklu pembe dizi.' },
        { term: 'couch potato', definition: 'Televizyon bağımlısı — Saatlerce hareketsiz TV izleyen kişi.' }
      ],
      examTips: [
        'Bu ünite okulunuzun 1. Dönem 2. Yazılı Senaryo 1 tablosunda yer almamaktadır.',
        '2. dönem çalışmalarında "prefer ... to ..." kuralını (asla "than" kullanmadan) tekrar edebilirsin.'
      ],
      workedExamples: [
        {
          question: 'Ece: Documentaries (✓) / Soap operas (✗) → "prefer" ile cümle kurun.',
          solution: 'Ece prefers documentaries to soap operas.',
          tip: 'Unit 5 bu yazılı için kapalıdır.'
        },
        {
          question: 'Berat: Watch quiz shows (✓) / Watch commercials (✗) → "prefer" ile cümle kurun.',
          solution: 'Berat prefers watching quiz shows to watching commercials.',
          tip: 'Unit 5 bu yazılı için kapalıdır.'
        }
      ],
      flashcards: [
        {
          id: 'ing-fc-22',
          front: '"prefer" ile fiil kullanırken formül nedir?',
          back: 'prefer(s) + V-ing + TO + V-ing\n(ASLA "than" kullanılmaz!)',
          tag: 'Grammar'
        },
        {
          id: 'ing-fc-23',
          front: 'documentary / quiz show / sitcom / commercials',
          back: 'documentary = belgesel, quiz show = bilgi yarışması, sitcom = durum komedisi, commercials = reklamlar',
          tag: 'TV Genres'
        },
        {
          id: 'ing-fc-24',
          front: 'couch potato & remote control ne demektir?',
          back: 'couch potato = televizyon bağımlısı\nremote control = uzaktan kumanda',
          tag: 'Vocabulary'
        },
        {
          id: 'ing-fc-25',
          front: 'Başlıca TV Akıllı İşaretlerinin İngilizcesi?',
          back: 'General Audiences, Violence / Horror, Negative Examples',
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
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Read the text and answer the question (E7.1.R1):\n"Kaan and Berk are brothers. Kaan is taller and slimmer than Berk. Berk is more outgoing than Kaan because he loves talking to new people and making friends easily. However, Kaan is more punctual than Berk because he always arrives on time."\n\nWhy is Berk more outgoing than Kaan?',
      options: [
        'Because he is taller and slimmer than Kaan.',
        'Because he always arrives on time for school.',
        'Because he loves talking to new people and making friends easily.',
        'Because he is very shy and quiet.'
      ],
      correctIndex: 2,
      hint: 'Metinde "more outgoing" ifadesinin hemen arkasındaki "because" gerekçesine bak!',
      explanation:
        'Metinde açıkça "Berk is more outgoing than Kaan because he loves talking to new people and making friends easily." yazmaktadır.'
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
        'Complete the sentence in Simple Present Tense (E7.2.W1):\n"Kerem loves water sports. He usually ________ (go) swimming on Saturdays."',
      acceptedAnswers: ['goes'],
      blankPlaceholder: 'Fiilin doğru çekimini yazın',
      hint: 'Özne "He" (3. tekil şahıs) ve cümle Simple Present Tense (geniş zaman)!',
      explanation:
        'Geniş zamanda He/She/It özneleriyle "go" fiiline "-es" eklenir ve "goes" olur.'
    },
    {
      id: 'ing-pq-7',
      topicId: 'ing-u2',
      type: 'true_false',
      difficulty: 'orta',
      prompt:
        'True or False? (E7.2.W1)\nThe sentence "She goes always jogging before school." has the CORRECT word order for frequency adverbs.',
      correctBool: false,
      hint: '"always" gibi sıklık zarfları ana fiilden ÖNCE mi gelir, SONRA mı?',
      explanation:
        'Yanlış! "always, usually, often, sometimes, rarely, never" sıklık zarfları ana fiilden ÖNCE gelir. Doğrusu: "She always goes jogging before school."'
    },
    {
      id: 'ing-pq-8',
      topicId: 'ing-u3',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Read the short biography and answer the question (E7.3.R1):\n"Prof. Dr. Aziz Sancar was born in Savur, Mardin in 1946. He graduated from Istanbul University Faculty of Medicine in 1969. Later, he moved to the USA and did important research on DNA repair. He won the Nobel Prize in Chemistry in 2015."\n\nWhich question DOES NOT have an answer in the text?',
      options: [
        'Where was Aziz Sancar born?',
        'When did he graduate from university?',
        'How many children does he have?',
        'Which prize did he win in 2015?'
      ],
      correctIndex: 2,
      hint: 'Metinde doğum yeri, mezuniyet yılı ve Nobel ödülü geçiyor; peki çocuk sayısı geçiyor mu?',
      explanation:
        'Metinde doğum yeri (Savur, Mardin), mezuniyet yılı (1969) ve 2015\'te kazandığı ödül (Nobel Prize in Chemistry) yer alıyor; ancak çocuk sayısından söz edilmiyor.'
    },
    {
      id: 'ing-pq-9',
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
      id: 'ing-pq-10',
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
      id: 'ing-pq-11',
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
      id: 'ing-pq-12',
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
      id: 'ing-pq-13',
      topicId: 'ing-u3',
      type: 'mcq',
      difficulty: 'zor',
      prompt:
        'Read the timeline about Marie Curie and choose the CORRECT statement (E7.3.R1):\n• 1867: Born in Warsaw, Poland\n• 1898: Discovered radium and polonium\n• 1903: Won the Nobel Prize in Physics\n• 1911: Won the Nobel Prize in Chemistry',
      options: [
        'She was born in Poland in nineteen eighty-seven.',
        'She discovered radium after she won the Nobel Prize in Physics.',
        'She won her second Nobel Prize in nineteen eleven (1911).',
        'She only won one Nobel Prize in her lifetime.'
      ],
      correctIndex: 2,
      hint: 'Yılları sırasıyla kontrol et: 1867 (eighteen sixty-seven), 1898, 1903, 1911 (nineteen eleven).',
      explanation:
        'Marie Curie 1903\'te Fizik, 1911\'de (nineteen eleven) Kimya alanında ikinci Nobel Ödülü\'nü kazandı. Bu nedenle C seçeneği doğrudur.'
    },
    {
      id: 'ing-pq-14',
      topicId: 'ing-u4',
      type: 'mcq',
      difficulty: 'kolay',
      prompt:
        'Read the clues and spot the wild animal (E7.4.R2):\n"I am a huge mammal. I live in Africa and Asia. I am a herbivore. I have got big ears, a long trunk and ivory tusks."\n\nWhich animal is it?',
      options: ['Crocodile', 'Giraffe', 'Elephant', 'Eagle'],
      correctIndex: 2,
      hint: '"trunk" (hortum) ve "ivory tusks" (fil dişi) hangi hayvanın özellikleridir?',
      explanation:
        'Büyük kulaklar, uzun hortum (trunk) ve fildişleri (tusks) olan devasa otçul memeli hayvan "Elephant" (fil)dir.'
    },
    {
      id: 'ing-pq-15',
      topicId: 'ing-u4',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Which of the following is NOT a good suggestion to protect wild animals (E7.4.W1)?',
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
      id: 'ing-pq-16',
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
      id: 'ing-pq-17',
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
      id: 'ing-pq-18',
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
        'Carnivore (etçil: sadece et yer), Habitat (doğal yaşam alanı), Endangered (nesli tükenme tehlikesi altında), Prey (başka bir hayvanın avladığı canlı).'
    },
    {
      id: 'ing-pq-19',
      topicId: 'ing-u4',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Read the short text about past events and answer the question (E7.4.R1):\n"Dodo birds lived on Mauritius Island in the 1600s. They couldn\'t fly, so they built their nests on the ground. They became extinct in the 17th century because sailors hunted them and destroyed their nests."\n\nWhy did dodo birds become extinct?',
      options: [
        'Because they flew away to another continent.',
        'Because sailors hunted them and destroyed their nests.',
        'Because there was no water in the ocean.',
        'Because they only ate bamboo trees.'
      ],
      correctIndex: 1,
      hint: 'Metindeki "became extinct ... because..." kısmını oku!',
      explanation:
        'Metinde dodo kuşlarının 17. yüzyılda neslinin tükenme nedeni açıkça verilmiş: "because sailors hunted them and destroyed their nests."'
    },
    {
      id: 'ing-pq-20',
      topicId: 'ing-u4',
      type: 'mcq',
      difficulty: 'zor',
      prompt:
        'Read the wildlife report and spot the animal described (E7.4.R2):\n"During our virtual safari, we saw a camel in the desert, a crocodile in a river, a polar bear in the Arctic, and a cheetah in the African savannah. The cheetah is the fastest land carnivore, and it can run over 100 km/h to catch its prey."\n\nWhich animal in the text is a fast carnivore living in the African savannah?',
      options: ['Camel', 'Crocodile', 'Polar bear', 'Cheetah'],
      correctIndex: 3,
      hint: 'Metinde "African savannah" ve "fastest land carnivore" ipuçları hangi hayvan için verilmiş?',
      explanation:
        'Afrika savanında yaşayan ve saatte 100 km\'nin üzerinde koşabilen en hızlı kara etçili "Cheetah" (çita)dır.'
    },
    {
      id: 'ing-pq-21',
      topicId: 'ing-u4',
      type: 'true_false',
      difficulty: 'zor',
      prompt:
        'True or False?\n"Whales and dolphins live in the ocean, so they are reptiles, not mammals."',
      correctBool: false,
      hint: 'Balina ve yunuslar hangi hayvan sınıfındadır?',
      explanation:
        'Yanlış! Balinalar (whales) ve yunuslar (dolphins) okyanusta yaşasalar da sürüngen veya balık değil, memeliler (mammals) grubundadır.'
    },
    {
      id: 'ing-pq-22',
      topicId: 'ing-u4',
      type: 'matching',
      difficulty: 'kolay',
      prompt: 'Match each wild animal with its class and habitat (E7.4.R2):',
      pairs: [
        { left: 'Polar bear', right: 'Mammal living in the Arctic' },
        { left: 'Crocodile', right: 'Reptile living in rivers and swamps' },
        { left: 'Eagle', right: 'Bird with sharp claws and strong wings' },
        { left: 'Shark', right: 'Carnivore fish living in the ocean' }
      ],
      hint: 'Polar = kutup (the Arctic), reptile = sürüngen (crocodile).',
      explanation:
        'Polar bear (Kuzey Kutbu memelisi), Crocodile (nehir/bataklık sürüngeni), Eagle (keskin pençeli ve güçlü kanatlı kuş), Shark (okyanusta yaşayan etçil balık).'
    }
  ],
  examScenarios: [
    {
      id: 'ing-exam-1',
      title: 'MEB Senaryo 1 (Okul Sınavı) — Prova 1 (7 Soru • 100 Puan)',
      subtitle: 'Okulunuzun Senaryo 1 tablosuyla birebir uyumlu 7 açık uçlu ve kısa cevaplı soru (Unit 1–4)',
      durationMinutes: 40,
      difficulty: 'Standart MEB',
      scenarioNote:
        'Resmi 7. Sınıf İngilizce 1. Dönem 2. Ortak Yazılı Senaryo 1 dağılımı: E7.1.R1 (1), E7.2.W1 (1), E7.3.R1 (1), E7.3.W1 (1), E7.4.R1 (1), E7.4.R2 (1), E7.4.W1 (1) — Toplam 7 soru, 100 puan. Unit 5 (Television) kapsam dışıdır.',
      questions: [
        {
          id: 'ing-e1-q1',
          number: 1,
          points: 14,
          kazanim: 'E7.1.R1 — Dış görünüş, kişilik ve karşılaştırmalarla ilgili gerekçeli metni anlama',
          format: 'open_ended',
          prompt:
            'Read the text and answer the questions in full sentences:\n"Defne and İpek are twin sisters, but they are very different. Defne is taller and slimmer than İpek. İpek is more outgoing than Defne because she loves making new friends, whereas Defne is a bit shy. However, Defne is more punctual than İpek because she never arrives late for school."\n\n1) How does Defne look compared to İpek?\n2) Why is İpek more outgoing than Defne, and who is more punctual?',
          modelAnswer:
            '1) Defne is taller and slimmer than İpek.\n2) İpek is more outgoing than Defne because she loves making new friends. Defne is more punctual than İpek.',
          rubricItems: [
            { label: '1. soru: Fiziksel görünüş karşılaştırmasını doğru yazma (taller and slimmer than İpek)', points: 7 },
            { label: '2. soru: Gerekçeyi ("because she loves making new friends") ve daha dakik olan kişiyi (Defne) doğru yazma', points: 7 }
          ],
          hint: '1. soruda dış görünüş (taller, slimmer), 2. soruda "because" gerekçesi ve "punctual" bilgisini bul.'
        },
        {
          id: 'ing-e1-q2',
          number: 2,
          points: 14,
          kazanim: 'E7.2.W1 — Sıklık zarfları kullanarak spor rutinleri hakkında cümleler yazma',
          format: 'open_ended',
          prompt:
            'Look at Kerem\'s weekly sports table and write THREE full sentences about his routines using frequency adverbs / expressions (always, twice a week, never):\n• Go jogging: Every morning (100%)\n• Go swimming: Tuesdays and Fridays\n• Play football: 0 days',
          modelAnswer:
            '1) Kerem always goes jogging in the morning.\n2) He goes swimming twice a week.\n3) He never plays football.',
          rubricItems: [
            { label: '1. cümle: "always" doğru yerde + 3. tekil şahıs fiili (always goes jogging)', points: 5 },
            { label: '2. cümle: "twice a week" cümle sonunda + doğru fiil (goes swimming twice a week)', points: 5 },
            { label: '3. cümle: "never" ile doğru yapı (never plays football — doesn\'t kullanmadan)', points: 4 }
          ],
          hint: '"always" ve "never" ana fiilden ÖNCE, "twice a week" cümlenin SONUNDA gelir; Kerem = he olduğu için fiile "-s/-es" ekle!'
        },
        {
          id: 'ing-e1-q3',
          number: 3,
          points: 14,
          kazanim: 'E7.3.R1 — Geçmiş olaylarla ilgili metinde isim ve tarihleri bulma',
          format: 'open_ended',
          prompt:
            'Read the biography of Prof. Dr. Aziz Sancar and answer the questions:\n"Aziz Sancar was born in Savur, Mardin in 1946. He was a very hardworking student. He graduated from Istanbul University Faculty of Medicine in 1969. Then he moved to the USA in 1971 to study biochemistry. In 2015, he won the Nobel Prize in Chemistry for his studies on DNA repair."\n\n1) Where and when was Aziz Sancar born?\n2) Which university did he graduate from and in which year?\n3) Which prize did he win in 2015?',
          modelAnswer:
            '1) He was born in Savur, Mardin in 1946.\n2) He graduated from Istanbul University (Faculty of Medicine) in 1969.\n3) He won the Nobel Prize in Chemistry in 2015.',
          rubricItems: [
            { label: '1. soru: Doğum yeri ve yılını doğru yazma (Savur, Mardin / 1946)', points: 5 },
            { label: '2. soru: Üniversite adı ve mezuniyet yılını doğru yazma (Istanbul University / 1969)', points: 5 },
            { label: '3. soru: Kazandığı ödülü doğru yazma (the Nobel Prize in Chemistry)', points: 4 }
          ],
          hint: 'Sorular geçmiş zamanda (was / did) sorulduğu için cevaplarda V2 (was born, graduated, won) kullan.'
        },
        {
          id: 'ing-e1-q4',
          number: 4,
          points: 14,
          kazanim: 'E7.3.W1 — Geçmiş olaylar hakkında kısa ve basit biyografi raporu yazma',
          format: 'open_ended',
          prompt:
            'Use the timeline notes below to write a short biography report (THREE sentences in Simple Past Tense) about Marie Curie:\n• 1867 — be born in Warsaw, Poland\n• 1898 — discover radium\n• 1903 — win the Nobel Prize in Physics',
          modelAnswer:
            '1) Marie Curie was born in Warsaw, Poland in 1867.\n2) She discovered radium in 1898.\n3) She won the Nobel Prize in Physics in 1903.',
          rubricItems: [
            { label: '1. cümle: "was born" ve doğru edatlar (in Warsaw, Poland in 1867)', points: 5 },
            { label: '2. cümle: Düzenli fiilin doğru V2 çekimi (discovered radium in 1898)', points: 5 },
            { label: '3. cümle: Düzensiz fiilin doğru V2 çekimi (won the Nobel Prize in Physics in 1903)', points: 4 }
          ],
          hint: 'be born → was born, discover → discovered, win → won; yılların önüne "in" koy!'
        },
        {
          id: 'ing-e1-q5',
          number: 5,
          points: 15,
          kazanim: 'E7.4.R1 — Geçmiş ve şimdiki olayları açıklama ve gerekçeleriyle anlama',
          format: 'open_ended',
          prompt:
            'Read the paragraph about wild animals in the past and today, then answer the questions:\n"Millions of years ago, dinosaurs lived on Earth, and dodo birds lived on Mauritius Island in the 1600s. Both species became extinct because of climate change and overhunting. Today, giant pandas are endangered mammals in China because people cut down bamboo forests and destroy their habitats."\n\n1) Why did dinosaurs and dodo birds become extinct in the past?\n2) Where do giant pandas live today?\n3) Why are giant pandas endangered today?',
          modelAnswer:
            '1) They became extinct because of climate change and overhunting.\n2) They live in the bamboo forests of China.\n3) They are endangered because people cut down bamboo forests and destroy their habitats.',
          rubricItems: [
            { label: '1. soru: Geçmişte soyu tükenme gerekçelerini doğru yazma (climate change and overhunting)', points: 5 },
            { label: '2. soru: Dev pandaların yaşam alanını doğru yazma (bamboo forests / China)', points: 5 },
            { label: '3. soru: Günümüzde nesillerinin tehlikede olma sebebini doğru yazma (cutting down bamboo forests / destroying habitats)', points: 5 }
          ],
          hint: '"in the past" geçmişteki soyu tükenenleri, "Today" bugünkü tehlike altındaki pandaları anlatır.'
        },
        {
          id: 'ing-e1-q6',
          number: 6,
          points: 14,
          kazanim: 'E7.4.R2 — Basit metinlerde yaban hayvanlarının isimlerini tespit etme',
          format: 'short_answer',
          prompt:
            'Read the wildlife magazine paragraph and spot the FOUR wild animal names matching the clues below:\n"In the African savannah, the fastest land animal is the cheetah, and the tallest herbivore with a very long neck is the giraffe. In the rivers of Africa, the dangerous reptile with sharp teeth and green scales is the crocodile. In the icy Arctic, the white carnivore mammal that hunts seals is the polar bear."\n\nWrite the wild animal name from the text for each clue:\na) Fastest land animal: ______________\nb) Tallest herbivore with a long neck: ______________\nc) Dangerous reptile with green scales: ______________\nd) White carnivore mammal in the Arctic: ______________',
          modelAnswer:
            'a) cheetah\nb) giraffe\nc) crocodile\nd) polar bear',
          rubricItems: [
            { label: 'a) cheetah doğru tespit ve yazım', points: 4 },
            { label: 'b) giraffe doğru tespit ve yazım', points: 4 },
            { label: 'c) crocodile doğru tespit ve yazım', points: 3 },
            { label: 'd) polar bear doğru tespit ve yazım', points: 3 }
          ],
          hint: 'Her ipucunun metinde hangi hayvan adını tanımladığına dikkat edip doğru İngilizce yazılışıyla aktar.'
        },
        {
          id: 'ing-e1-q7',
          number: 7,
          points: 15,
          kazanim: 'E7.4.W1 — Yaban hayatını betimleyen ve koruma önerisi içeren kısa metin yazma',
          format: 'open_ended',
          prompt:
            'Use the fact box below to write a short wildlife paragraph (at least 3 sentences) about African Elephants AND give two protection rules (one with "should" and one with "shouldn\'t"):\n• Class & Diet: Mammal / Herbivore (leaves, grass)\n• Habitat & Appearance: African savannah / enormous, long trunk, ivory tusks\n• Protection: protect their habitat (should) / hunt them for their tusks (shouldn\'t)',
          modelAnswer:
            'African elephants are enormous mammals and herbivores that live in the African savannah. They eat leaves and grass, and they have got a long trunk and ivory tusks. We should protect their natural habitats. We shouldn\'t hunt elephants for their ivory tusks.',
          rubricItems: [
            { label: 'Afrika filinin sınıfı, yaşam alanı, beslenmesi veya fiziksel özelliklerini doğru betimleme', points: 5 },
            { label: '"should + V1" ile doğru koruma önerisi yazma (We should protect their habitats.)', points: 5 },
            { label: '"shouldn\'t + V1" ile doğru yasak/uyarı cümlesi yazma (We shouldn\'t hunt them for their tusks.)', points: 5 }
          ],
          hint: '"should" ve "shouldn\'t" sonrası fiilleri mutlaka yalın (protect, hunt) kullan!'
        }
      ]
    },
    {
      id: 'ing-exam-2',
      title: 'MEB Senaryo 1 — Prova 2 (Zorlayıcı 7 Soru • 100 Puan)',
      subtitle: 'Farklı okuma parçaları ve zorlayıcı sorularla ikinci tam 7 soruluk Senaryo 1 provası',
      durationMinutes: 40,
      difficulty: 'Zorlayıcı Prova',
      scenarioNote:
        'Senaryo 1 tablosundaki 7 kazanımın tamamını (E7.1.R1, E7.2.W1, E7.3.R1, E7.3.W1, E7.4.R1, E7.4.R2, E7.4.W1) yepyeni metinler ve zorlayıcı açık uçlu/kısa cevaplı sorularla test eden 100 puanlık ikinci prova.',
      questions: [
        {
          id: 'ing-e2-q1',
          number: 1,
          points: 14,
          kazanim: 'E7.1.R1 — Dış görünüş, kişilik ve karşılaştırma metninden çıkarım yapma',
          format: 'open_ended',
          prompt:
            'Read the text about two basketball teammates and answer the questions:\n"Tuna and Poyraz play on the school basketball team. Tuna is shorter than Poyraz, so Poyraz is better at rebounding. However, Tuna is faster and more hardworking than Poyraz because he trains extra hours every afternoon. Everyone trusts Tuna because he is very honest and never tells a lie, while Poyraz is sometimes a bit stubborn."\n\n1) Why is Tuna more hardworking and trustworthy than Poyraz?\n2) Who is taller and better at rebounding, and what is Poyraz\'s negative personality trait?',
          modelAnswer:
            '1) Tuna is more hardworking because he trains extra hours every afternoon, and everyone trusts him because he is very honest and never tells a lie.\n2) Poyraz is taller and better at rebounding, and his negative personality trait is that he is sometimes stubborn.',
          rubricItems: [
            { label: '1. soru: Çalışkanlık ve güvenilirlik gerekçelerini metinden doğru yazma', points: 7 },
            { label: '2. soru: Daha uzun/ribaundda daha iyi olanı (Poyraz) ve olumsuz kişilik özelliğini (stubborn) doğru yazma', points: 7 }
          ],
          hint: '"Tuna is shorter than Poyraz" cümlesinden kimin daha uzun (taller) olduğunu çıkarabilirsin!'
        },
        {
          id: 'ing-e2-q2',
          number: 2,
          points: 14,
          kazanim: 'E7.2.W1 — Sıklık zarflarıyla spor ve günlük rutin paragrafı yazma',
          format: 'open_ended',
          prompt:
            'Use Elif\'s weekly sports notes below to write THREE full sentences in Simple Present Tense using frequency adverbs / expressions (often, once a week, never):\n• Go cycling: 4 days a week (often)\n• Do archery: Only on Saturdays (once a week)\n• Eat fast food: 0 days (never)',
          modelAnswer:
            '1) Elif often goes cycling.\n2) She does archery once a week (on Saturdays).\n3) She never eats fast food.',
          rubricItems: [
            { label: '1. cümle: "often" doğru yerde + doğru fiil çekimi (Elif often goes cycling.)', points: 5 },
            { label: '2. cümle: "does archery" ve "once a week" doğru kullanımı', points: 5 },
            { label: '3. cümle: "never eats fast food" doğru kullanımı (doesn\'t eklemeden)', points: 4 }
          ],
          hint: '3. tekil şahısta (Elif / She) go → goes, do → does, eat → eats olur!'
        },
        {
          id: 'ing-e2-q3',
          number: 3,
          points: 14,
          kazanim: 'E7.3.R1 — Biyografi metninde isim, tarih ve yaş çıkarımı yapma',
          format: 'open_ended',
          prompt:
            'Read the biography of Sabiha Gökçen and answer the questions:\n"Sabiha Gökçen was born in Bursa in 1913. Mustafa Kemal Atatürk adopted her in 1925 and supported her education. She attended the Türkkuşu Aviation School in 1935 and became the world\'s first female combat pilot. She retired in 1964 and died in Ankara in 2001."\n\n1) Who adopted Sabiha Gökçen and in which year?\n2) When did she attend the aviation school and what did she become?\n3) How old was she when she retired in 1964?',
          modelAnswer:
            '1) Mustafa Kemal Atatürk adopted her in 1925.\n2) She attended the aviation school in 1935 and became the world\'s first female combat pilot.\n3) She was 51 years old when she retired (1964 − 1913 = 51).',
          rubricItems: [
            { label: '1. soru: İsim (Mustafa Kemal Atatürk) ve yıl (1925) bilgisini doğru yazma', points: 4 },
            { label: '2. soru: Yıl (1935) ve unvanını (the world\'s first female combat pilot) doğru yazma', points: 5 },
            { label: '3. soru: Emeklilik yaşını doğru hesaplayıp tam cümleyle yazma (51 years old)', points: 5 }
          ],
          hint: '3. soruda emeklilik yılından (1964) doğum yılını (1913) çıkar!'
        },
        {
          id: 'ing-e2-q4',
          number: 4,
          points: 14,
          kazanim: 'E7.3.W1 — Verilen tarih notlarından geçmiş zaman biyografi raporu yazma',
          format: 'open_ended',
          prompt:
            'Write a short biography report (THREE sentences in Simple Past Tense) about Albert Einstein using the notes below:\n• 1879 — be born in Germany\n• 1921 — win the Nobel Prize in Physics\n• 1933 — move to the USA',
          modelAnswer:
            '1) Albert Einstein was born in Germany in 1879.\n2) He won the Nobel Prize in Physics in 1921.\n3) He moved to the USA in 1933.',
          rubricItems: [
            { label: '1. cümle: "was born in Germany in 1879" doğru kullanımı', points: 5 },
            { label: '2. cümle: Düzensiz fiil V2 ("won the Nobel Prize in Physics in 1921")', points: 5 },
            { label: '3. cümle: Düzenli fiil V2 ("moved to the USA in 1933")', points: 4 }
          ],
          hint: 'be born → was born, win → won, move → moved; yılların önüne "in" yaz!'
        },
        {
          id: 'ing-e2-q5',
          number: 5,
          points: 15,
          kazanim: 'E7.4.R1 — Soyu tükenen ve tehlikedeki türler hakkında geçmiş/şimdi metnini anlama',
          format: 'open_ended',
          prompt:
            'Read the text and answer the questions:\n"Tasmanian tigers lived in Australia in the past. They were carnivores and hunted at night, but they became extinct in 1936 because farmers hunted them too much and they lost their habitat. Today, Siberian tigers still live in the snowy forests of Russia, but they are endangered because of illegal hunting for their fur and deforestation."\n\n1) When and why did Tasmanian tigers become extinct?\n2) Where do Siberian tigers live today?\n3) Why are Siberian tigers endangered today?',
          modelAnswer:
            '1) They became extinct in 1936 because farmers hunted them too much and they lost their habitat.\n2) They live in the snowy forests of Russia.\n3) They are endangered because of illegal hunting for their fur and deforestation.',
          rubricItems: [
            { label: '1. soru: Soyu tükenme yılını (1936) ve gerekçesini doğru yazma', points: 5 },
            { label: '2. soru: Sibirya kaplanlarının yaşam alanını doğru yazma (snowy forests of Russia)', points: 5 },
            { label: '3. soru: Tehlike altında olma gerekçelerini doğru yazma (illegal hunting for fur and deforestation)', points: 5 }
          ],
          hint: '1. soruda hem "When" (1936) hem "Why" (because...) kısımlarına cevap vermeyi unutma.'
        },
        {
          id: 'ing-e2-q6',
          number: 6,
          points: 14,
          kazanim: 'E7.4.R2 — Metin içindeki yaban hayvanı isimlerini özelliklerine göre tespit etme',
          format: 'short_answer',
          prompt:
            'Read the nature report and spot the FOUR wild animal names matching the clues:\n"Nature is full of amazing wild animals! Deep in the ocean, the whale is the largest mammal on Earth, while the shark is a sharp-toothed carnivore fish. In the mountains and skies, the eagle hunts its prey with strong wings and sharp claws. In the hot desert, the camel can survive for days without drinking water."\n\nWrite the wild animal name from the text for each clue:\na) Largest mammal in the ocean: ______________\nb) Sharp-toothed carnivore fish: ______________\nc) Bird with strong wings and sharp claws: ______________\nd) Desert animal that survives without water: ______________',
          modelAnswer:
            'a) whale\nb) shark\nc) eagle\nd) camel',
          rubricItems: [
            { label: 'a) whale doğru tespit ve yazım', points: 4 },
            { label: 'b) shark doğru tespit ve yazım', points: 4 },
            { label: 'c) eagle doğru tespit ve yazım', points: 3 },
            { label: 'd) camel doğru tespit ve yazım', points: 3 }
          ],
          hint: 'Okyanustaki en büyük memeli "whale", etçil balık "shark"tır; ikisini karıştırma!'
        },
        {
          id: 'ing-e2-q7',
          number: 7,
          points: 15,
          kazanim: 'E7.4.W1 — Yaban hayatını betimleyen ve koruma önerileri sunan kısa metin yazma',
          format: 'open_ended',
          prompt:
            'Write a short paragraph (at least 3 sentences) describing Caretta Caretta Sea Turtles (or another endangered wild animal) AND giving two protection rules (one with "should" and one with "shouldn\'t"):\n• Class & Habitat: Endangered reptile / Mediterranean seas and sandy beaches\n• Threat: Sea pollution and plastic waste\n• Protection: keep beaches clean (should) / throw plastic into the sea (shouldn\'t)',
          modelAnswer:
            'Caretta caretta sea turtles are endangered reptiles that live in the Mediterranean Sea and nest on sandy beaches. They are in danger because of sea pollution and plastic waste. We should keep the beaches and seas clean to protect them. We shouldn\'t throw plastic waste into the sea.',
          rubricItems: [
            { label: 'Hayvanın sınıfını, yaşam alanını ve karşılaştığı tehdidi doğru İngilizceyle betimleme', points: 5 },
            { label: '"should + V1" ile doğru koruma önerisi yazma', points: 5 },
            { label: '"shouldn\'t + V1" ile doğru yasak/uyarı cümlesi yazma', points: 5 }
          ],
          hint: 'Basit, net ve dilbilgisi doğru 3–4 cümle kur; "should / shouldn\'t" sonrası fiili yalın yaz.'
        }
      ]
    }
  ]
};

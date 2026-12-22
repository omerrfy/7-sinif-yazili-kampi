import type { SubjectData } from '../types/curriculum';

export const turkceData: SubjectData = {
  id: 'turkce',
  name: 'Türkçe',
  shortName: 'Türkçe',
  emoji: '📚',
  tagline: 'Fiilleri çöz, metnin şifresini kır, yazılıdan 100 kap!',
  accentColor: '#f43f5e',
  gradient: 'from-rose-500 to-pink-600',
  examScopeNote:
    '2026–2027 MEB Türkiye Yüzyılı Maarif Modeli 1. Dönem 2. Ortak Yazılı kapsamı: Okuma Becerileri (T.O.7.4, T.O.7.5, T.O.7.7, T.O.7.8, T.O.7.21), Yazma ve Yazım-Noktalama (T.Y.7.3, T.Y.7.18, T.Y.7.21) ile 1. dönem temalarındaki Dil Bilgisi konuları (Fiiller, Anlam Kayması, Fiilde Yapı, Ek Fiil ve Zarflar).',
  topics: [
    {
      id: 'tr-fiiller-kip-yapi',
      unitNumber: 1,
      unitTitle: 'Tema 1–3: Hayat Boyu Gelişim, Bir Hilal Uğruna & İletişim',
      title: 'Fiillerde Anlam, Kip, Kişi, Anlam Kayması ve Yapı',
      emoji: '⚡',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'Fiillerin anlam özelliklerini (iş, durum, oluş), kip ve kişi eklerini, anlam kaymasını ve yapı özelliklerini metin bağlamında ayırt eder.',
      summaryPoints: [
        'Fiilde Anlam için "ONU" Testi: Fiilin başına "onu" getirebiliyorsan İŞ (KILIŞ) fiilidir (onu okumak, onu kırmak). Getiremiyorsan DURUM fiilidir (uyumak, gülmek, oturmak). Öznenin iradesi dışında zamanla kendiliğinden değişim varsa OLUŞ fiilidir (sararmak, paslanmak, büyümek, bayatlamak).',
        'Haber (Bildirme) Kipleri (5 adet — ZAMAN bildirir): Görülen Geçmiş (-dı), Öğrenilen Geçmiş (-mış), Şimdiki (-yor / -makta), Gelecek (-acak), Geniş (-r / -ar / -ır; olumsuzu -maz/-mez).',
        'Dilek (Tasarlama) Kipleri (4 adet — ZAMAN bildirmez!): Kodlama "GEŞİE" -> Gereklilik (-malı/-meli), Şart (-sa/-se), İstek (-a/-e), Emir (eki yoktur; 1. tekil ve 1. çoğul çekimi olmaz!).',
        'Fiilde Anlam (Zaman) Kayması: Bir kip ekinin kendi anlamı dışında başka bir kip yerine kullanılmasıdır. Örnek: "Yarın İzmir\'e gidiyoruz." (Şimdiki zaman eki -yor, gelecek zaman -acak yerine kullanılmış!).',
        'Fiilde Yapı 3\'e ayrılır: Yapım eki almayanlar BASİT (geldi, okuyacak); yapım eki alanlar TÜREMİŞ (göz-le-di, baş-la-mış); en az iki sözcükten oluşanlar BİRLEŞİK fiildir.',
        'Birleşik Fiiller 3 gruptur: 1) Kurallı Birleşik Fiiller HER ZAMAN bitişik yazılır (Yeterlilik -ebil, Tezlik -iver, Süreklilik -edur/-ekal/-egel, Yaklaşma -eyaz). 2) Yardımcı Eylemliler (etmek, olmak, kılmak, eylemek) ses düşmesi/türemesi varsa bitişik (hissetti, kayboldu), yoksa ayrı (yardım etti). 3) Anlamca Kaynaşmışlar (deyimler: kulak kesilmek, vazgeçmek).'
      ],
      keyTerms: [
        {
          term: 'İş (Kılış) Fiili',
          definition: 'Öznenin isteğiyle yapılan ve nesne alabilen ("onu" testi geçerli) fiillerdir. Örn: yazmak, sevmek, taşımak.'
        },
        {
          term: 'Oluş Fiili',
          definition: 'Öznenin iradesi olmadan zaman içinde kendiliğinden gerçekleşen değişimi anlatır. Örn: paslanmak, solmak, yaşlanmak.'
        },
        {
          term: 'Anlam (Zaman) Kayması',
          definition: 'Cümlede kullanılan kip ekinin, kastedilen zaman veya dilek anlamından farklı olmasıdır. Anlatım bozukluğu değildir!'
        },
        {
          term: 'Yeterlilik Fiili (-ebil / -eme)',
          definition: 'Gücü yetme veya olasılık bildiren kurallı birleşik fiildir. Olumsuzu "-eme/-ama" ile yapılır ve hâlâ BİRLEŞİK fiil sayılır! Örn: çözemedi = çözebildi fiilinin olumsuzu.'
        },
        {
          term: 'Çekimli Fiil',
          definition: 'Kip ve kişi eki almış fiildir. Formül: Fiil Kök/Gövdesi + Kip Eki + Kişi Eki.'
        }
      ],
      examTips: [
        'Yazılıda Hoca Bunu Sorar! "Çözemedim, göremedi, yapamazsın" gibi fiilleri olumluya çevir: "Çözebildim, görebildi, yapabilirsin". Demek ki bunlar BASİT değil, KURALLI BİRLEŞİK fiildir!',
        'DİKKAT TUZAK: Anlam kayması bir anlatım bozukluğu DEĞİLDİR! Türkçenin canlı anlatım özelliğidir. "Nasrettin Hoca bir gün pazara gider." cümlesinde geniş zaman (-er), öğrenilen geçmiş (-miş) yerine kullanılmıştır.',
        'İstek kipi (-a/-e) ile Emir kipini karıştırma: "Gidelim" (1. çoğul İSTEK — emir kipinin 1. kişisi yoktur!), "Gidin" (2. çoğul EMİR).'
      ],
      workedExamples: [
        {
          question: '"Her sabah gün doğmadan yürüyüşe çıkıyor." cümlesindeki fiilin anlam özelliğini, kipini, kişisini ve varsa anlam kaymasını belirleyiniz.',
          solution:
            '1) Fiil: "çıkıyor" (çıkmak -> "onu çıkmak" olmaz, özne kendi isteğiyle yapar -> DURUM fiili).\n2) Kipi: Şimdiki zaman (-yor).\n3) Kişisi: 3. tekil kişi (O).\n4) Anlam Kayması: "Her sabah" ifadesi eylemin her zaman yapıldığını gösterir; şimdiki zaman kipi (-yor), GENİŞ ZAMAN (-ar) yerine kullanılmıştır (Anlam kayması vardır).',
          tip: 'Anlam kaymasını yakalamak için cümledeki zaman zarflarına ("her sabah", "yarın", "geçen yıl") mutlaka göz at!'
        },
        {
          question: '"Kardeşim soğuktan titrerken pencereden dışarı bakakaldı ama konuşamadı." cümlesindeki altı çizili fiillerin yapılarını açıklayınız: "bakakaldı" ve "konuşamadı".',
          solution:
            '• "bakakaldı" -> bak- + -akal- (süreklilik kuralı) -> Kurallı BİRLEŞİK fiil.\n• "konuşamadı" -> olumlusu "konuşabildi" (yeterlilik fiilinin olumsuzu!) -> Kurallı BİRLEŞİK fiil.',
          tip: 'Olumsuz bir fiilde "-me/-ma" ekinden önce "-e/-a" sesi görüyorsan (yap-a-madı, gel-e-mez) %100 yeterlilik birleşik fiilidir!'
        }
      ],
      flashcards: [
        {
          id: 'tr-fc-01',
          front: 'İş (Kılış), Durum ve Oluş fiilini 3 saniyede nasıl ayırırsın?',
          back: '"Onu" getirebiliyorsan İŞ (onu oku), getiremiyorsan DURUM (uyu), irade dışı zamanla değişimse OLUŞ (paslan, sarar).',
          tag: 'Fiilde Anlam'
        },
        {
          id: 'tr-fc-02',
          front: 'Dilek (Tasarlama) kipleri hangileridir? Zaman anlamı taşırlar mı?',
          back: 'Gereklilik (-malı), Şart (-sa), İstek (-a/-e), Emir (eksiz). HİÇBİRİ zaman anlamı taşımaz!',
          tag: 'Fiil Kipleri'
        },
        {
          id: 'tr-fc-03',
          front: '"Yetişemedi" fiilinin yapısı nedir? Neden?',
          back: 'Kurallı BİRLEŞİK fiildir! Çünkü olumlusu "yetişebildi" (yeterlilik fiili) şeklindedir.',
          tag: 'Fiilde Yapı'
        },
        {
          id: 'tr-fc-04',
          front: '"Yarın sabah yola çıkıyoruz." cümlesinde hangi kip hangisinin yerine kullanılmıştır?',
          back: 'Şimdiki zaman (-yor), GELECEK ZAMAN (-acak) yerine kullanılmıştır (Anlam/Zaman Kayması).',
          tag: 'Anlam Kayması'
        }
      ]
    },
    {
      id: 'tr-ek-fiil',
      unitNumber: 2,
      unitTitle: 'Tema 4: Türk Sanatı',
      title: 'Ek Fiil (Ek Eylem): İki Süper Görev!',
      emoji: '🦸',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'Ek fiilin isim soylu sözcükleri yüklem yapma ve basit zamanlı fiilleri birleşik zamanlı yapma işlevlerini ayırt eder.',
      summaryPoints: [
        'Ek fiilin (i- fiili) yazılılarda mutlaka sorulan TAM İKİ GÖREVİ vardır: 1) İsim ve isim soylu sözcükleri (sıfat, zamir, edat vb.) cümlede YÜKLEM yapar. 2) Basit zamanlı (tek kipli) fiillere gelerek onları BİRLEŞİK ZAMANLI yapar.',
        '1. Görev (İsimlere Gelişi — 4 biçim): Görülen geçmiş "idi" (Hava çok soğuktu), Öğrenilen geçmiş "imiş" (Film harikaymış), Geniş zaman "-im, -sin, -dir, -iz, -siniz, -dirler" (Ben öğrenciyim / Bu ev geniştir), Şart "ise" (Hava güzelse çıkalım — şart eki yan cümle kurar, yüklem yapmaz ama isimde ek fiildir!).',
        'İsim cümlelerinde ek fiilin OLUMSUZU her zaman "değil" sözcüğüyle yapılır: "Dün evdeydi" -> "Dün evde değildi."',
        '2. Görev (Fiillere Gelişi — 3 birleşik zaman): Hikâye (kip + idi -> geliyordu), Rivayet (kip + imiş -> okuyacakmış), Şart (kip + ise -> çalışırsa). Kısaca: FİİL + 1. KİP + (idi / imiş / ise) = Birleşik Zamanlı Fiil!',
        'BÜYÜK TUZAK #1: Bildirme eki "-dir/-dır" fiillere geldiğinde birleşik zaman YAPMAZ! Sadece kesinlik veya olasılık anlamı katar ("Sınav şimdi başlamıştır." -> tek kip = basit zamanlı!).',
        'BÜYÜK TUZAK #2: Birleşik YAPILI fiil ile birleşik ZAMANLI fiil bambaşkadır! "Yapabildi" -> birleşik yapılı ama tek kip (-di) aldığı için BASİT ZAMANLIDIR. "Geliyordu" -> basit yapılı ama iki kip (-iyor + -du) aldığı için BİRLEŞİK ZAMANLIDIR.'
      ],
      keyTerms: [
        {
          term: 'Ek Fiil (i-)',
          definition: 'İsim soylu sözcüklere gelerek onları yüklem yapan veya basit zamanlı fiilleri birleşik zamanlı hâle getiren özel eylemdir (idi, imiş, ise, -dir).'
        },
        {
          term: 'Hikâye Birleşik Zamanı',
          definition: 'Bir kip ekinin üzerine "idi" (-dı/-di) gelmesiyle oluşur. Örn: gid-iyor-du (şimdiki zamanın hikâyesi).'
        },
        {
          term: 'Rivayet Birleşik Zamanı',
          definition: 'Bir kip ekinin üzerine "imiş" (-mış/-miş) gelmesiyle oluşur. Örn: gel-ecek-miş (gelecek zamanın rivayeti).'
        },
        {
          term: 'Şart Birleşik Zamanı',
          definition: 'Bir kip ekinin üzerine "ise" (-sa/-se) gelmesiyle oluşur. Örn: oku-r-sa (geniş zamanın şartı).'
        }
      ],
      examTips: [
        'Hocanın En Sevdiği Soru: "Aşağıdaki cümlelerin hangisinde ek fiil farklı bir görevde kullanılmıştır?" Hemen yüklemin köküne bak: İSİM mi, FİİL mi? 3\'ü isimse cevap fiil olandır!',
        'Gizli Ek Fiile Dikkat! "Bugün hava çok güzel." cümlesinde "güzel" sözcüğü isimdir ve yüklem olmuştur. Sonunda düşmüş bir "-dir" (ek fiilin geniş zamanı) vardır, yani bu cümlede EK FİİL VARDIR!',
        'Emir kipinin birleşik zamanı OLMAZ! ("Gelsindi" diye bir kullanım Türkçede yoktur.)'
      ],
      workedExamples: [
        {
          question: 'Aşağıdaki cümlelerde ek fiilin hangi görevde kullanıldığını yazınız:\nA) "Çocukluğumda en sevdiğim oyun saklambaçtı."\nB) "Yağmur dinince bahçeye çıkacaktık."',
          solution:
            '• A cümlesi: "saklambaç-tı" (saklambaç idi). "Saklambaç" bir İSİMDİR. Ek fiil, isim soylu sözcüğü YÜKLEM yapmıştır (ek fiilin görülen geçmiş zamanı).\n• B cümlesi: "çık-acak-tı-k" (çıkacak idik). "Çıkmak" bir FİİLDİR; "-acak" gelecek zamanının üstüne "-tı" (idi) gelmiştir. Ek fiil, basit zamanlı fiili BİRLEŞİK ZAMANLI (gelecek zamanın hikâyesi) yapmıştır.',
          tip: 'Önce yüklemdeki sözcüğün sonuna "-mak/-mek" getir: "saklambaçmak" olmaz -> İSİM! "çıkmak" olur -> FİİL!'
        },
        {
          question: '"Bu eseri herkes çok beğenmiştir." ve "Bu eseri herkes çok beğenmişti." cümlelerinden hangisinde birleşik zamanlı fiil vardır? Açıklayınız.',
          solution:
            '• "beğenmiştir" -> beğen- + -miş (1 kip) + -tir (bildirme eki). "-tir" fiilde birleşik zaman YAPMAZ, sadece kesinlik/olasılık bildirir.\n• "beğenmişti" -> beğen- + -miş (öğrenilen geçmiş) + -ti (idi = hikâye). İki kip yan yana olduğu için BİRLEŞİK ZAMANLI fiil "beğenmişti" sözcüğündedir.',
          tip: 'Fiilde birleşik zaman ararken sadece 3 sihirli eki ara: idi (-dı), imiş (-mış), ise (-sa)!'
        }
      ],
      flashcards: [
        {
          id: 'tr-fc-05',
          front: 'Ek fiilin iki temel görevi nedir?',
          back: '1) İsim soylu sözcükleri yüklem yapmak.\n2) Basit zamanlı fiilleri birleşik zamanlı yapmak.',
          tag: 'Ek Fiil'
        },
        {
          id: 'tr-fc-06',
          front: '"Okulumuzun bahçesi çok geniştir." cümlesinde ek fiil hangi görevdedir?',
          back: '"Geniş" isim soylu sözcüğünü yüklem yapmıştır (ek fiilin geniş zamanı "-tir").',
          tag: 'İsimde Ek Fiil'
        },
        {
          id: 'tr-fc-07',
          front: '"Dersimiz az önce bitmiştir." fiili birleşik zamanlı mıdır?',
          back: 'HAYIR! Bildirme eki "-tir/-dir" fiillere gelince birleşik zaman YAPMAZ; kesinlik veya olasılık anlamı katar.',
          tag: 'Sınav Tuzağı'
        },
        {
          id: 'tr-fc-08',
          front: '"Çalışmalıymışsın" fiilinin zaman çekimini adım adım söyle!',
          back: 'Gereklilik kipinin (-malı) RİVAYETİ (-ymış / imiş), 2. tekil kişi (-sın). Birleşik zamanlıdır!',
          tag: 'Birleşik Zaman'
        }
      ]
    },
    {
      id: 'tr-zarflar',
      unitNumber: 3,
      unitTitle: 'Dil Bilgisi Köprüsü: Zarflar (Belirteçler)',
      title: 'Zarflar: Fiilin En Yakın Arkadaşları!',
      emoji: '🧭',
      examWeight: 'Yüksek',
      mebKazanimi:
        'Fiilleri, sıfatları ve başka zarfları durum, zaman, miktar, yer-yön ve soru bakımından belirten zarfları ayırt eder.',
      summaryPoints: [
        'Zarf (Belirteç), fiilleri, fiilimsileri, sıfatları veya kendi türündeki başka zarfları çeşitli yönlerden etkileyen sözcüklerdir. İsmi etkilerse SIFAT, fiili etkilerse ZARF olur! ("Güzel resim" = sıfat; "Güzel çizdi" = zarf).',
        '1) Durum Zarfı: Fiile "Nasıl?" sorusu sorulur (Hızlı koştu, sessizce bekledi). Kesinlik, olasılık, yineleme sözcükleri de durum zarfıdır (mutlaka, belki, yine, asla).',
        '2) Zaman Zarfı: Fiile "Ne zaman?" sorusu sorulur (Dün geldi, yarın gideceğiz, akşamları kitap okur, hâlâ bekliyor).',
        '3) Miktar (Azlık-Çokluk) Zarfı: Fiile, sıfata veya zarfa "Ne kadar?" sorusu sorulur (Çok çalıştı, en güzel şiir, pek hızlı yürüdü, biraz dinlen).',
        '4) Yer-Yön Zarfı: Fiile "Nereye?" sorusu sorulur. Sadece 8 yalın sözcüktür: aşağı, yukarı, içeri, dışarı, ileri, geri, öte, beri. ALTIN KURAL: Çekim eki ALIRSA (içeriye, dışarıda, aşağıdan) zarf olmaz, İSİM olur!',
        '5) Soru Zarfı: Fiili soru yoluyla etkiler (Nasıl, ne zaman, ne kadar, niçin, neden, niye). "Ne" sözcüğü "niçin" anlamındaysa soru zarfıdır ("Ne gülüp duruyorsun?").'
      ],
      keyTerms: [
        {
          term: 'Durum Zarfı',
          definition: 'Fiilin nasıl yapıldığını veya durumunu bildiren zarftır. Örn: "Soruları dikkatlice çözdü."'
        },
        {
          term: 'Yer-Yön Zarfı',
          definition: 'Fiile yöneltilen "nereye?" sorusuna ek almadan cevap veren yön sözcükleridir (içeri, dışarı, aşağı, yukarı, ileri, geri, öte, beri).'
        },
        {
          term: 'Miktar (Ölçü) Zarfı',
          definition: 'Fiilin, sıfatın veya başka bir zarfın derecesini/miktarını bildirir (en, daha, pek, çok, az, fazla, oldukça).'
        },
        {
          term: 'Zarf vs Sıfat Ayrımı',
          definition: 'İsmin önüne gelip ismi nitelerse SIFAT ("hızlı tren"), fiilin önüne gelip fiili nitelerse ZARF ("hızlı gitti") olur.'
        }
      ],
      examTips: [
        'HER YAZILIDA ÇIKAN TUZAK: "Aşağı indi" -> YER-YÖN ZARFI (ek yok!). "Aşağıya indi" -> İSİM (-ya yönelme eki almış!). "Aşağı kat" -> SIFAT (kat ismini nitelemiş!). Bu 3\'lü farkı ezberle, garanti puan!',
        'Zaman bildiren her kelime zaman zarfı DEĞİLDİR! "Sabah, günün en huzurlu saatidir." cümlesinde "sabah" ne zaman sorusuna cevap vermez; İSİMDİR!',
        'Soru zarfı tuzağı: "Nasıl bir film izledin?" -> "film" ismini sorduğu için SORU SIFATI. "Sınavın nasıl geçti?" -> "geçti" fiilini sorduğu için SORU ZARFI!'
      ],
      workedExamples: [
        {
          question: '"Dün akşam hava oldukça soğuyunca herkes hızlıca içeri girdi." cümlesindeki tüm zarfları bulup türlerini yazınız.',
          solution:
            '• "Dün akşam" -> Ne zaman girdi? -> ZAMAN ZARFI.\n• "oldukça" -> Ne kadar soğuyunca? -> MİKTAR ZARFI.\n• "hızlıca" -> Nasıl girdi? -> DURUM ZARFI.\n• "içeri" -> Nereye girdi? (Ek almamış!) -> YER-YÖN ZARFI.',
          tip: 'Önce cümledeki fiil ve fiilimsiyi bul, sonra 4 dedektif sorusunu sırayla sor: Nasıl? Ne zaman? Ne kadar? Nereye?'
        },
        {
          question: 'Aşağıdaki cümlelerde "dışarı" sözcüğünün türünü karşılaştırınız:\n1) "Zil çalınca öğrenciler dışarı çıktı."\n2) "Zil çalınca öğrenciler dışarıya çıktı."',
          solution:
            '1) "dışarı" sözcüğü hiç ek almadan "çıktı" fiilinin yönünü belirttiği için YER-YÖN ZARFIDIR.\n2) "dışarıya" sözcüğü "-a" (yönelme hâl eki) aldığı için zarf olma özelliğini kaybetmiş, İSİM olmuştur.',
          tip: 'Yer-yön zarfı "çıplak" (eksiz) dolaşmayı sever! Üstüne ek giydirirsen hemen isme dönüşür.'
        }
      ],
      flashcards: [
        {
          id: 'tr-fc-09',
          front: 'Yer-yön zarfı olan 8 temel sözcük hangileridir ve en önemli kuralı nedir?',
          back: 'Aşağı, yukarı, içeri, dışarı, ileri, geri, öte, beri. EN ÖNEMLİ KURAL: Asla çekim eki (-e, -de, -den) almamalıdır; alırsa İSİM olur!',
          tag: 'Yer-Yön Zarfı'
        },
        {
          id: 'tr-fc-10',
          front: '"En güzel kitabı seçtim." cümlesindeki "en" sözcüğünün türü nedir?',
          back: 'MİKTAR (üstünlük) ZARFIDIR! Çünkü "güzel" sıfatını derecelendirmiştir.',
          tag: 'Miktar Zarfı'
        },
        {
          id: 'tr-fc-11',
          front: '"Gece, şairlerin ilham kaynağıdır." cümlesindeki "gece" sözcüğü zaman zarfı mıdır?',
          back: 'HAYIR! Fiile "ne zaman?" sorusuna cevap vermediği için İSİMDİR.',
          tag: 'Zaman Zarfı Tuzağı'
        },
        {
          id: 'tr-fc-12',
          front: '"Ne bakıp duruyorsun?" cümlesindeki "ne" sözcüğü hangi tür zarftır?',
          back: '"Niçin" anlamında kullanıldığı için SORU ZARFIDIR!',
          tag: 'Soru Zarfı'
        }
      ]
    },
    {
      id: 'tr-sozcuk-soz-sanatlari',
      unitNumber: 4,
      unitTitle: 'Okuma & Söz Varlığı (T.O.7.4 / T.O.7.21)',
      title: 'Sözcükte Anlam, Deyimler–Atasözleri ve Söz Sanatları',
      emoji: '🎨',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'T.O.7.4 & T.O.7.21: Bağlamdan hareketle anlamı bilinmeyen sözcüklerin anlamını tahmin eder; deyim, atasözü ve söz sanatlarının metne katkısını çözümler.',
      summaryPoints: [
        'Gerçek, Mecaz ve Terim Anlam: Sözcüğün akla ilk gelen sözlük anlamı GERÇEK ("Kuru yapraklar döküldü"), gerçek anlamından tamamen sıyrılıp kazandığı yeni anlam MECAZ ("Kuru bir teşekkürle yetindi"), bilim/sanat/spor dalına özgü özel anlam ise TERİM anlamdır ("Şiirin kafiyesi", "Üçgenin iç açısı").',
        'Bağlamdan Anlam Tahmini (T.O.7.4 — MEB Ortak Yazılı Banko!): Bilmediğin bir sözcüğün anlamını bulmak için önceki ve sonraki cümlelerdeki ipuçlarına bak, yerine koyabileceğin eş/yakın anlamlı ifadeyi test et.',
        'Deyim vs Atasözü Farkı: DEYİMLER anlık bir durumu etkileyici anlatır, öğüt vermez, çoğu mastar (-mak/-mek) hâlindedir ("Etekleri zil çalmak", "Kulak kabartmak"). ATASÖZLERİ uzun deneyimlere dayanır, genel kural ve öğüt verir, tam cümledir ("Damlaya damlaya göl olur").',
        'Söz Sanatları — 1) Benzetme (Teşbih): Zayıf olanı güçlü olana benzetme ("Pamuk gibi bulutlar"). 2) Abartma (Mübalağa): Olduğundan çok büyük veya küçük gösterme ("Bir ah çeksem dağlar erir").',
        'Söz Sanatları — 3) Kişileştirme (Teşhis): İnsan dışındaki varlığa insan özelliği verme ("Bulutlar hüzünle ağladı"). 4) Konuşturma (İntak): İnsan dışındaki varlığı konuşturma ("Çınar ağacı: Beni unutmayın! dedi"). 5) Karşıtlık (Tezat): Zıt kavram/durumları bir arada kullanma ("Ağlarım hatıra geldikçe gülüştüklerimiz").'
      ],
      keyTerms: [
        {
          term: 'Bağlam (Söz Gelişi)',
          definition: 'Bir sözcüğün içinde yer aldığı cümle veya metnin bütünüdür; kelimenin o metindeki özel anlamını belirler.'
        },
        {
          term: 'Kişileştirme (Teşhis)',
          definition: 'İnsana ait duygu, düşünce veya davranışların insan dışındaki varlıklara aktarılmasıdır.'
        },
        {
          term: 'Konuşturma (İntak)',
          definition: 'İnsan dışındaki varlıkların konuşturulmasıdır. Her konuşturma aynı zamanda kişileştirme içerir!'
        },
        {
          term: 'Karşıtlık (Tezat)',
          definition: 'Birbirine zıt anlamlı sözcüklerin veya çelişen durumların anlatımı güçlendirmek için bir arada kullanılmasıdır.'
        },
        {
          term: 'Terim Anlam',
          definition: 'Bir bilim, sanat, meslek veya spor dalıyla ilgili özel ve belirli bir kavramı karşılayan sözcük anlamıdır (perde -> tiyatro terimi).'
        }
      ],
      examTips: [
        'MEB Ortak Yazılıda (T.O.7.4) metinden bir kelime seçilip "Bu sözcüğün metindeki anlamını kendi cümlelerinizle yazınız" diye sorulur! Cevap verirken kelimenin kendisini tekrar etme, metindeki bağlama göre açıkla.',
        'Kişileştirme–Konuşturma Tuzağı: "Kuşlar sevinçle şarkı söylüyordu." -> KİŞİLEŞTİRME (ne söylediği tırnak içinde veya söz olarak yok). "Serçe, \'Bahar geldi!\' diye seslendi." -> KONUŞTURMA!',
        'Deyim ve atasözleri kalıplaşmıştır; içindeki sözcükler eş anlamlısıyla bile değiştirilemez ("Ak akçe siyah gün içindir" YANLIŞ, "kara gün" DOĞRU!).'
      ],
      workedExamples: [
        {
          question: '"Eski mahallemizin dar sokaklarında rüzgâr her akşam pencerelere yaslanır, \'Beni de içeri alın!\' diye fısıldardı." cümlesinde hangi söz sanatları kullanılmıştır? Açıklayınız.',
          solution:
            '• KİŞİLEŞTİRME (Teşhis): Rüzgârın insan gibi "pencerelere yaslanması" ve "fısıldaması".\n• KONUŞTURMA (İntak): Rüzgârın doğrudan "Beni de içeri alın!" şeklinde konuşturulması.',
          tip: 'İnsan dışındaki bir varlığın ağzından çıkan gerçek bir söz cümlesi görüyorsan ilk cevap KONUŞTURMA (İntak) olur!'
        },
        {
          question: '"Bu zorlu projeyi tek başına bitirmek imkânsızdı ama tüm sınıf el ele verince işimiz kolaylaştı; gerçekten de bir elin nesi var, iki elin sesi var." parçasında geçen atasözünün metne katkısını açıklayınız.',
          solution:
            '"Bir elin nesi var, iki elin sesi var." atasözü, tek başına altından kalkılamayan büyük işlerin dayanışma ve iş birliğiyle kolayca başarılabileceğini vurgulayarak metnin ana mesajını pekiştirmiştir.',
          tip: 'Açık uçlu yazılı sorularında atasözünü sadece ezberden değil, metindeki olayla bağdaştırarak açıkla!'
        }
      ],
      flashcards: [
        {
          id: 'tr-fc-13',
          front: 'Her konuşturma (intak) sanatında kişileştirme (teşhis) var mıdır?',
          back: 'EVET! Çünkü konuşmak insana özgü bir eylemdir. Ama her kişileştirmede konuşturma olmak zorunda değildir.',
          tag: 'Söz Sanatları'
        },
        {
          id: 'tr-fc-14',
          front: '"Oyunun ikinci perdesi çok heyecanlıydı." cümlesinde "perde" hangi anlamdadır?',
          back: 'TERİM ANLAM! Çünkü tiyatro sanatına özgü bir bölüm adını karşılamaktadır.',
          tag: 'Sözcükte Anlam'
        },
        {
          id: 'tr-fc-15',
          front: 'Deyim ile atasözünü ayırmanın en hızlı yolu nedir?',
          back: 'Atasözü yargı/öğüt verir (tam cümle). Deyim bir durumu betimler, öğüt vermez ("burnu havada olmak", "gözden düşmek").',
          tag: 'Deyim–Atasözü'
        },
        {
          id: 'tr-fc-16',
          front: '"Karlar etrafı beyaz bir karanlığa gömdü." dizesinde hangi söz sanatı vardır?',
          back: 'KARŞITLIK (Tezat)! "Beyaz" (aydınlık) ile "karanlık" zıt kavramları bir arada kullanılmıştır.',
          tag: 'Söz Sanatları'
        }
      ]
    },
    {
      id: 'tr-cumle-paragraf',
      unitNumber: 5,
      unitTitle: 'Okuma Becerisi (T.O.7.5 / T.O.7.7 / T.O.7.8)',
      title: 'Cümlede Anlam İlişkileri ve Paragrafta Yüzey–Derin Anlam',
      emoji: '🔍',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'T.O.7.5, T.O.7.7 & T.O.7.8: Metnin yüzey anlamını belirler; derin anlamı için basit ve üst düzey çıkarımlar yapar; cümleler arası anlam ilişkilerini çözümler.',
      summaryPoints: [
        'Neden–Sonuç vs Amaç–Sonuç (En Kritik Fark!): Neden–sonuçta sebep olan eylem GERÇEKLEŞMİŞTİR ("Yağmur yağdığı için maç iptal oldu" -> yağmur yağdı ✓). Amaç–sonuçta hedef henüz gerçekleşmemiş veya gerçekleşip gerçekleşmediği belirsizdir; yerine "amacıyla" konabilir ("Birinci olmak için çok çalıştı" -> birinci olmak amacıyla ✓).',
        'Koşul (Şart)–Sonuç Cümlesi: Bir durumun gerçekleşmesi başka bir duruma bağlıdır ("Düzenli tekrar yaparsan yazılıdan yüksek alırsın", "Kitabı yarın getirmek üzere alabilirsin").',
        'Öznel vs Nesnel Yargı: Kanıtlanabilen, kişiden kişiye değişmeyen yargılar NESNEL ("Türkiye\'nin başkenti Ankara\'dır"); beğeni, yorum ve kişisel duygu içerenler ÖZNELdir ("Ankara, sonbaharda çok etkileyici bir şehirdir").',
        'Yüzey Anlam (T.O.7.5) vs Derin Anlam (T.O.7.7–7.8): Yüzey anlam, metinde doğrudan açıkça yazan bilgilerdir (5N1K soruları). Derin anlam ise satır aralarından çıkarılan ana düşünce, yazarın amacı ve örtülü iletidir.',
        'Paragrafta Konu, Ana Düşünce ve Başlık: KONU "Metin neyden söz ediyor?" sorusunun kısa cevabıdır. ANA DÜŞÜNCE "Yazar bize hangi mesajı vermek istiyor?" sorusunun tam cümle hâlindeki cevabıdır. Geçiş ve bağlantı ifadeleri (ama, fakat, ancak, oysa, kısacası, bu nedenle) düşüncenin yönünü gösteren pusulalardır!'
      ],
      keyTerms: [
        {
          term: 'Yüzey Anlam',
          definition: 'Metinde açıkça ifade edilen, doğrudan okunarak ulaşılabilen somut bilgilerdir (T.O.7.5).'
        },
        {
          term: 'Derin Anlam (Çıkarım)',
          definition: 'Metindeki ipuçlarından hareketle ulaşılan gizli mesaj, ana fikir ve yazarın amacıdır (T.O.7.7–7.8).'
        },
        {
          term: 'Amaç–Sonuç Cümlesi',
          definition: 'Bir eylemin hangi hedefe ulaşmak için yapıldığını bildirir; "-mek için" yerine "-mek amacıyla" getirilebilir.'
        },
        {
          term: 'Geçiş ve Bağlantı İfadeleri',
          definition: 'Düşüncenin yönünü değiştiren (ama, fakat, lakin, oysa) veya özetleyen/destekleyen (kısacası, özellikle, bu yüzden) ifadelerdir.'
        }
      ],
      examTips: [
        'MEB Ortak Yazılıda (T.O.7.5 ve T.O.7.8) aynı metin üzerinden 3–4 soru gelir! Önce soruyu oku, sonra metni kalemle (zihinden) anahtar kelimeleri işaretleyerek oku.',
        'Amaç–Sonuç Testi: Cümledeki "için" kelimesini silip yerine "AMACIYLA" yaz! Anlamlıysa AMAÇ–SONUÇ, anlamsızsa NEDEN–SONUÇTUR!',
        'Ana düşünceyi yazarken tek bir ayrıntıya (yardımcı düşünceye) takılma; tüm paragrafı şemsiye gibi kapsayan genel yargıyı tam bir cümle olarak yaz.'
      ],
      workedExamples: [
        {
          question: 'Aşağıdaki iki cümleyi anlam ilişkisi bakımından karşılaştırınız:\n1) "Sınavda heyecanlandığı için ilk soruyu yanlış okudu."\n2) "Sınavda heyecanlanmamak için derin bir nefes aldı."',
          solution:
            '1. Cümle -> NEDEN–SONUÇ: "Heyecanlanması" gerçekleşmiş bir olaydır ("heyecanlandığı amacıyla" olmaz).\n2. Cümle -> AMAÇ–SONUÇ: "Heyecanlanmamak amacıyla" derin nefes almıştır; bir hedef doğrultusunda yapılmıştır.',
          tip: 'İkisinin de içinde "için" geçer! Sakın "için" görünce ezbere neden-sonuç deme, mutlaka "amacıyla" testini uygula.'
        },
        {
          question: 'Parça: "Bir tohum toprağa düştüğünde hemen ağaç olmaz; önce karanlıkta kök salar, sabırla yağmuru bekler. İnsanın başarı yolculuğu da böyledir; emek vermeden ve sabretmeden kalıcı sonuç beklemek boşunadır." Bu parçanın konusu ve ana düşüncesi nedir?',
          solution:
            '• Konusu: Başarıya ulaşmada emek ve sabrın önemi.\n• Ana Düşüncesi: Kalıcı bir başarı elde edebilmek için acele etmeden, sabırla ve sürekli emek vermek gerekir.',
          tip: 'Konu kısa bir söz öbeğidir; ana düşünce ise mutlaka yargı bildiren tam bir cümledir!'
        }
      ],
      flashcards: [
        {
          id: 'tr-fc-17',
          front: 'Neden–sonuç ile amaç–sonuç cümlesini 2 saniyede nasıl ayırırsın?',
          back: '"İçin" yerine "amacıyla" koy! Oluyorsa AMAÇ–SONUÇ, olmuyorsa (eylem zaten gerçekleşmişse) NEDEN–SONUÇTUR.',
          tag: 'Cümlede Anlam'
        },
        {
          id: 'tr-fc-18',
          front: 'MEB kazanımlarındaki "Yüzey Anlam" ile "Derin Anlam" arasındaki fark nedir?',
          back: 'Yüzey anlam metinde açıkça yazan bilgilerdir; derin anlam ise satır aralarından yapılan çıkarım ve ana iletidir.',
          tag: 'Okuma Becerisi'
        },
        {
          id: 'tr-fc-19',
          front: '"Ama, fakat, oysaki, buna rağmen" ifadeleri metinde ne iş yapar?',
          back: 'Düşüncenin yönünü olumludan olumsuza veya olumsuzdan olumluya değiştirir!',
          tag: 'Geçiş İfadeleri'
        },
        {
          id: 'tr-fc-20',
          front: '"Bu roman 320 sayfadan oluşuyor ve 2024\'te yayımlandı." öznel mi, nesnel mi?',
          back: 'NESNEL! Sayfa sayısı ve yayım yılı herkesçe kanıtlanabilir, kişisel yorum yoktur.',
          tag: 'Öznel–Nesnel'
        }
      ]
    },
    {
      id: 'tr-yazim-noktalama',
      unitNumber: 6,
      unitTitle: 'Yazma Becerisi (T.Y.7.21 — Tüm MEB Senaryolarında Garanti!)',
      title: 'Yazım Kuralları ve Noktalama İşaretleri',
      emoji: '✍️',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'T.Y.7.21: Yazdıklarında ve verilen metinlerde TDK yazım kuralları ile noktalama işaretlerini doğru biçimde uygular.',
      summaryPoints: [
        '"de / da" Kuralı: Bağlaç olan "de/da" HER ZAMAN AYRI yazılır, asla "te/ta" olmaz ve cümleden çıkarıldığında anlam bozulmaz ("Sen de gel" -> "Sen gel" ✓). Hâl eki olan "-de/-da/-te/-ta" BİTİŞİK yazılır, çıkarınca cümle bozulur ("Kitabım evde kaldı").',
        '"ki" Kuralı: Bağlaç olan "ki" AYRI yazılır ("Duydum ki gelmişsin"). Pratik test: "ki"den sonra "-ler" getir! Anlamlıysa BİTİŞİK ("evdekiler" ✓), anlamsızsa AYRI ("duydumkiler" ✗). İstisna bitişik bağlaçlar -> Kodlama "SOMBAHÇEM": Sanki, Oysaki, Mademki, Belki, Hâlbuki, Çünkü, Meğerki, İllaki.',
        'Soru Edatı "mi" ve Üleştirme Sayıları: "mı/mi/mu/mü" HER ZAMAN kendinden önceki kelimeden AYRI yazılır, sonraki ekler ona bitişik yazılır ("Beni aradın mı?", "Geliyor musun?"). Üleştirme sayıları rakamla DEĞİL yazıyla yazılır ("ikişer" ✓, "2\'şer" ✗).',
        'Büyük Harfler ve Kesme İşareti: Belirli tarih bildiren ay/gün adları BÜYÜK ("5 Ocak 2027 Salı"), belirsizse küçük ("ocak ayında"). KURUM–KURULUŞ adlarına gelen ekler KESME İŞARETİYLE AYRILMAZ ("Türk Dil Kurumuna" ✓, "Atatürk Ortaokulunda" ✓)! Özel ada yapım eki gelirse kesme konmaz ("Türkçenin" ✓, "İstanbullular" ✓).',
        'Noktalı Virgül (;) vs İki Nokta (:): Noktalı virgül, içinde virgül bulunan tür/takımları ayırır ("Pazardan elma, çilek; manavdan ıspanak, marul aldım."). İki nokta açıklama/örnek/konuşma öncesi konur: Kendinden sonra tam cümle geliyorsa BÜYÜK harfle, sadece örnekler sıralanıyorsa KÜÇÜK harfle başlanır!'
      ],
      keyTerms: [
        {
          term: 'SOMBAHÇEM Kodlaması',
          definition: 'Bağlaç olduğu hâlde kalıplaşarak bitişik yazılan "ki"ler: Sanki, Oysaki, Mademki, Belki, Hâlbuki, Çünkü, Meğerki, İllaki.'
        },
        {
          term: 'Kurum Adı Kesme Kuralı',
          definition: 'TDK kuralına göre kurum, kuruluş, kurul, birleşim ve iş yeri adlarına gelen ekler kesme işaretiyle ayrılmaz (TBMM\'ye istisnası hariç, açık adlarda: Türk Tarih Kurumunun).'
        },
        {
          term: 'Noktalı Virgül (;)',
          definition: 'Virgüllerle ayrılmış tür/takımları, ögeleri arasında virgül bulunan sıralı cümleleri ve özneyi diğer eş görevli ögelerden ayırmak için kullanılır.'
        },
        {
          term: 'İki Nokta (:)',
          definition: 'Kendisiyle ilgili örnek verilecek veya açıklama yapılacak cümlenin sonuna ve karşılıklı konuşmalarda konuşan kişiyi belirten sözlerden sonra konur.'
        }
      ],
      examTips: [
        'MEB 2026–2027 Türkçe 1. Dönem 2. Yazılı tüm 6 senaryoda T.Y.7.21 (Yazım ve Noktalama) GARANTİ sorudur! Özellikle "de/da", "ki", "kurum adlarında kesme işareti" ve "belirli tarih yazımı"na dikkat et!',
        'Yazılıda kendi yazdığın açık uçlu cevaplarda bile cümleye büyük harfle başla ve sonuna nokta koy; öğretmenler T.Y.7.21 kapsamında imlaya puan verir!',
        'Gezegen adları (Dünya, Güneş, Ay) coğrafya/astronomi terimiyse BÜYÜK ("Dünya, Güneş\'in etrafında döner"), günlük/mecaz anlamdaysa KÜÇÜK ("Odanın içi güneş almıyor") yazılır!'
      ],
      workedExamples: [
        {
          question: 'Aşağıdaki cümlede bulunan 3 yazım/noktalama yanlışını bularak doğru şeklini yazınız:\n"12 kasım Salı günü Türk Dil Kurumu\'na giden öğrenciler 3\'er kitap aldılar."',
          solution:
            '1) "12 kasım" -> Belirli tarih olduğu için ay adı büyük yazılmalı: "12 Kasım".\n2) "Türk Dil Kurumu\'na" -> Kurum adlarına gelen ekler kesme işaretiyle ayrılmaz: "Türk Dil Kurumuna".\n3) "3\'er" -> Üleştirme sayıları rakamla değil yazıyla yazılır: "üçer".\nDoğru cümle: "12 Kasım Salı günü Türk Dil Kurumuna giden öğrenciler üçer kitap aldılar."',
          tip: 'Yazım yanlışı sorularında 4 şeyi tarama listesi yap: Tarihler, Kurum adları, de/ki/mi, Sayılar!'
        },
        {
          question: 'Aşağıdaki cümlede yay ayraçlarla belirtilen yerlere uygun noktalama işaretlerini koyunuz:\n"Çantamda iki şey hep bulunur ( ) defterim ( ) kalemim ( )"',
          solution:
            'Çantamda iki şey hep bulunur(:) defterim(,) kalemim(.)\nAçıklama: "İki şey" diyerek sayı verildiği ve örnekler tamamlandığı için sona üç nokta değil NOKTA (.) konur! İki noktadan sonra tam cümle değil sadece örnek sıralandığı için "defterim" küçük harfle başlar.',
          tip: 'Örnek sayısı önceden söylenmişse ("iki şey", "üç şehir") ve o kadar örnek verilmişse sona NOKTA, sayı verilmemişse ve "benzeri" anlamı varsa ÜÇ NOKTA (...) konur!'
        }
      ],
      flashcards: [
        {
          id: 'tr-fc-21',
          front: '"Atatürk Ortaokulu\'nda" yazımı doğru mudur, yanlış mıdır?',
          back: 'YANLIŞTIR! Kurum ve kuruluş adlarına gelen ekler kesme işaretiyle ayrılmaz -> Doğrusu: "Atatürk Ortaokulunda".',
          tag: 'Kesme İşareti'
        },
        {
          id: 'tr-fc-22',
          front: 'Bağlaç olan "ki"nin bitişik yazıldığı istisnaların kodlaması nedir?',
          back: 'SOMBAHÇEM: Sanki, Oysaki, Mademki, Belki, Hâlbuki, Çünkü, Meğerki, İllaki.',
          tag: 'Ki Yazımı'
        },
        {
          id: 'tr-fc-23',
          front: 'Üleştirme sayıları ("beşer, ikişer") nasıl yazılır?',
          back: 'HER ZAMAN yazıyla yazılır! "5\'er, 2\'şer" yazımı yanlıştır; doğrusu "beşer, ikişer"dir.',
          tag: 'Sayıların Yazımı'
        },
        {
          id: 'tr-fc-24',
          front: 'İki noktadan (:) sonra ne zaman büyük harf, ne zaman küçük harf kullanılır?',
          back: 'Tam bir cümle başlıyorsa BÜYÜK harf; sadece örnekler sıralanıyorsa KÜÇÜK harf kullanılır!',
          tag: 'Noktalama'
        }
      ]
    }
  ],
  practiceQuestions: [
    {
      id: 'tr-pq-01',
      topicId: 'tr-fiiller-kip-yapi',
      type: 'mcq',
      difficulty: 'kolay',
      prompt: 'Aşağıdaki cümlelerin hangisinde öznenin iradesi dışında zamanla kendiliğinden gerçekleşen bir "oluş fiili" kullanılmıştır?',
      options: [
        'Kardeşim bütün hikâye kitabını bir günde bitirdi.',
        'Sonbahar gelince bahçedeki tüm yapraklar sarardı.',
        'Öğrenciler teneffüs zili çalınca bahçede gülüştü.',
        'Sabah erkenden kalkıp masasını düzenli biçimde topladı.'
      ],
      correctIndex: 1,
      hint: 'Oluş fiillerinde özne eylemi kendi isteğiyle yapmaz; değişim zamanla kendiliğinden olur.',
      explanation:
        '"Sararmak" fiili yaprakların kendi iradesi olmadan zaman içinde renk değiştirmesini anlattığı için oluş fiilidir. "Bitirmek" ve "toplamak" iş (kılış), "gülüşmek" ise durum fiilidir.'
    },
    {
      id: 'tr-pq-02',
      topicId: 'tr-fiiller-kip-yapi',
      type: 'mcq',
      difficulty: 'orta',
      prompt: 'Aşağıdaki cümlelerin hangisinde şimdiki zaman kipi (-yor), GELECEK ZAMAN anlamında kullanılarak anlam (zaman) kaymasına uğramıştır?',
      options: [
        'Her akşam yatmadan önce mutlaka yirmi sayfa kitap okuyor.',
        'Şu an kütüphanede arkadaşlarıyla proje ödevini hazırlıyor.',
        'Haftaya cumartesi günü okul gezisiyle Çanakkale\'ye gidiyoruz.',
        'Dün akşamdan beri yağmur aralıksız yağıyor.'
      ],
      correctIndex: 2,
      hint: 'Cümledeki zaman zarflarına ("her akşam", "şu an", "haftaya") dikkat ederek kipin hangi zamanı karşıladığına bak.',
      explanation:
        '"Haftaya cumartesi" gelecek bir zamanı gösterir. "Gidiyoruz" fiilindeki şimdiki zaman eki (-yor), "gideceğiz" (gelecek zaman) yerine kullanılmıştır. A seçeneğinde geniş zaman yerine kullanılmıştır.'
    },
    {
      id: 'tr-pq-03',
      topicId: 'tr-fiiller-kip-yapi',
      type: 'true_false',
      difficulty: 'kolay',
      prompt: 'Dilek (tasarlama) kipleri olan gereklilik, şart, istek ve emir kipleri cümleye belirgin bir zaman anlamı katar.',
      correctBool: false,
      hint: 'Haber kipleri ile dilek kipleri arasındaki temel farkı hatırla.',
      explanation:
        'YANLIŞ! Zaman anlamı taşıyan kipler sadece HABER (bildirme) kipleridir. Dilek (tasarlama) kipleri zaman değil; gereklilik, koşul, istek veya emir anlamı taşır.'
    },
    {
      id: 'tr-pq-04',
      topicId: 'tr-fiiller-kip-yapi',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt: '"Karanlık yüzünden uzaktaki tabelayı okuyamadı." cümlesindeki "okuyamadı" fiili, olumlusu "okuyabildi" (yeterlilik) olduğu için yapı bakımından ____ fiildir.',
      acceptedAnswers: ['birleşik', 'kurallı birleşik', 'birleşik fiil', 'kurallı birleşik fiil'],
      blankPlaceholder: 'basit / türemiş / birleşik',
      hint: 'Yeterlilik fiilinin (-ebil) olumsuzu "-eme/-ama" ile yapılır ve yapısını korur.',
      explanation:
        '"Okuyamadı" fiili, "okuyabildi" kurallı birleşik fiilinin olumsuzudur. Olumsuz hâlinde "-bil-" düşse bile "-a-" sesi kalır ve fiil hâlâ BİRLEŞİK fiil kabul edilir!'
    },
    {
      id: 'tr-pq-05',
      topicId: 'tr-fiiller-kip-yapi',
      type: 'matching',
      difficulty: 'orta',
      prompt: 'Aşağıdaki çekimli fiilleri aldıkları dilek (tasarlama) kipleriyle doğru şekilde eşleştiriniz.',
      pairs: [
        { left: 'Çalışmalıyız', right: 'Gereklilik Kipi (-malı)' },
        { left: 'Erken gelse', right: 'Şart Kipi (-sa/-se)' },
        { left: 'Birlikte gidelim', right: 'İstek Kipi (-a/-e)' },
        { left: 'Sessizce dinleyin', right: 'Emir Kipi (eksiz)' }
      ],
      hint: 'Emir kipinin 1. çoğul çekimi yoktur; "-elim/-alım" eki her zaman istek kipidir!',
      explanation:
        'Çalışmalıyız (-malı: gereklilik), gelse (-se: şart), gidelim (-e: 1. çoğul istek), dinleyin (eksiz: 2. çoğul emir).'
    },
    {
      id: 'tr-pq-06',
      topicId: 'tr-ek-fiil',
      type: 'mcq',
      difficulty: 'orta',
      prompt: 'Aşağıdaki cümlelerin hangisinde ek fiil diğerlerinden FARKLI bir görevde kullanılmıştır?',
      options: [
        'Geçen yaz tatil yaptığımız sahil kasabası çok sakindi.',
        'Dedemin anlattığı masallar çocukluğumun en güzel anılarıymış.',
        'Sınav haftası yaklaşınca herkes kütüphanede sessizce çalışıyordu.',
        'Bu akşamki tiyatro oyunu izleyiciler için büyük bir sürprizdir.'
      ],
      correctIndex: 2,
      hint: 'Yüklemdeki kelimenin köküne "-mak/-mek" getir: üçünde isim soylu kelime yüklem olmuş, birinde ise fiil birleşik zamanlı yapılmış!',
      explanation:
        'A (sakindi -> isim), B (anılarıymış -> isim) ve D (sürprizdir -> isim) seçeneklerinde ek fiil isim soylu sözcükleri yüklem yapmıştır. C seçeneğindeki "çalışıyordu" (çalış-ıyor-du) ise basit zamanlı fiili birleşik zamanlı (şimdiki zamanın hikâyesi) yapmıştır.'
    },
    {
      id: 'tr-pq-07',
      topicId: 'tr-ek-fiil',
      type: 'mcq',
      difficulty: 'zor',
      prompt: 'Aşağıdaki cümlelerin hangisinde BİRLEŞİK ZAMANLI (iki kipli) bir fiil vardır?',
      options: [
        'Öğretmenimiz az önce sınıf listesini panoya asmıştır.',
        'Zorlu matematik sorusunu tek başına kolayca çözebildi.',
        'Küçük kardeşim geçen kış neredeyse her gün kar yağmasını bekliyormuş.',
        'Sabahki yarışmada birinci olunca bütün takım çok sevinçliydi.'
      ],
      correctIndex: 2,
      hint: 'Dikkat! "-tir" bildirme eki birleşik zaman YAPMAZ; "çözebildi" birleşik yapılıdır ama tek kiplidir!',
      explanation:
        '"Bekliyormuş" = bekle- + -yor (şimdiki zaman) + -muş (imiş = rivayet) -> Şimdiki zamanın rivayeti (birleşik zamanlı!). "Asmıştır"daki "-tır" birleşik zaman yapmaz, "çözebildi" tek kiplidir, "sevinçliydi" ise fiil değil isimdir.'
    },
    {
      id: 'tr-pq-08',
      topicId: 'tr-ek-fiil',
      type: 'true_false',
      difficulty: 'orta',
      prompt: '"Koşabildi" fiili hem yapı bakımından birleşik fiil hem de zaman bakımından birleşik zamanlı fiildir.',
      correctBool: false,
      hint: '"Koşabildi" fiilinde kaç tane kip eki olduğunu say!',
      explanation:
        'YANLIŞ! "Koşabildi" yeterlilik fiili olduğu için yapı bakımından BİRLEŞİK fiildir; ancak yalnızca bir tane kip eki (-di) aldığı için zaman bakımından BASİT ZAMANLIDIR. (Birleşik zamanlı olması için "koşabiliyordu" gibi iki kip alması gerekirdi.)'
    },
    {
      id: 'tr-pq-09',
      topicId: 'tr-zarflar',
      type: 'mcq',
      difficulty: 'orta',
      prompt: 'Aşağıdaki cümlelerin hangisinde YER-YÖN ZARFI kullanılmıştır?',
      options: [
        'Hava birden soğuyunca balkondaki saksıları içeriye taşıdık.',
        'Aşağıdaki fırından mis gibi taze simit kokusu geliyordu.',
        'Yağmur şiddetlenince bahçede oynayan çocuklar hemen içeri girdi.',
        'Dışarıda rüzgâr ağaçların dallarını savuruyordu.'
      ],
      correctIndex: 2,
      hint: 'Yer-yön zarfı kuralını unutma: "içeri, dışarı, aşağı, yukarı..." sözcükleri ÇEKİM EKİ ALMADAN fiili belirtmelidir!',
      explanation:
        'C seçeneğindeki "içeri" sözcüğü hiçbir çekim eki almadan "girdi" fiilinin yönünü belirttiği için yer-yön zarfıdır. A ("içeriye") ve D ("dışarıda") ek aldığı için isim, B ("aşağıdaki fırın") ise sıfattır.'
    },
    {
      id: 'tr-pq-10',
      topicId: 'tr-zarflar',
      type: 'matching',
      difficulty: 'orta',
      prompt: 'Aşağıdaki cümlelerde tırnak içinde verilen zarfları türleriyle doğru biçimde eşleştiriniz.',
      pairs: [
        { left: 'Soruları "dikkatlice" inceledi.', right: 'Durum Zarfı' },
        { left: 'Kütüphaneye "yarın" gideceğiz.', right: 'Zaman Zarfı' },
        { left: 'Bu ödev için "oldukça" yoruldu.', right: 'Miktar Zarfı' },
        { left: 'Araba birkaç metre "geri" gitti.', right: 'Yer-Yön Zarfı' }
      ],
      hint: 'Fiile sırayla "Nasıl?", "Ne zaman?", "Ne kadar?" ve "Nereye?" sorularını yönelt.',
      explanation:
        'Dikkatlice (nasıl? -> durum), yarın (ne zaman? -> zaman), oldukça (ne kadar? -> miktar), geri (nereye?, eksiz -> yer-yön).'
    },
    {
      id: 'tr-pq-11',
      topicId: 'tr-zarflar',
      type: 'true_false',
      difficulty: 'zor',
      prompt: '"Akşam, sahil kasabasında yürüyüş yapmak için en huzurlu vakittir." cümlesindeki "akşam" sözcüğü zaman zarfıdır.',
      correctBool: false,
      hint: 'Bu cümlede "akşam" sözcüğü bir fiilin ne zaman yapıldığını mı bildiriyor, yoksa cümlenin öznesi olan bir isim mi?',
      explanation:
        'YANLIŞ! "Akşam" burada herhangi bir fiile sorulan "ne zaman?" sorusuna cevap vermiyor; "en huzurlu vakit olan nedir?" sorusunun cevabı olan bir İSİMDİR. Zaman bildiren her kelime otomatik olarak zarf değildir!'
    },
    {
      id: 'tr-pq-12',
      topicId: 'tr-sozcuk-soz-sanatlari',
      type: 'mcq',
      difficulty: 'kolay',
      prompt: 'Okuma Parçası: "Sabah güneşi pencereden içeri süzülürken yaşlı çınar ağacı rüzgârla sallandı ve \'Bugün çocuklar yine gölgemde kitap okuyacak!\' diye sevinçle mırıldandı."\nBu parçada öne çıkan söz sanatı aşağıdakilerden hangisidir?',
      options: [
        'Abartma (Mübalağa)',
        'Konuşturma (İntak)',
        'Karşıtlık (Tezat)',
        'Benzetme (Teşbih)'
      ],
      correctIndex: 1,
      hint: 'Yaşlı çınar ağacının ağzından doğrudan bir konuşma cümlesi aktarılmış!',
      explanation:
        'İnsan dışındaki bir varlık olan çınar ağacı doğrudan tırnak içinde konuşturulduğu için KONUŞTURMA (İntak) sanatı kullanılmıştır.'
    },
    {
      id: 'tr-pq-13',
      topicId: 'tr-sozcuk-soz-sanatlari',
      type: 'fill_blank',
      difficulty: 'kolay',
      prompt: 'İnsan dışındaki bir varlığın konuşuyormuş gibi gösterildiği söz sanatına ____ (intak) denir.',
      acceptedAnswers: ['konuşturma', 'konuşturma sanatı'],
      blankPlaceholder: 'Söz sanatının Türkçe adını yaz...',
      hint: 'Parantez içinde eski adı "intak" olarak verilmiş!',
      explanation:
        'İntak sanatının Türkçesi KONUŞTURMA sanatıdır. Hayvanların, bitkilerin veya cansız varlıkların konuşturulmasıdır.'
    },
    {
      id: 'tr-pq-14',
      topicId: 'tr-sozcuk-soz-sanatlari',
      type: 'mcq',
      difficulty: 'orta',
      prompt: 'Okuma Parçası: "Yeni okula başladığında ilk günler oldukça çekingen davranan Ece, resim kulübüne katılınca kabuğundan çıktı; kısa sürede sınıfın en üretken öğrencisi oldu."\nBu parçada geçen "kabuğundan çıkmak" deyiminin bağlama göre anlamı aşağıdakilerden hangisidir?',
      options: [
        'Eski evinden taşınıp yeni bir mahalleye yerleşmek',
        'Çekingenliğini yenip çevresiyle iletişim kurarak kendini göstermek',
        'Okul kulübündeki arkadaşlarıyla anlaşmazlık yaşamak',
        'Ders çalışmayı bırakıp yalnızca resimle ilgilenmek'
      ],
      correctIndex: 1,
      hint: 'Cümlenin ilk yarısındaki "çekingen davranan" ifadesi ile ikinci yarısındaki "en üretken öğrencisi oldu" ipucunu birleştir!',
      explanation:
        'Bağlamdan (T.O.7.4) anlaşılacağı üzere Ece başta çekingendir; resim kulübüyle birlikte bu içine kapanıklığı aşarak kendini ortaya koymuştur. "Kabuğundan çıkmak" burada çekingenliği yenip dışa açılmak demektir.'
    },
    {
      id: 'tr-pq-15',
      topicId: 'tr-cumle-paragraf',
      type: 'mcq',
      difficulty: 'orta',
      prompt: 'Aşağıdaki cümlelerin hangisinde AMAÇ–SONUÇ ilişkisi vardır?',
      options: [
        'Gece geç saatlere kadar film izlediği için sabah uyanamadı.',
        'Yoğun kar yağışı nedeniyle köy yolları ulaşıma kapandı.',
        'Bilim fuarında ödül kazanabilmek için haftalardır robotunu geliştiriyor.',
        'Düzenli egzersiz yaparsan kendini çok daha enerjik hissedersin.'
      ],
      correctIndex: 2,
      hint: '"İçin" yerine "amacıyla" ifadesini koymayı dene! Hangisinde anlam tam oturuyor?',
      explanation:
        'C seçeneğinde "ödül kazanabilmek amacıyla" ifadesi tam uyar; hedef henüz gerçekleşmemiştir -> AMAÇ–SONUÇ! A ve B neden–sonuç, D ise koşul–sonuç cümlesidir.'
    },
    {
      id: 'tr-pq-16',
      topicId: 'tr-cumle-paragraf',
      type: 'mcq',
      difficulty: 'zor',
      prompt: 'Okuma Parçası: "Büyük keşiflerin çoğunun ardında ilk denemede elde edilen zaferler değil, defalarca boşa çıkan deneyler vardır. Hata yapmaktan korkan kişi yalnızca yanlışlardan değil, o yanlışların öğreteceği yeni yollardan da vazgeçmiş olur."\nBu parçadan çıkarılabilecek ANA DÜŞÜNCE (T.O.7.8) aşağıdakilerden hangisidir?',
      options: [
        'Bilim insanları deney yaparken hiçbir zaman hata yapmamalıdır.',
        'Hatalar başarısızlık değil, yeni öğrenmelere ve büyük başarılara açılan basamaklardır.',
        'Sadece laboratuvarda çalışan insanlar büyük keşifler yapabilir.',
        'İlk denemede başarısız olunan işlerden hemen vazgeçmek gerekir.'
      ],
      correctIndex: 1,
      hint: 'Yazarın "hata yapmaktan korkmak" hakkında verdiği temel mesaja odaklan.',
      explanation:
        'Metin, hataların ve başarısız denemelerin aslında yeni yollar öğreten birer adım olduğunu; bu yüzden hata yapmaktan korkmamak gerektiğini vurgulamaktadır.'
    },
    {
      id: 'tr-pq-17',
      topicId: 'tr-cumle-paragraf',
      type: 'true_false',
      difficulty: 'kolay',
      prompt: '"Şiddetli rüzgâr yüzünden feribot seferleri iptal edildi." cümlesinde neden–sonuç ilişkisi vardır.',
      correctBool: true,
      hint: 'Feribot seferlerinin iptal edilmesinin gerçekleşmiş bir sebebi var mı?',
      explanation:
        'DOĞRU! "Şiddetli rüzgâr" gerçekleşmiş bir sebeptir ve "feribot seferlerinin iptal edilmesi" sonucunu doğurmuştur -> Neden–sonuç cümlesidir.'
    },
    {
      id: 'tr-pq-18',
      topicId: 'tr-yazim-noktalama',
      type: 'mcq',
      difficulty: 'zor',
      prompt: 'Aşağıdaki cümlelerin hangisinde YAZIM veya NOKTALAMA yanlışı YAPILMAMIŞTIR?',
      options: [
        '5 Ocak 2027 salı günü Türkçe ortak yazılısına gireceğiz.',
        'Okulumuzun tiyatro kulübü Türk Dil Kurumu\'ndan yeni sözlükler istedi.',
        'Mademki bu kadar çok çalıştın, sınavda elbette başarılı olacaksın.',
        'Öğretmenimiz ödev için herkese 2\'şer okuma metni dağıttı.'
      ],
      correctIndex: 2,
      hint: 'Tarih yazımı, kurum adına kesme işareti, SOMBAHÇEM kodlaması ve üleştirme sayılarını tek tek kontrol et!',
      explanation:
        'C seçeneği tamamen doğrudur ("mademki" SOMBAHÇEM istisnası olduğu için bitişik yazılır!). Yanlışlar: A -> "Salı" büyük olmalı; B -> kurum adına kesme gelmez ("Türk Dil Kurumundan"); D -> üleştirme yazıyla ("ikişer").'
    },
    {
      id: 'tr-pq-19',
      topicId: 'tr-yazim-noktalama',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt: 'TDK kurallarına göre "Öğrenciler sıraya 2\'şer dizildi." cümlesindeki yazım yanlışını düzeltmek için "2\'şer" ifadesi ____ şeklinde yazılmalıdır.',
      acceptedAnswers: ['ikişer'],
      blankPlaceholder: 'Doğru yazılışını yaz...',
      hint: 'Üleştirme sayıları asla rakamla yazılmaz, tamamen harflerle yazılır.',
      explanation:
        'Üleştirme sayıları rakamla değil yazıyla yazılır: "2\'şer" YANLIŞ, "ikişer" DOĞRUDUR!'
    },
    {
      id: 'tr-pq-20',
      topicId: 'tr-yazim-noktalama',
      type: 'matching',
      difficulty: 'zor',
      prompt: 'Aşağıdaki noktalama işaretlerini doğru görevleriyle eşleştiriniz.',
      pairs: [
        { left: 'Noktalı Virgül (;)', right: 'Virgüllerle ayrılmış tür ve takımları birbirinden ayırır' },
        { left: 'İki Nokta (:)', right: 'Kendisiyle ilgili açıklama veya örnek verilecek cümlenin sonuna konur' },
        { left: 'Kesme İşareti (\')', right: 'Özel adlara getirilen çekim eklerini ayırır (kurum adları hariç)' },
        { left: 'Üç Nokta (...)', right: 'Anlatım olarak tamamlanmamış cümlelerin sonuna konur' }
      ],
      hint: 'Örnekten önce hangisi gelir, tür ve takımları hangisi böler düşün!',
      explanation:
        'Noktalı virgül tür/takım ayırır; iki nokta açıklama/örnek başlatır; kesme işareti özel ad çekim ekini ayırır; üç nokta eksiltili (tamamlanmamış) cümle sonuna konur.'
    }
  ],
  examScenarios: [
    {
      id: 'tr-meb-senaryo-1',
      title: 'MEB Senaryo 1 - Açık Uçlu & Klasik Yazılı',
      subtitle: '2026–2027 Ülke Geneli Ortak Yazılı Formatında Okuma, Dil Bilgisi & Yazım',
      durationMinutes: 40,
      difficulty: 'Standart MEB',
      scenarioNote:
        'MEB 2026–2027 7. Sınıf Türkçe 1. Dönem 2. Ortak Yazılı konu-soru dağılım tablosu (T.O.7.4, T.O.7.5, T.O.7.8, T.O.7.21, T.Y.7.21) ile 1. dönem fiiller, ek fiil ve zarflar kazanımlarını kapsayan tam 100 puanlık açık uçlu sınav.',
      questions: [
        {
          id: 'tr-s1-q1',
          number: 1,
          points: 15,
          kazanim: 'T.O.7.4 – Bağlamdan hareketle anlamı bilinmeyen söz varlığı unsurlarının anlamını tahmin edebilme',
          format: 'open_ended',
          prompt:
            'OKUMA METNİ (1–4. soruları bu metne göre cevaplayınız):\n"Mahallemizin köşesindeki küçük kitapçı, akşamları sıcak sarı ışığıyla sokağa gülümserdi. Sahibi İhsan Amca, raflardaki her kitabın hikâyesini bilir, dükkâna giren çocuklara okumayı bir görev değil bir keşif yolculuğu olarak anlatırdı. Bir gün mahallede elektrikler kesilince herkes evine çekildi; ancak İhsan Amca camın önüne bir fener yakıp koydu. O küçük fenerin ışığında toplanan çocuklar, o gece hem yeni dostluklar kurdu hem de kitapların insanın ufkunu nasıl genişlettiğini fark etti. Gerçekten de bir mum başka bir mumu tutuşturmakla ışığından hiçbir şey kaybetmezdi."\n\nSORU 1: Metinde geçen "keşif yolculuğu" ve "ufkunu genişletmek" ifadelerinin anlamlarını metnin bağlamından hareketle kendi cümlelerinizle açıklayınız.',
          modelAnswer:
            '• Keşif yolculuğu: Merak duygusuyla yeni bilgiler, dünyalar ve deneyimler öğrenme süreci.\n• Ufkunu genişletmek: İnsanın bakış açısını, düşünce dünyasını ve bilgi birikimini zenginleştirip geliştirmesi.',
          rubricItems: [
            { label: '"Keşif yolculuğu" ifadesini metnin bağlamına uygun biçimde doğru açıkladı', points: 8 },
            { label: '"Ufkunu genişletmek" deyimini bakış açısı/bilgi gelişimi yönüyle doğru açıkladı', points: 7 }
          ],
          hint: 'Sözcüklerin geçtiği cümleleri tekrar oku ve yerine koyabileceğin açıklamayı yaz.'
        },
        {
          id: 'tr-s1-q2',
          number: 2,
          points: 10,
          kazanim: 'T.O.7.5 – Metnin yüzey anlamını belirleyebilme',
          format: 'open_ended',
          prompt:
            'Yukarıdaki metne göre mahallede elektrikler kesildiğinde İhsan Amca ne yapmıştır ve bunun sonucunda ne gerçekleşmiştir? Metinden doğrudan hareketle yazınız.',
          modelAnswer:
            'Elektrikler kesilince İhsan Amca dükkânın camının önüne bir fener yakıp koymuştur. Bunun sonucunda çocuklar o fenerin ışığında toplanmış, yeni dostluklar kurmuş ve kitapların insanın ufkunu nasıl genişlettiğini fark etmişlerdir.',
          rubricItems: [
            { label: 'İhsan Amca\'nın camın önüne fener yakıp koyduğunu doğru yazdı', points: 5 },
            { label: 'Çocukların fener ışığında toplanıp dostluk kurduğunu ve kitapların değerini fark ettiğini belirtti', points: 5 }
          ],
          hint: 'Yüzey anlam sorusu olduğu için cevabı doğrudan metnin 3. ve 4. cümlelerinden al.'
        },
        {
          id: 'tr-s1-q3',
          number: 3,
          points: 15,
          kazanim: 'T.O.7.8 – Metnin derin anlamını belirlemeye yönelik üst düzey çıkarımlar yapabilme',
          format: 'open_ended',
          prompt:
            'Metnin son cümlesindeki "Bir mum başka bir mumu tutuşturmakla ışığından hiçbir şey kaybetmezdi." sözünden hareketle bu metnin ANA DÜŞÜNCESİNİ tam bir cümle hâlinde yazınız ve metne uygun bir BAŞLIK öneriniz.',
          modelAnswer:
            '• Ana Düşünce: Bilgiyi, okuma sevgisini ve güzellikleri başkalarıyla paylaşmak insanı eksiltmez; aksine çevresini aydınlatarak toplumsal bağları güçlendirir.\n• Örnek Başlık: "Fenerin Işığındaki Kitaplar" veya "Paylaştıkça Çoğalan Işık".',
          rubricItems: [
            { label: 'Bilgi/okuma sevgisini paylaşmanın değerini vurgulayan kapsayıcı ana düşünce cümlesi yazdı', points: 10 },
            { label: 'Metnin içeriğine ve mesajına uygun, özgün bir başlık önerdi', points: 5 }
          ],
          hint: 'Ana düşünce tek kelime değil, yazarın vermek istediği mesajı özetleyen tam bir cümle olmalıdır.'
        },
        {
          id: 'tr-s1-q4',
          number: 4,
          points: 10,
          kazanim: 'T.O.7.21 – Metinden hareketle söz sanatlarını ve söz varlığını çözümleyebilme',
          format: 'open_ended',
          prompt:
            'Metnin ilk cümlesinde ("Mahallemizin köşesindeki küçük kitapçı, akşamları sıcak sarı ışığıyla sokağa gülümserdi.") hangi söz sanatı kullanılmıştır? Bu sanatın hangi varlık üzerinden nasıl yapıldığını açıklayınız.',
          modelAnswer:
            'Kişileştirme (Teşhis) sanatı kullanılmıştır. İnsan dışındaki bir varlık olan "küçük kitapçı"ya, insana özgü bir davranış olan "gülümseme" özelliği verilmiştir.',
          rubricItems: [
            { label: 'Söz sanatının "kişileştirme (teşhis)" olduğunu doğru belirledi', points: 5 },
            { label: 'Kitapçıya insana özgü "gülümseme" özelliğinin aktarıldığını açıkladı', points: 5 }
          ],
          hint: 'İnsana ait hangi hareket cansız bir mekâna verilmiş?'
        },
        {
          id: 'tr-s1-q5',
          number: 5,
          points: 15,
          kazanim: 'Fiillerde Anlam Özellikleri, Kip, Kişi ve Anlam Kayması',
          format: 'open_ended',
          prompt:
            'Aşağıdaki soruları sırayla cevaplayınız:\n1) "Bahçedeki meyveler güneşin etkisiyle olgunlaştı." cümlesindeki fiilin anlam özelliğini (iş/durum/oluş) yazınız.\n2) "Sınava kadar her gün düzenli tekrar yapmalısınız." fiilinin kipini ve kişisini yazınız.\n3) "Gelecek hafta pazartesi günü sergi açılıyor." cümlesindeki anlam (zaman) kaymasını açıklayınız.',
          modelAnswer:
            '1) "Olgunlaştı" -> OLUŞ fiilidir (zamanla, özne iradesi dışında kendiliğinden değişim).\n2) "Yapmalısınız" -> Gereklilik kipi (-malı), 2. çoğul kişi (Siz).\n3) "Açılıyor" fiilindeki şimdiki zaman kipi (-yor), "gelecek hafta" ifadesi nedeniyle GELECEK ZAMAN (-acak / açılacak) yerine kullanılmıştır.',
          rubricItems: [
            { label: '"Olgunlaştı" fiilinin oluş fiili olduğunu doğru yazdı', points: 5 },
            { label: '"Yapmalısınız" fiilinin kipini (gereklilik) ve kişisini (2. çoğul) doğru belirtti', points: 5 },
            { label: 'Şimdiki zamanın gelecek zaman yerine kullanıldığını (anlam kayması) doğru açıkladı', points: 5 }
          ],
          hint: 'Üçüncü maddede "gelecek hafta" zaman zarfı ile "-yor" ekini karşılaştır.'
        },
        {
          id: 'tr-s1-q6',
          number: 6,
          points: 10,
          kazanim: 'Ek Fiilin (Ek Eylemin) İki Temel Görevi',
          format: 'open_ended',
          prompt:
            'Aşağıdaki iki cümlede yer alan ek fiilleri bularak hangi görevde kullanıldıklarını ayrı ayrı açıklayınız:\nA) "Dün izlediğimiz belgesel gerçekten çok etkileyiciydi."\nB) "Kardeşim ödevini bitirirse parkta oyun oynayacağız."',
          modelAnswer:
            '• A) "etkileyiciydi" (etkileyici idi): Ek fiil, isim soylu bir sözcüğü ("etkileyici") cümlede YÜKLEM yapmıştır.\n• B) "bitirirse" (bitir-ir-ise): Ek fiil, basit zamanlı ("bitirir" - geniş zaman) fiile gelerek onu BİRLEŞİK ZAMANLI (geniş zamanın şartı) yapmıştır.',
          rubricItems: [
            { label: 'A cümlesinde "etkileyiciydi" sözcüğünde ek fiilin ismi yüklem yaptığını doğru açıkladı', points: 5 },
            { label: 'B cümlesinde "bitirirse" fiilinde ek fiilin basit zamanlı fiili birleşik zamanlı yaptığını doğru açıkladı', points: 5 }
          ],
          hint: 'Birinci cümlede yüklem isim, ikinci cümlede şartlı sözcük iki kipli bir fiildir!'
        },
        {
          id: 'tr-s1-q7',
          number: 7,
          points: 10,
          kazanim: 'Zarfların (Belirteçlerin) Türlerini ve İşlevlerini Ayırt Etme',
          format: 'open_ended',
          prompt:
            '"Sabah erkenden uyanan Efe, çantasını hızla hazırlayıp aşağı indi ve otobüsünü bekledi." cümlesinde geçen zarflardan EN AZ İKİSİNİ bulup türlerini (durum, zaman, miktar, yer-yön) yanlarına yazınız.',
          modelAnswer:
            'Cümledeki zarflar:\n• "Sabah" / "erkenden" -> Zaman Zarfı (Ne zaman?)\n• "hızla" -> Durum Zarfı (Nasıl?)\n• "aşağı" -> Yer-Yön Zarfı (Nereye? Ek almamış!)\n(Herhangi ikisinin türleriyle doğru yazılması tam puandır.)',
          rubricItems: [
            { label: 'Birinci zarfı doğru buldu ve türünü eksiksiz yazdı', points: 5 },
            { label: 'İkinci zarfı doğru buldu ve türünü eksiksiz yazdı', points: 5 }
          ],
          hint: 'Fiil ve fiilimsilere "Ne zaman?", "Nasıl?", "Nereye?" sorularını sor.'
        },
        {
          id: 'tr-s1-q8',
          number: 8,
          points: 15,
          kazanim: 'T.Y.7.21 – Yazım kuralları ve noktalama işaretlerini uygulayabilme',
          format: 'open_ended',
          prompt:
            'Aşağıdaki parçada 3 adet yazım/noktalama yanlışı vardır. Bu yanlışları bularak parçayı DOĞRU HÂLİYLE yeniden yazınız ve nedenlerini kısaca belirtiniz:\n"15 aralık Pazartesi günü Cumhuriyet Ortaokulu\'nda düzenlenen yarışmaya sende katıldın mı?"',
          modelAnswer:
            'Doğru Hâli: "15 Aralık Pazartesi günü Cumhuriyet Ortaokulunda düzenlenen yarışmaya sen de katıldın mı?"\nNedenler:\n1) "15 Aralık": Belirli tarih bildiren ay adları büyük harfle başlar.\n2) "Cumhuriyet Ortaokulunda": Kurum ve kuruluş adlarına gelen ekler kesme işaretiyle ayrılmaz.\n3) "sen de": Bağlaç olan "de" ayrı yazılır (cümleden çıkarınca anlam bozulmaz).',
          rubricItems: [
            { label: '"15 Aralık" belirli tarih yazımını düzeltti ve gerekçesini belirtti', points: 5 },
            { label: '"Cumhuriyet Ortaokulunda" kurum adındaki kesme işaretini kaldırdı', points: 5 },
            { label: '"sen de" bağlacını ayrı yazdı', points: 5 }
          ],
          hint: 'Ay adına, okul adına gelen kesme işaretine ve "de" bağlacına dikkatlice bak!'
        }
      ]
    },
    {
      id: 'tr-meb-senaryo-2',
      title: 'MEB Senaryo 2 - Karma & Zorlayıcı Prova',
      subtitle: 'Açık Uçlu, Kısa Cevap, Boşluk Doldurma ve Tuzaklı Test Karması',
      durationMinutes: 40,
      difficulty: 'Zorlayıcı Prova',
      scenarioNote:
        'Okul zümrelerinin uyguladığı zorlayıcı karma yazılı formatı: Metin çözümleme, paragraf yazma (T.Y.7.3 / T.Y.7.18), fiil yapısı–ek fiil tuzakları, zarflar ve TDK yazım-noktalama soruları. Toplam 100 puan.',
      questions: [
        {
          id: 'tr-s2-q1',
          number: 1,
          points: 15,
          kazanim: 'T.O.7.7 / T.O.7.8 – Metinde anlam ilişkileri ve derin anlam çıkarımı',
          format: 'open_ended',
          prompt:
            'Metin: "Deniz kabuklarını toplamak için sahilde uzun yürüyüşlere çıkan Zeynep, fırtına sonrası kıyıya vuran plastik atıkları görünce çok üzüldü. Kıyı temizliği yapmak amacıyla okulunda bir çevre kulübü kurdu. Birkaç hafta içinde onlarca arkadaşı ona katıldı; çünkü doğayı korumak yalnızca bir kişinin değil, hepimizin ortak sorumluluğuydu."\n\n1) Metinden bir AMAÇ–SONUÇ ve bir NEDEN–SONUÇ cümlesi tespit edip yazınız.\n2) Bu metnin vermek istediği temel mesajı (ana düşünce) tek bir cümleyle özetleyiniz.',
          modelAnswer:
            '1) Amaç–Sonuç: "Kıyı temizliği yapmak amacıyla okulunda bir çevre kulübü kurdu." (veya "Deniz kabuklarını toplamak için sahilde uzun yürüyüşlere çıkan...")\n   Neden–Sonuç: "Fırtına sonrası kıyıya vuran plastik atıkları görünce çok üzüldü." (veya "Birkaç hafta içinde onlarca arkadaşı ona katıldı; çünkü doğayı korumak...")\n2) Ana Düşünce: Doğayı korumak bireysel bir çabayla başlayıp toplumsal dayanışmaya dönüşen ortak bir sorumluluktur.',
          rubricItems: [
            { label: 'Amaç–sonuç ve neden–sonuç cümlelerini doğru ayırıp yazdı', points: 8 },
            { label: 'Metnin ana düşüncesini tam ve kapsayıcı bir cümleyle ifade etti', points: 7 }
          ],
          hint: '"Amacıyla" koyabildiğin amaç–sonuç, "çünkü" veya gerçekleşmiş sebep bildiren neden–sonuçtur.'
        },
        {
          id: 'tr-s2-q2',
          number: 2,
          points: 15,
          kazanim: 'T.Y.7.3 & T.Y.7.18 – Yazısında içerik/yapı yönetme, atasözü/deyim ve geçiş ifadeleri kullanma',
          format: 'open_ended',
          prompt:
            '"Planlı çalışmanın başarıya etkisi" konusunda 4–5 cümlelik kısa ve tutarlı bir paragraf yazınız.\nŞartlar:\n• En az bir atasözü veya deyim kullanınız.\n• En az iki geçiş ve bağlantı ifadesi ("ancak", "bu nedenle", "kısacası", "örneğin" vb.) kullanınız.\n• Yazım ve noktalama kurallarına uyunuz.',
          modelAnswer:
            'Örnek Paragraf: "Başarıya ulaşmak isteyen her öğrenci zamanını doğru yönetmelidir. Ancak son geceye bırakılan çalışmalar çoğunlukla verimsiz olur ve strese yol açar. Bu nedenle her gün düzenli tekrar yapmak büyük önem taşır. Atalarımızın dediği gibi \'damlaya damlaya göl olur\'; küçük ama sürekli emekler büyük sonuçlar doğurur. Kısacası planlı çalışan herkes hedefine güvenle ulaşır."',
          rubricItems: [
            { label: 'Konuya uygun, anlam bütünlüğü taşıyan 4–5 cümlelik paragraf yazdı', points: 5 },
            { label: 'Anlama uygun en az bir atasözü veya deyim kullandı', points: 5 },
            { label: 'En az iki geçiş/bağlantı ifadesi kullandı ve yazım-noktalamaya uydu', points: 5 }
          ],
          hint: '"Damlaya damlaya göl olur", "Emek olmadan yemek olmaz" gibi bir atasözü ile "ancak, bu nedenle, kısacası" bağlantı sözcüklerini kullanabilirsin.'
        },
        {
          id: 'tr-s2-q3',
          number: 3,
          points: 10,
          kazanim: 'Fiilde Yapı (Basit, Türemiş, Birleşik Fiiller)',
          format: 'mcq',
          prompt: 'Aşağıdaki cümlelerin hangisindeki çekimli fiil yapı bakımından BİRLEŞİK fiil DEĞİLDİR?',
          options: [
            'Sınavdaki son soruyu zaman yetmediği için çözemedi.',
            'Kardeşim kucağındaki kitapları düşeyazdı.',
            'Arkadaşının başarısına bütün sınıf çok sevindi.',
            'Uzun süre düşündükten sonra o karardan vazgeçti.'
          ],
          correctIndex: 2,
          modelAnswer: 'C) "Sevindi" fiili (sev-in-di) yapım eki aldığı için TÜREMİŞ fiildir. Diğerleri birleşiktir: çözemedi (yeterlilik olumsuzu), düşeyazdı (yaklaşma), vazgeçti (anlamca kaynaşmış).',
          hint: '"Çözemedi" tuzağına düşme! Olumlusu "çözebildi" -> birleşik fiil!'
        },
        {
          id: 'tr-s2-q4',
          number: 4,
          points: 10,
          kazanim: 'Ek Fiil – Birleşik Zamanlı Fiiller',
          format: 'mcq',
          prompt: 'Aşağıdaki cümlelerin hangisinde "gelecek zamanın rivayeti" ile çekimlenmiş bir fiil vardır?',
          options: [
            'Yarın sabah erkenden trenle Ankara\'ya gidecekti.',
            'Okul korosu bahar konserinde yeni bir türkü söyleyecekmiş.',
            'Hafta sonu hava güzel olursa pikniğe gideceğiz.',
            'Müze gezisi öğleden sonra saat ikide başlayacaktır.'
          ],
          correctIndex: 1,
          modelAnswer: 'B) "söyleyecekmiş" = söyle- + -ecek (gelecek zaman) + -miş (imiş = rivayet).',
          hint: 'Gelecek zaman (-acak/-ecek) + Rivayet (-mış/-miş = imiş) formülünü ara!'
        },
        {
          id: 'tr-s2-q5',
          number: 5,
          points: 10,
          kazanim: 'Zarflar – Yer-Yön Zarfı Kuralı',
          format: 'true_false',
          prompt: '"Misafirler gelince salonun perdelerini açıp balkondan içeriye baktı." cümlesindeki "içeriye" sözcüğü yer-yön zarfıdır.',
          correctBool: false,
          modelAnswer: 'YANLIŞ! "İçeriye" sözcüğü "-e" yönelme hâl eki aldığı için yer-yön zarfı değil, İSİM olmuştur. Yer-yön zarfı olması için "içeri baktı" şeklinde eksiz kullanılmalıdır.',
          hint: 'Sözcüğün sonundaki "-ye" ekine dikkat et!'
        },
        {
          id: 'tr-s2-q6',
          number: 6,
          points: 10,
          kazanim: 'Fiilde Anlam (Zaman) Kayması',
          format: 'fill_blank',
          prompt: '"Fatih Sultan Mehmet, 1453 yılında İstanbul\'u fetheder." cümlesinde geniş zaman kipi (-er), aslında ____ zaman kipi yerine kullanılarak anlam kayması yapılmıştır.',
          acceptedAnswers: ['geçmiş', 'öğrenilen geçmiş', 'duyulan geçmiş', 'görülen geçmiş', 'di\'li geçmiş', 'miş\'li geçmiş'],
          modelAnswer: 'Öğrenilen geçmiş zaman (-miş / fethetmiş) veya geçmiş zaman! Olay tarihte yaşandığı için geniş zaman, geçmiş zaman yerine kullanılmıştır.',
          hint: '1453 yılı hangi zaman diliminde kalmıştır?'
        },
        {
          id: 'tr-s2-q7',
          number: 7,
          points: 10,
          kazanim: 'T.O.7.21 – Söz Sanatları (Kişileştirme ve Abartma)',
          format: 'short_answer',
          prompt:
            'Aşağıdaki iki dizede kullanılan söz sanatlarını sırasıyla yazınız:\n1) "Bir of çeksem karşıki dağlar yıkılır."\n2) "Kaldırımlar, çilekeş yalnızların annesi."',
          modelAnswer:
            '1) Abartma (Mübalağa): Bir "of" çekmekle dağların yıkılması olamayacak kadar büyütülmüştür.\n2) Kişileştirme (Teşhis) / Benzetme: Kaldırımlar "çilekeş yalnızların annesi" olarak insanlaştırılmış ve anneye benzetilmiştir.',
          rubricItems: [
            { label: '1. dizede abartma (mübalağa) sanatını doğru yazdı', points: 5 },
            { label: '2. dizede kişileştirme (veya benzetme) sanatını doğru yazdı', points: 5 }
          ],
          hint: '1. dizede gerçeği aşan bir büyüklük, 2. dizede kaldırımlara anne (insan) rolü verilmiş!'
        },
        {
          id: 'tr-s2-q8',
          number: 8,
          points: 10,
          kazanim: 'T.Y.7.21 – Bağlaç olan "de/da" ve "ki"nin yazımı',
          format: 'mcq',
          prompt: 'Aşağıdaki cümlelerin hangisinde "ki" veya "de/da"nın yazımıyla ilgili bir YANLIŞLIK vardır?',
          options: [
            'Öyle güzel anlattı ki bütün sınıf pürdikkat dinledi.',
            'Sanki bütün yaz tatili göz açıp kapayıncaya kadar geçti.',
            'Kitaplıkta ki romanları türlerine göre yeniden düzenledik.',
            'Bu yarışmada sen de birinci olabilirsin, kendine güven.'
          ],
          correctIndex: 2,
          modelAnswer: 'C) "Kitaplıktaki" sıfat yapan "-ki" ekidir ve BİTİŞİK yazılmalıdır! ("Kitaplıktakiler" diyebiliyoruz -> bitişik!).',
          hint: '"-ler" testini uygula: "Kitaplıktakiler" anlamlı mı?'
        },
        {
          id: 'tr-s2-q9',
          number: 9,
          points: 10,
          kazanim: 'T.Y.7.21 – Noktalama İşaretlerini Doğru Kullanma',
          format: 'short_answer',
          prompt:
            'Aşağıdaki cümlede boş bırakılan yay ayraçlara (1) ve (2) sırasıyla hangi noktalama işaretleri getirilmelidir? Nedenleriyle kısaca yazınız.\n"Kırtasiyeden defter, kalem, silgi (1) marketten ise süt, ekmek, peynir aldım (2)"',
          modelAnswer:
            '(1) Noktalı Virgül (;): Virgüllerle ayrılmış iki farklı grubu/türü (kırtasiye ürünleri ile market ürünleri) birbirinden ayırmak için kullanılır.\n(2) Nokta (.): Tamamlanmış cümlenin sonuna konur.',
          rubricItems: [
            { label: '(1) yerine noktalı virgül (;) koyup tür/takım ayırma gerekçesini yazdı', points: 5 },
            { label: '(2) yerine nokta (.) koyup tamamlanmış cümle sonu gerekçesini belirtti', points: 5 }
          ],
          hint: 'İki ayrı alışveriş grubu kendi içinde virgüllerle ayrılmış!'
        }
      ]
    }
  ]
};

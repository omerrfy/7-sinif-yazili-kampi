import type { SubjectData } from '../types/curriculum';

export const fenBilimleriData: SubjectData = {
  id: 'fen',
  name: 'Fen Bilimleri',
  shortName: 'Fen',
  emoji: '🔬',
  tagline: 'Uzaydan enerji dönüşümlerine, kalbinden akciğerine kadar her sistemi keşfet!',
  accentColor: '#10b981',
  gradient: 'from-emerald-500 to-teal-600',
  examScopeNote:
    '2026–2027 MEB Türkiye Yüzyılı Maarif Modeli 7. Sınıf Fen Bilimleri 1. Dönem 2. Ortak Yazılı Konu Soru Dağılım Tablosu (Senaryo 1–5) esas alınmıştır: 1. Ünite Uzay Çağı (FB.7.1.3), 2. Ünite Kuvvet ve Enerjiyi Keşfedelim (FB.7.2.1–FB.7.2.3) ve 3. Ünite Vücudumuzdaki Sistemler — Sindirim, Dolaşım, Kan Bağışı ve Solunum Sistemi (FB.7.3.1, FB.7.3.3, FB.7.3.4, FB.7.3.6).',
  topics: [
    {
      id: 'fen-uzay-kirliligi',
      unitNumber: 1,
      unitTitle: '1. Ünite: Uzay Çağı',
      title: 'Uzay Araştırmaları ve Uzay Kirliliği',
      emoji: '🛰️',
      examWeight: 'Orta',
      mebKazanimi: 'FB.7.1.3 — Uzay araştırmalarının yol açabileceği problemleri çözebilme',
      summaryPoints: [
        'Dünya yörüngesinde görevini tamamlamış uydular, roket yakıt tankları, fırlatma parçaları ve uydu çarpışmalarından kopan enkazlar "uzay kirliliği" oluşturur.',
        'Uzay çöpleri saatte 25 000 km’yi aşan hızlarla hareket eder; küçücük bir boya pulu veya cıvata bile aktif uydulara, uzay istasyonlarına ve astronotlara ağır zarar verebilir.',
        'Türkiye’nin aktif haberleşme uyduları Türksat 3A, 4A, 4B, 5A, 5B ve yerli Türksat 6A; aktif gözlem uyduları Göktürk-1, Göktürk-2 ve İMECE’dir (BİLSAT, RASAT, Türksat 1B/1C/2A görevini tamamlamıştır).',
        'Uzay kirliliğini azaltma çözümleri: görevi biten uyduları Dünya atmosferine yönlendirip sürtünmeyle yakmak, çok uzaktakileri "mezarlık yörünge"ye çekmek, yeniden kullanılabilir roketler üretmek.',
        'Yeni nesil temizleme projeleri arasında robotik kollu toplayıcı uydular, dev ağ/zıpkın sistemleri ve enkazı yörüngeden saptıran lazer teknolojileri yer alır.'
      ],
      keyTerms: [
        {
          term: 'Uzay Kirliliği',
          definition: 'Dünya çevresindeki yörüngelerde dolaşan, işlevini yitirmiş insan yapımı uydu, roket parçası ve enkazların oluşturduğu kirliliktir.'
        },
        {
          term: 'Mezarlık Yörünge',
          definition: 'Görevini tamamlamış yüksek irtifa uydularının aktif uydularla çarpışmaması için gönderildiği güvenli uzak yörüngedir.'
        },
        {
          term: 'Aktif Türk Uyduları',
          definition: 'Haberleşmede Türksat 3A, 4A, 4B, 5A, 5B, 6A; gözlemde Göktürk-1, Göktürk-2 ve İMECE aktif görevdedir.'
        },
        {
          term: 'Yeniden Kullanılabilir Roket',
          definition: 'Fırlatma sonrası uzayda enkaz bırakmak yerine Dünya’ya kontrollü inerek tekrar kullanılabilen roket sistemidir.'
        }
      ],
      examTips: [
        'Hocanın Favori Tuzağı! "Gök taşları (meteorlar) ve kuyruklu yıldızlar uzay kirliliği oluşturur" ifadesi YANLIŞTIR! Uzay kirliliği yalnızca İNSAN YAPIMI atıklardan kaynaklanır.',
        'Açık uçlu MEB sorularında "Çözüm önerisi yazınız" dendiğinde sadece "çöpleri toplayalım" deme; "görevi biten uyduları atmosfere indirip yakmak" veya "yeniden kullanılabilir roket üretmek" gibi somut bilimsel öneriler yaz!',
        'Aktif vs pasif Türk uyduları sorulursa: RASAT ve BİLSAT görevini tamamladı; İMECE ve Türksat 6A aktif gururlarımız!'
      ],
      workedExamples: [
        {
          question:
            'Alçak Dünya yörüngesinde görev yapan bir gözlem uydusu, ömrü bitmiş eski bir roket parçasıyla çarpışarak yüzlerce parçaya ayrılmıştır. Bu olayın yol açabileceği iki problemi ve benzer olayları önlemek için alınabilecek iki tedbiri yazınız.',
          solution:
            'Yol açabileceği problemler:\n1) Ortaya çıkan yüksek hızlı parçalar diğer aktif haberleşme/gözlem uydularına ve Uluslararası Uzay İstasyonu’na çarpıp hasar verebilir (zincirleme çarpışma riski).\n2) Yeni uydu fırlatmalarının güvenliği azalır ve görev maliyetleri artar.\nAlınabilecek tedbirler:\n1) Yeni uydulara görevi bitince kendi kendini atmosfere indirip yakacak yakıt/itki sistemi eklenmelidir.\n2) Yeniden kullanılabilir roketler tercih edilerek yörüngeye gereksiz parça bırakılmamalıdır.',
          tip: 'MEB açık uçlu puanlamasında her problem ve çözüm için ayrı madde başı kullanmak tam puanı garantiler.'
        },
        {
          question:
            'Aşağıdaki ifadelerden hangileri uzay kirliliğine neden olur? Nedenini açıklayınız:\nI. Görev ömrünü tamamlayıp yörüngede bırakılan yapay uydular\nII. Mars ile Jüpiter arasındaki asteroitler\nIII. Fırlatma sırasında roketlerden ayrılan boş yakıt tankları',
          solution:
            'Cevap: I ve III uzay kirliliğine neden olur; II neden olmaz.\nAçıklama: Uzay kirliliği insan yapımı atıklardan kaynaklanır. Ömrünü tamamlamış uydular (I) ve roket yakıt tankları (III) insan yapımı enkazdır. Asteroitler (II) ise doğal gök cisimleridir, uzay kirliliği sayılmaz.',
          tip: 'Doğal gök cisimleri (asteroit, meteor, toz bulutu) = Kirlilik DEĞİL; insan yapımı enkaz = Uzay Kirliliği!'
        }
      ],
      flashcards: [
        {
          id: 'fen-fc-1',
          front: 'Uzay kirliliğine sebep olan 3 temel insan yapımı atık nedir?',
          back: '1) Ömrünü tamamlamış uydular, 2) Roketlerin yakıt tankları/parçaları, 3) Uydu çarpışma enkazları.',
          tag: 'Uzay Çağı'
        },
        {
          id: 'fen-fc-2',
          front: 'Meteorlar ve asteroitler uzay kirliliği sayılır mı?',
          back: 'Hayır! Uzay kirliliği sadece insan yapımı araç ve parçalardan oluşur; meteorlar doğal gök cisimleridir.',
          tag: 'Sınav Tuzağı'
        },
        {
          id: 'fen-fc-3',
          front: 'Görevini tamamlayan uyduların kirlilik oluşturmaması için uygulanan 2 yöntem nedir?',
          back: 'Alçak yörüngedekileri atmosfere sokup sürtünmeyle yakmak; yüksek yörüngedekileri mezarlık yörüngeye taşımak.',
          tag: 'Çözüm Önerisi'
        },
        {
          id: 'fen-fc-4',
          front: 'Türkiye’nin aktif gözlem uyduları hangileridir?',
          back: 'Göktürk-1, Göktürk-2 ve yerli yüksek çözünürlüklü uydumuz İMECE.',
          tag: 'Türk Uyduları'
        }
      ]
    },
    {
      id: 'fen-fiziksel-is',
      unitNumber: 2,
      unitTitle: '2. Ünite: Kuvvet ve Enerjiyi Keşfedelim',
      title: 'Fiziksel Anlamda İş ve Bağlı Olduğu Faktörler',
      emoji: '💪',
      examWeight: 'Yüksek',
      mebKazanimi: 'FB.7.2.1 — Fiziksel anlamda yapılan işin bağlı olduğu faktörlere ilişkin bilimsel çıkarım yapabilme',
      summaryPoints: [
        'Günlük hayatta yorulmak her zaman fiziksel anlamda iş yaptığın anlamına gelmez! (Örneğin saatlerce ders çalışmak veya duvarı itip yorulmak fiziksel iş DEĞİLDİR.)',
        'Fiziksel anlamda iş yapılmasının 2 zorunlu şartı vardır: 1) Cisme bir kuvvet uygulanmalı, 2) Cisim uygulanan kuvvetle AYNI DOĞRULTUDA yer değiştirmelidir!',
        'Kuvvet ile hareket doğrultusu birbirine dikse fiziksel iş SIFIRDIR! (Örnek: Elindeki/sırtındaki çantayla düz yolda yürürken kuvvet yukarı, hareket yataydır → iş = 0!)',
        'Yapılan işin büyüklüğü, uygulanan kuvvet (F) ve kuvvet doğrultusunda alınan yol (x) ile doğru orantılıdır: İş (W) = Kuvvet (F) × Yol (x).',
        'Kuvvet birimi Newton (N), yol birimi metre (m), iş ve enerji birimi ise Joule (J)’dür (1 N × 1 m = 1 J).'
      ],
      keyTerms: [
        {
          term: 'Fiziksel Anlamda İş (W)',
          definition: 'Bir cisme kuvvet uygulanarak cismin o kuvvet doğrultusunda yer değiştirmesidir (W = F × x).'
        },
        {
          term: 'Joule (J)',
          definition: '1 Newton’luk kuvvetin bir cismi kendi doğrultusunda 1 metre hareket ettirdiğinde yaptığı iş (ve enerji) birimidir.'
        },
        {
          term: 'Aynı Doğrultu Şartı',
          definition: 'Kuvvet ve hareket yatay-yatay ya da düşey-düşey olmalıdır; birbirine dikse (ör. yukarı tutup yatay yürümek) iş yapılmaz.'
        },
        {
          term: 'Bağımsız / Bağımlı Değişken',
          definition: 'İş deneylerinde bizim değiştirdiğimiz (ör. kuvvet) bağımsız, bunun sonucunda değişen (yapılan iş) bağımlı değişkendir.'
        }
      ],
      examTips: [
        'Hocanın Favori Tuzağı! "Sırtında 10 kg çantayla düz yolda yürüyen öğrenci iş yapar mı?" → HAYIR! Ama aynı öğrenci MERDİVEN ÇIKARSA kuvvet de yukarı, hareket de yukarı olduğu için EVET, iş yapar!',
        'Kuvvetin etkisini test eden bir deneyde iki düzenek seçerken: YOL AYNI, KUVVET FARKLI olmalı! Yolun etkisini test ederken: KUVVET AYNI, YOL FARKLI olmalı!',
        'Bir cisim üzerinde fiziksel anlamda iş yapıldığında o cismin enerjisi mutlaka artar (veya değişir) — iş, enerji aktarımıdır!'
      ],
      workedExamples: [
        {
          question:
            'Aşağıdaki olayların hangilerinde fiziksel anlamda iş yapılmıştır? Gerekçesiyle belirtiniz:\n1. Yerdeki koliyi kaldırıp masanın üstüne koyan kurye\n2. Elinde poşetle düz kaldırımda yürüyen kişi\n3. Alışveriş arabasını market koridorunda ileri doğru iten baba\n4. Ağır bir dolabı tüm gücüyle iten ama kımıldatamayan çocuk',
          solution:
            '• 1. Olay (EVET): Kuvvet yukarı doğru, hareket de yukarı doğrudur (aynı doğrultu → iş yapılır).\n• 2. Olay (HAYIR): Poşete yukarı doğru kuvvet uygulanır ama hareket yataydır (kuvvet harekete dik → iş yapılmaz).\n• 3. Olay (EVET): Kuvvet yatay ileri, hareket de yatay ileridir (aynı doğrultu → iş yapılır).\n• 4. Olay (HAYIR): Dolap hareket etmediği (yol = 0) için fiziksel anlamda iş yapılmaz.',
          tip: 'Her durumda kendine iki soru sor: "Hareket var mı?" ve "Kuvvet ile hareket aynı doğrultuda mı?" İkisi de EVET ise iş vardır!'
        },
        {
          question:
            'Sürtünmesiz yatay zeminde K kutusu 20 N’luk yatay kuvvetle 4 m, L kutusu ise 15 N’luk yatay kuvvetle 6 m çekiliyor. Hangi kutuda daha fazla fiziksel iş yapılmıştır? Kaç Joule fark vardır?',
          solution:
            '1. Adım: K kutusunda yapılan iş: W_K = F × x = 20 N × 4 m = 80 J.\n2. Adım: L kutusunda yapılan iş: W_L = F × x = 15 N × 6 m = 90 J.\n3. Adım: Karşılaştırma: 90 J > 80 J olduğundan L kutusunda 90 − 80 = 10 J daha fazla iş yapılmıştır.',
          tip: 'Kuvvet daha küçük olsa bile alınan yol daha büyük olduğundan L’de daha fazla iş çıktı; sadece kuvvete bakıp karar verme!'
        }
      ],
      flashcards: [
        {
          id: 'fen-fc-5',
          front: 'Fiziksel anlamda iş yapılabilmesi için gereken 2 şart nedir?',
          back: '1) Cisme kuvvet uygulanmalı, 2) Cisim uygulanan kuvvet doğrultusunda yer değiştirmelidir.',
          tag: 'Fiziksel İş'
        },
        {
          id: 'fen-fc-6',
          front: 'Sırtında çantayla düz yolda yürümek vs merdiven çıkmak: hangisinde fiziksel iş yapılır?',
          back: 'Düz yolda iş YAPILMAZ (kuvvet düşey, yol yatay). Merdiven çıkarken iş YAPILIR (ikisi de düşey bileşenli).',
          tag: 'Klasik Tuzak'
        },
        {
          id: 'fen-fc-7',
          front: 'Fiziksel işin birimi nedir ve nasıl hesaplanır?',
          back: 'Birimi Joule (J)’dür. İş (W) = Kuvvet (N) × Yer Değiştirme (m).',
          tag: 'Formül'
        },
        {
          id: 'fen-fc-8',
          front: 'Bir cisme 30 N kuvvet uygulanmasına rağmen cisim hareket etmiyorsa yapılan iş kaç Joule’dür?',
          back: '0 Joule! Çünkü yer değiştirme (x = 0) yoktur.',
          tag: 'Fiziksel İş'
        }
      ]
    },
    {
      id: 'fen-kinetik-potansiyel',
      unitNumber: 2,
      unitTitle: '2. Ünite: Kuvvet ve Enerjiyi Keşfedelim',
      title: 'Kinetik Enerji ve Potansiyel Enerji',
      emoji: '⚡',
      examWeight: 'Çok Yüksek',
      mebKazanimi: 'FB.7.2.2 — Enerji çeşitlerinden kinetik ve potansiyel enerjiyi karşılaştırabilme',
      summaryPoints: [
        'Enerji, "iş yapabilme yeteneği"dir ve birimi Joule (J)’dür. Mekanik enerji iki ana çeşide ayrılır: Kinetik Enerji ve Potansiyel Enerji.',
        'Kinetik Enerji (Hareket Enerjisi): Hareket hâlindeki tüm cisimler kinetik enerjiye sahiptir. İki şeye bağlıdır: Kütle ve Sürat (ikisiyle de doğru orantılıdır!).',
        'Çekim Potansiyel Enerjisi: Belirli bir yükseklikte bulunan cisimlerin konumlarından dolayı sahip olduğu enerjidir. Ağırlık (kütle) ve Yüksekliğe bağlıdır.',
        'Esneklik Potansiyel Enerjisi: Yay, paket lastiği, ok yayı, trambolin gibi esnek cisimlerin sıkıştırılması veya gerilmesiyle depolanan enerjidir; sıkışma/gerilme miktarına, yayın kalınlığına ve cinsine bağlıdır.',
        'Benzerlik ve Fark: Hem kinetik hem potansiyel enerji iş yapabilir, birimi Joule’dür ve birbirine dönüşebilir. Farkları: Kinetik hareketten, potansiyel konum veya esneklikten kaynaklanır!'
      ],
      keyTerms: [
        {
          term: 'Kinetik Enerji',
          definition: 'Hareket eden cisimlerin kütle ve süratlerine bağlı olarak sahip oldukları hareket enerjisidir.'
        },
        {
          term: 'Çekim Potansiyel Enerjisi',
          definition: 'Cisimlerin yerden yüksekliğine ve ağırlığına (kütlesine) bağlı olarak sahip olduğu konum enerjisidir.'
        },
        {
          term: 'Esneklik Potansiyel Enerjisi',
          definition: 'Esnek cisimlerin şekli değiştirildiğinde (sıkıştırıldığında veya gerildiğinde) depolanan enerjidir.'
        },
        {
          term: 'Kontrollü Deney',
          definition: 'Bir faktörün etkisini ölçmek için yalnızca o değişkenin değiştirilip diğer tüm şartların sabit tutulduğu bilimsel deneydir.'
        }
      ],
      examTips: [
        'Hocanın Favori Tuzağı! "Havada uçan bir kuşun sadece kinetik enerjisi vardır" → YANLIŞ! Kuş hem hareket ettiği için KİNETİK hem yerden yüksekte olduğu için ÇEKİM POTANSİYEL enerjisine sahiptir!',
        'Kodlama: "Ki-Kü-Sü" (Kinetik = Kütle + Sürat), "Çe-A-Yü" (Çekim Potansiyel = Ağırlık + Yükseklik). Bu iki kodlamayla değişkenleri asla karıştırmazsın!',
        'Birim hacimdeki kum havuzuna bırakılan bilyenin oluşturduğu çukurun derinliği, bilyenin başlangıçtaki çekim potansiyel enerjisinin göstergesidir.'
      ],
      workedExamples: [
        {
          question:
            'Bir öğrenci özdeş kum havuzuna üç bilye bırakıyor:\n• 1. Deney: 2 kg bilye, 3 m yükseklikten\n• 2. Deney: 4 kg bilye, 3 m yükseklikten\n• 3. Deney: 4 kg bilye, 5 m yükseklikten\nÇekim potansiyel enerjisinin yüksekliğe bağlı olduğunu kanıtlamak için hangi iki deneyi seçmelidir? En derin iz hangisinde oluşur?',
          solution:
            '1. Adım: Yüksekliğin etkisini gözlemlemek için yükseklik FARKLI, kütle AYNI olmalıdır. 2. ve 3. deneylerde kütleler aynı (4 kg), yükseklikler farklıdır (3 m ve 5 m). O hâlde 2 ve 3 seçilmelidir.\n2. Adım: En derin iz, hem kütlesi hem yüksekliği en büyük olan 3. deneyde (4 kg, 5 m) oluşur.',
          tip: 'Hangi değişkeni test etmek istiyorsan SADECE o değişken farklı olacak; geri kalan her şey tıpatıp aynı!'
        },
        {
          question:
            'Aynı otoyolda 80 km/sa sabit süratle giden 1200 kg’lık otomobil ile 5000 kg’lık kamyonun kinetik enerjilerini karşılaştırınız. Bu iki aracın fren mesafesi neden farklı olur?',
          solution:
            '1. Adım: Süratleri eşit (80 km/sa) ancak kamyonun kütlesi otomobilden çok daha büyük olduğu için kamyonun kinetik enerjisi otomobilinkinden fazladır.\n2. Adım: Kamyonun sahip olduğu kinetik enerji daha fazla olduğundan, onu durdurmak için daha büyük sürtünme işi gerekir ve fren mesafesi daha uzun olur.',
          tip: 'Kinetik enerji sorularında sürat eşitse kütleye, kütle eşitse sürate bak!'
        }
      ],
      flashcards: [
        {
          id: 'fen-fc-9',
          front: 'Kinetik enerji hangi iki büyüklüğe bağlıdır?',
          back: 'Cismin kütlesine ve süratine (her ikisiyle de doğru orantılıdır).',
          tag: 'Kinetik Enerji'
        },
        {
          id: 'fen-fc-10',
          front: 'Çekim potansiyel enerjisi hangi iki büyüklüğe bağlıdır?',
          back: 'Cismin ağırlığına (kütlesine) ve yerden yüksekliğine.',
          tag: 'Potansiyel Enerji'
        },
        {
          id: 'fen-fc-11',
          front: 'Gerilmiş bir ok yayında hangi enerji türü depolanır?',
          back: 'Esneklik potansiyel enerjisi! Ok bırakıldığında bu enerji kinetik enerjiye dönüşür.',
          tag: 'Esneklik PE'
        },
        {
          id: 'fen-fc-12',
          front: 'Kinetik enerji ile potansiyel enerjinin 2 ortak özelliği nedir?',
          back: '1) İkisinin de birimi Joule (J)’dür ve iş yapabilirler. 2) Uygun sistemlerde birbirlerine dönüşebilirler.',
          tag: 'Karşılaştırma'
        }
      ]
    },
    {
      id: 'fen-enerji-donusumleri',
      unitNumber: 2,
      unitTitle: '2. Ünite: Kuvvet ve Enerjiyi Keşfedelim',
      title: 'Enerji Dönüşümleri ve Enerjinin Korunumu',
      emoji: '🎢',
      examWeight: 'Çok Yüksek',
      mebKazanimi: 'FB.7.2.3 — Enerji dönüşümünden hareketle enerjinin korunduğuna tümevarımsal akıl yürütebilme',
      summaryPoints: [
        'MEB 1. Dönem 2. Yazılı’nın YILDIZ KONUSU! Tüm 5 senaryoda 1 veya 2 açık uçlu soru kesin olarak bu kazanımdan gelir.',
        'Enerjinin Korunumu Kanunu: Enerji yoktan var edilemez, var olan enerji de yok edilemez; yalnızca bir türden başka bir türe dönüşür!',
        'Sürtünmesiz bir kaydırakta, lunapark treninde veya salıncakta: En yüksek noktada Çekim PE maksimum, KE minimum (0); en alt noktada Çekim PE minimum (0), KE maksimumdur. Her noktada PE + KE = Sabit (Toplam Enerji)!',
        'Yukarı fırlatılan bir top yükselirken yavaşlar (KE → Çekim PE); en tepede anlık durur (KE = 0, PE max); aşağı inerken hızlanır (Çekim PE → KE).',
        'Gerçek hayatta sürtünme kuvveti (yüzey sürtünmesi, hava ve su direnci) hareket eden cismin kinetik enerjisinin bir kısmını ISI ENERJİSİNE dönüştürür. Toplam enerji yine korunur (Başlangıç Enerjisi = Kalan Mekanik + Isı)!'
      ],
      keyTerms: [
        {
          term: 'Enerjinin Korunumu',
          definition: 'Kapalı bir sistemde enerjinin yok olmayıp tür değiştirerek toplam miktarının sabit kalması ilkesidir.'
        },
        {
          term: 'Sürtünme ve Isı Dönüşümü',
          definition: 'Sürtünme kuvvetinin etkisiyle kinetik enerjinin bir kısmının ısı (ve bazen ses) enerjisine dönüşmesidir.'
        },
        {
          term: 'Hava ve Su Direnci',
          definition: 'Hava ve su ortamlarında hareket eden cisimlere hareket yönünün tersine etki eden sürtünme kuvvetidir.'
        },
        {
          term: 'Mekanik Enerji',
          definition: 'Bir cismin sahip olduğu kinetik enerji ile potansiyel enerjinin toplamıdır (ME = KE + PE).'
        }
      ],
      examTips: [
        'Hocanın Favori Tuzağı! "Sürtünmeli yüzeyde araba durduğunda enerjisi yok olur" → KESİNLİKLE YANLIŞ! Enerji yok olmaz, tamamen ISI enerjisine dönüşür!',
        'Uçakların sivri burunlu, yarış bisikletçilerinin damla kasklı ve balıkların kaygan gövdeli olması direnci AZALTIR; paraşütün geniş yüzeyi ise hava direncini ARTIRARAK güvenli iniş sağlar.',
        'Sürtünmesiz ray/salıncak sorularında hemen en üstteki toplam enerjiyi bul (ör. 150 J). Diğer tüm noktalarda "KE + PE = 150 J" denkleminden eksik olanı tek çıkarmayla bul!'
      ],
      workedExamples: [
        {
          question:
            'Sürtünmesiz bir kaydırağın en üstündeki A noktasından serbest bırakılan çocuğun çekim potansiyel enerjisi 120 J, kinetik enerjisi 0 J’dür. Çocuk yolun ortasındaki B noktasında 50 J çekim potansiyel enerjisine sahiptir ve en alt C noktasında zemine (h = 0) ulaşmaktadır.\nB ve C noktalarındaki kinetik ve toplam enerji değerlerini bulunuz.',
          solution:
            '1. Adım: Sürtünmesiz ortamda toplam enerji her noktada 120 + 0 = 120 J olarak korunur.\n2. Adım (B noktası): PE = 50 J ise KE = 120 − 50 = 70 J; Toplam Enerji = 120 J.\n3. Adım (C noktası): Zemin olduğu için PE = 0 J; tüm enerji kinetiğe dönüştüğünden KE = 120 J; Toplam Enerji = 120 J.',
          tip: 'Toplam enerjiyi başa yaz: 120 J! Hangi noktada ne kadar PE varsa 120’den çıkar, KE’yi bul.'
        },
        {
          question:
            'Sürtünmeli yatay bir yolda 100 J kinetik enerjiyle fırlatılan oyuncak araba bir süre sonra yavaşlayıp duruyor. Bu olayda enerjinin korunumu ilkesi bozulmuş mudur? Açıklayınız.',
          solution:
            'Hayır, enerjinin korunumu ilkesi bozulmamıştır.\nAçıklama: Oyuncak araba ile zemin arasındaki sürtünme kuvveti nedeniyle arabanın sahip olduğu 100 J kinetik enerjinin tamamı ısı enerjisine dönüşmüştür (tekerlekler ve zemin hafifçe ısınır). Enerji yok olmamış, sadece şekil değiştirmiştir.',
          tip: 'Yazılıda mutlaka "enerji yok olmaz, sürtünme nedeniyle ısı enerjisine dönüşür" cümlesini kur!'
        }
      ],
      flashcards: [
        {
          id: 'fen-fc-13',
          front: 'Yukarı doğru dik fırlatılan bir top yükselirken hangi enerji dönüşümü gerçekleşir?',
          back: 'Kinetik enerji azalarak Çekim Potansiyel Enerjisine dönüşür (en tepede anlık KE = 0 olur).',
          tag: 'Enerji Dönüşümü'
        },
        {
          id: 'fen-fc-14',
          front: 'Sürtünmeli bir yolda kayan kızak durduğunda kinetik enerjisine ne olur?',
          back: 'Yok olmaz; sürtünme kuvveti nedeniyle ısı enerjisine dönüşür. Toplam enerji yine korunur.',
          tag: 'Enerjinin Korunumu'
        },
        {
          id: 'fen-fc-15',
          front: 'Sürtünmesiz bir salıncakta kinetik enerji nerede en büyük, potansiyel enerji nerede en büyüktür?',
          back: 'En alt (orta) noktada Kinetik Enerji en büyük; en uç (yüksek) noktalarda Çekim Potansiyel Enerjisi en büyüktür.',
          tag: 'Salıncak Modeli'
        },
        {
          id: 'fen-fc-16',
          front: 'Paraşüt ile yarış uçağı burun tasarımının hava direnci açısından farkı nedir?',
          back: 'Paraşüt geniş yüzeyiyle hava direncini ARTIRIR (yavaşlatır); uçak sivri burnuyla hava direncini AZALTIR (hızlandırır).',
          tag: 'Hava Direnci'
        }
      ]
    },
    {
      id: 'fen-sindirim',
      unitNumber: 3,
      unitTitle: '3. Ünite: Vücudumuzdaki Sistemler',
      title: 'Sindirim Sistemi: Organlar ve Sindirim Türleri',
      emoji: '🍎',
      examWeight: 'Çok Yüksek',
      mebKazanimi: 'FB.7.3.1 — Sindirim sistemini oluşturan yapı ve organların görevlerini model üzerinde gözlemleyebilme',
      summaryPoints: [
        'Sindirim, büyük besin moleküllerinin kana geçebilecek kadar küçük yapı taşlarına ayrılmasıdır. İki türü vardır: Fiziksel (mekanik — dişler, mide kasları, safra ile parçalama) ve Kimyasal (enzimler ve su ile yapı taşlarına ayırma).',
        'Sindirim kanalı sırası: Ağız → Yutak → Yemek Borusu → Mide → İnce Bağırsak → Kalın Bağırsak → Anüs. (Yutak, yemek borusu ve kalın bağırsakta SİNDİRİM OLMAZ!)',
        'Kimyasal sindirim tablosu (EZBERLE!): Karbonhidratlar AĞIZDA başlar, ince bağırsakta biter; Proteinler MİDEDE başlar, ince bağırsakta biter; Yağlar İNCE BAĞIRSAKTA başlar ve yine orada biter!',
        'İnce bağırsak sindirimin tamamlandığı ve "villus" adı verilen parmaksı çıkıntılarla besinlerin kana emildiği organdır. Kalın bağırsakta ise su, mineral ve bazı vitaminlerin emilimi yapılır.',
        'Yardımcı organlar: KARACİĞER "safra" üretir (enzim değildir, yağların FİZİKSEL sindirimini yapar!). PANKREAS "pankreas öz suyu" salgılar (karbonhidrat, protein ve yağların KİMYASAL sindirimini yapan enzimler içerir!).'
      ],
      keyTerms: [
        {
          term: 'Fiziksel (Mekanik) Sindirim',
          definition: 'Besinlerin enzim kullanılmadan çiğneme, kas hareketi veya safra ile küçük parçalara ayrılmasıdır; kimyasal sindirimi kolaylaştırır.'
        },
        {
          term: 'Kimyasal Sindirim',
          definition: 'Besinlerin su ve enzimler yardımıyla hücre zarından geçebilecek yapı taşlarına parçalanmasıdır.'
        },
        {
          term: 'Villus',
          definition: 'İnce bağırsağın iç yüzeyinde bulunan, emilim yüzeyini artırarak sindirilmiş besinlerin kana geçişini sağlayan çıkıntılardır.'
        },
        {
          term: 'Safra ve Pankreas Öz Suyu',
          definition: 'Karaciğerin ürettiği safra yağları fiziksel sindirir; pankreas öz suyu ise üç besin grubunu kimyasal sindirir.'
        }
      ],
      examTips: [
        'Hocanın 1 Numaralı Tuzağı! "Karaciğerin ürettiği safra, yağların kimyasal sindirimini yapar" → YANLIŞ! Safra enzim içermez, yağların FİZİKSEL (mekanik) sindirimini yapar!',
        'Kodlama: "Ka-A, Pro-Mi, Ya-İn" → Karbonhidrat Ağızda, Protein Midede, Yağ İnce bağırsakta kimyasal sindirime başlar; HEPSİ ince bağırsakta biter!',
        'Su, mineral ve vitaminler zaten çok küçük moleküller oldukları için HİÇ SİNDİRİLMEDEN doğrudan kana geçerler!'
      ],
      workedExamples: [
        {
          question:
            'Kahvaltıda tereyağlı (yağ), peynirli (protein) ve ekmekli (karbonhidrat) tost yiyen bir öğrencinin yediği bu üç besin grubunun kimyasal sindiriminin başladığı ve bittiği organları yazınız.',
          solution:
            '• Ekmek (Karbonhidrat): Ağızda tükürük enzimleriyle başlar, ince bağırsakta biter.\n• Peynir (Protein): Midede mide öz suyuyla başlar, ince bağırsakta biter.\n• Tereyağı (Yağ): İnce bağırsakta (pankreas öz suyuyla) başlar ve yine ince bağırsakta biter.',
          tip: 'Hangi besin olursa olsun kimyasal sindirimin BİTİŞ noktası daima İNCE BAĞIRSAK’tır!'
        },
        {
          question:
            'Sindirim sisteminde görevli olan yutak, yemek borusu ve kalın bağırsağın ortak özelliği nedir? Kalın bağırsağın vücudumuzdaki temel görevini yazınız.',
          solution:
            '• Ortak özellikleri: Bu üç yapının hiçbirinde fiziksel veya kimyasal sindirim GERÇEKLEŞMEZ.\n• Kalın bağırsağın görevi: Besin atıkları içinde kalan su, mineral ve bazı vitaminlerin kana emilimini gerçekleştirmek ve kalan posayı anüse iletmektir.',
          tip: 'Kalın bağırsakta sindirim yoktur ama SU ve MİNERAL EMİLİMİ vardır — ikisini birbirinden ayır!'
        }
      ],
      flashcards: [
        {
          id: 'fen-fc-17',
          front: 'Karbonhidrat, protein ve yağların kimyasal sindirimi hangi organlarda başlar?',
          back: 'Karbonhidrat: Ağız, Protein: Mide, Yağ: İnce bağırsak. (Hepsi ince bağırsakta biter!)',
          tag: 'Sindirim Tablosu'
        },
        {
          id: 'fen-fc-18',
          front: 'Karaciğerin ürettiği safra sıvısı hangi besinin hangi tür sindirimini yapar?',
          back: 'Yağların FİZİKSEL (mekanik) sindirimini yapar; enzim içermez!',
          tag: 'Hoca Tuzağı'
        },
        {
          id: 'fen-fc-19',
          front: 'Hangi besin içerikleri hiç sindirilmeden doğrudan kana geçebilir?',
          back: 'Su, mineraller ve vitaminler (zaten çok küçük yapılıdırlar).',
          tag: 'Temel Bilgi'
        },
        {
          id: 'fen-fc-20',
          front: 'İnce bağırsakta bulunan villusların görevi nedir?',
          back: 'İnce bağırsağın iç yüzey alanını artırarak sindirilmiş besinlerin kana hızla emilmesini sağlar.',
          tag: 'Organ Görevi'
        }
      ]
    },
    {
      id: 'fen-dolasim-solunum',
      unitNumber: 3,
      unitTitle: '3. Ünite: Vücudumuzdaki Sistemler',
      title: 'Dolaşım Sistemi, Kan Bağışı ve Solunum Sistemi',
      emoji: '🫀',
      examWeight: 'Çok Yüksek',
      mebKazanimi: 'FB.7.3.3, FB.7.3.4, FB.7.3.6 — Dolaşım ve solunum sistemleri ile kan bağışının toplumsal önemi',
      summaryPoints: [
        'Dolaşım sistemi Kalp, Damarlar (Atardamar, Toplardamar, Kılcal damar) ve Kandan oluşur. Kalp 4 odacıklıdır: üstte 2 kulakçık, altta 2 karıncık. Sol tarafta oksijence zengin (temiz), sağ tarafta oksijence fakir (kirli) kan bulunur.',
        'Küçük Kan Dolaşımı: Sağ Karıncık → Akciğerler → Sol Kulakçık (Amaç: kirli kanı akciğerde oksijence zenginleştirmek). Büyük Kan Dolaşımı: Sol Karıncık → Tüm Vücut → Sağ Kulakçık (Amaç: hücrelere O₂ ve besin taşımak, CO₂’yi toplamak).',
        'Kanın hücreleri: Alyuvar (O₂ ve CO₂ taşır, kana kırmızı rengi verir), Akyuvar (mikroplarla savaşır, bağışıklık sağlar), Kan pulcukları (yaralanmada kanı pıhtılaştırır). Kan bağışı (Kızılay, 18–65 yaş, ≥50 kg sağlıklı bireyler) toplumsal dayanışmayı güçlendirir ve hayat kurtarır!',
        'Solunum sistemi yolu: Burun (havayı ısıtır, nemlendirir, temizler) → Yutak → Gırtlak → Soluk Borusu → Bronş → Bronşçuk → Akciğerler ve ALVEOLLER (kılcal damarlarla O₂–CO₂ gaz alışverişinin yapıldığı hava kesecikleri).',
        'Soluk Alma: Diyafram kasılır ve düzleşir, kaburga kasları kasılır, göğüs hacmi artar, iç basınç azalır, hava akciğerlere dolar. Soluk Verme: Diyafram gevşer ve kubbeleşir, göğüs hacmi azalır, iç basınç artar, hava dışarı çıkar!'
      ],
      keyTerms: [
        {
          term: 'Küçük ve Büyük Kan Dolaşımı',
          definition: 'Küçük dolaşım kalp–akciğer arasında kanı temizler; büyük dolaşım kalp–vücut arasında besin ve oksijen dağıtır.'
        },
        {
          term: 'Alyuvar / Akyuvar / Kan Pulcukları',
          definition: 'Sırasıyla gaz taşıyan, mikroplarla savaşan ve kanın pıhtılaşmasını sağlayan kan hücreleridir.'
        },
        {
          term: 'Alveol',
          definition: 'Akciğerlerin içinde bulunan, etrafı kılcal damarlarla sarılı, oksijen ve karbondioksit değişiminin gerçekleştiği hava kesecikleridir.'
        },
        {
          term: 'Diyafram Kası',
          definition: 'Göğüs ile karın boşluğunu ayıran, soluk alırken kasılarak düzleşen, soluk verirken gevşeyerek kubbeleşen kastır.'
        }
      ],
      examTips: [
        'Hocanın Favori Tuzağı! Akciğer ATARDAMARI kirli kan, akciğer TOPLARDAMARI temiz kan taşır! Kural şudur: Atardamar = kalpten çıkaran, Toplardamar = kalbe getiren (her atardamar temiz taşımaz!).',
        'Kodlama (Soluk Alma): "A-K-D-A" → Alırken Kasılır, Düzleşir, hacim Artar! Soluk verirken bunun tam tersi: Gevşer, Kubbeleşir, hacim Azalır!',
        'Kan gruplarında güncel kural: Herkes yalnızca KENDİ kan grubundan (A→A, B→B, AB→AB, 0→0 ve aynı Rh faktörüyle) kan alıp verir!'
      ],
      workedExamples: [
        {
          question:
            'Büyük kan dolaşımı ve küçük kan dolaşımının kalpte başladığı ve bittiği odacıkları ile temel amaçlarını karşılaştırarak yazınız.',
          solution:
            '• Küçük Kan Dolaşımı:\n  - Başlangıç: Sağ karıncık → Akciğerler → Bitiş: Sol kulakçık.\n  - Amaç: Oksijence fakir (kirli) kanı akciğerlere götürerek oksijence zenginleştirip (temizleyip) kalbe geri getirmektir.\n• Büyük Kan Dolaşımı:\n  - Başlangıç: Sol karıncık → Tüm vücut → Bitiş: Sağ kulakçık.\n  - Amaç: Temiz kanı (oksijen ve besini) tüm vücut hücrelerine ulaştırmak ve oluşan karbondioksitli kanı kalbe geri getirmektir.',
          tip: 'İki dolaşım da daima KARINCIKTAN başlar ve zıt taraftaki KULAKÇIKTA biter!'
        },
        {
          question:
            'Pet şişe, Y borusu, iki küçük balon ve şişenin altına gerilmiş esnek zar ile yapılan solunum modelinde, alttaki esnek zar aşağı doğru çekildiğinde içerideki küçük balonların şiştiği görülüyor. Bu olay vücudumuzda neyi temsil eder? Parçaların karşılıklarını yazınız.',
          solution:
            '• Esnek zar aşağı çekildiğinde gerçekleşen olay: SOLUK ALMA (diyaframın kasılıp düzleşmesi, göğüs hacminin artması, iç basıncın düşmesiyle havanın akciğerlere dolması).\n• Modeldeki karşılıklar:\n  - Y borusunun üst kısmı → Soluk borusu\n  - Y borusunun iki kolu → Bronşlar\n  - Küçük balonlar → Akciğerler\n  - Alttaki esnek zar → Diyafram kası\n  - Pet şişe → Göğüs kafesi.',
          tip: 'Bu klasik solunum modeli neredeyse her yıl MEB ve okul yazılılarında şekilli soru olarak çıkar!'
        }
      ],
      flashcards: [
        {
          id: 'fen-fc-21',
          front: 'Küçük kan dolaşımı nerede başlar, nereye gider ve nerede biter?',
          back: 'Sağ karıncıkta başlar → Akciğerlere gider (temizlenir) → Sol kulakçıkta biter.',
          tag: 'Dolaşım'
        },
        {
          id: 'fen-fc-22',
          front: 'Alyuvar, akyuvar ve kan pulcuklarının görevleri sırasıyla nedir?',
          back: 'Alyuvar: O₂–CO₂ taşır. Akyuvar: Mikroplarla savaşır. Kan pulcukları: Kanı pıhtılaştırır.',
          tag: 'Kan Hücreleri'
        },
        {
          id: 'fen-fc-23',
          front: 'Soluk alma sırasında diyafram, göğüs hacmi ve akciğer basıncı nasıl değişir?',
          back: 'Diyafram kasılır ve düzleşir, göğüs hacmi artar, akciğer içi basınç azalır ve hava içeri dolar.',
          tag: 'Solunum'
        },
        {
          id: 'fen-fc-24',
          front: 'Akciğerlerde gaz alışverişinin (O₂ ↔ CO₂) gerçekleştiği yapı hangisidir?',
          back: 'Alveoller! Etrafı kılcal damarlarla sarılı küçük hava kesecikleridir.',
          tag: 'Solunum'
        }
      ]
    }
  ],
  practiceQuestions: [
    // 8 MCQ
    {
      id: 'fen-q-1',
      topicId: 'fen-uzay-kirliligi',
      type: 'mcq',
      difficulty: 'kolay',
      prompt: 'Aşağıdakilerden hangisi uzay kirliliğine neden olan faktörlerden biri DEĞİLDİR?',
      options: [
        'Görev ömrünü tamamlamış yapay uydular',
        'Fırlatma roketlerinden ayrılan yakıt tankları',
        'Dünya atmosferi dışındaki doğal meteorlar ve asteroitler',
        'Çarpışan uydulardan kopan metal parçaları'
      ],
      correctIndex: 2,
      hint: 'Uzay kirliliği insan yapımı atıklardan mı, yoksa doğal gök cisimlerinden mi oluşur?',
      explanation:
        'Meteorlar ve asteroitler doğal gök cisimleridir; uzay kirliliği yalnızca insan yapımı uydu ve roket enkazlarından kaynaklanır.'
    },
    {
      id: 'fen-q-2',
      topicId: 'fen-fiziksel-is',
      type: 'mcq',
      difficulty: 'orta',
      prompt: 'Aşağıdaki durumların hangisinde FİZİKSEL ANLAMDA İŞ yapılmıştır?',
      options: [
        'Sırtında okul çantasıyla düz bir yolda yürüyen öğrenci',
        'Yerdeki bir koliyi yukarı kaldırıp rafa yerleştiren görevli',
        'Sabit duran ağır bir kamyonu var gücüyle iten kişi',
        'Masada oturup 2 saat boyunca matematik çalışan çocuk'
      ],
      correctIndex: 1,
      hint: 'Kuvvet ile cismin hareketi aynı doğrultuda olmalı ve cisim mutlaka yer değiştirmelidir!',
      explanation:
        'Koliyi rafa kaldırırken uygulanan kuvvet de hareket de yukarı (düşey) doğrultudadır; dolayısıyla fiziksel iş yapılır.'
    },
    {
      id: 'fen-q-3',
      topicId: 'fen-fiziksel-is',
      type: 'mcq',
      difficulty: 'kolay',
      prompt: 'Sürtünmesiz yatay zeminde bir kutu 25 N’luk yatay kuvvetle 4 m itiliyor. Yapılan fiziksel iş kaç Joule’dür?',
      options: ['29 J', '50 J', '100 J', '200 J'],
      correctIndex: 2,
      hint: 'İş (W) = Kuvvet (F) × Yer Değiştirme (x).',
      explanation: 'W = 25 N × 4 m = 100 J bulunur.'
    },
    {
      id: 'fen-q-4',
      topicId: 'fen-kinetik-potansiyel',
      type: 'mcq',
      difficulty: 'orta',
      prompt: 'Aynı yükseklikteki balkondan serbest bırakılan 2 kg’lık K topu ve 5 kg’lık L topu için aşağıdakilerden hangisi doğrudur?',
      options: [
        'K topunun çekim potansiyel enerjisi daha fazladır',
        'L topunun çekim potansiyel enerjisi daha fazladır',
        'İkisinin de çekim potansiyel enerjileri eşittir',
        'Başlangıçta ikisinin de sadece kinetik enerjisi vardır'
      ],
      correctIndex: 1,
      hint: 'Yükseklikler aynı olduğuna göre çekim potansiyel enerjisini hangi değişken belirler?',
      explanation:
        'Çekim potansiyel enerjisi ağırlık (kütle) ve yüksekliğe bağlıdır. Yükseklikleri eşit olduğundan kütlesi daha büyük olan L topunun çekim potansiyel enerjisi daha fazladır.'
    },
    {
      id: 'fen-q-5',
      topicId: 'fen-enerji-donusumleri',
      type: 'mcq',
      difficulty: 'zor',
      prompt: 'Sürtünmesiz bir rayın en üst noktasında 200 J çekim potansiyel enerjisine sahip durgun bir oyuncak araba serbest bırakılıyor. Araba bir ara noktadan geçerken çekim potansiyel enerjisi 75 J olduğuna göre bu noktadaki kinetik enerjisi kaç Joule’dür?',
      options: ['75 J', '100 J', '125 J', '200 J'],
      correctIndex: 2,
      hint: 'Sürtünmesiz ortamda PE + KE toplamı her noktada başlangıç enerjisine (200 J) eşittir.',
      explanation: 'Toplam enerji = 200 J korunur. KE = 200 − 75 = 125 J bulunur.'
    },
    {
      id: 'fen-q-6',
      topicId: 'fen-sindirim',
      type: 'mcq',
      difficulty: 'orta',
      prompt: 'Karbonhidrat, protein ve yağların kimyasal sindiriminin TAMAMLANDIĞI ve besinlerin villuslar aracılığıyla kana emildiği organ hangisidir?',
      options: ['Ağız', 'Mide', 'İnce bağırsak', 'Kalın bağırsak'],
      correctIndex: 2,
      hint: 'Villuslar hangi organda bulunur ve tüm besinlerin sindirimi nerede biter?',
      explanation:
        'Tüm besin gruplarının kimyasal sindirimi ince bağırsakta tamamlanır ve villuslar sayesinde kana emilir.'
    },
    {
      id: 'fen-q-7',
      topicId: 'fen-dolasim-solunum',
      type: 'mcq',
      difficulty: 'orta',
      prompt: 'Küçük kan dolaşımı kalbin hangi odacığından başlar ve temel amacı nedir?',
      options: [
        'Sol karıncıktan başlar; temiz kanı vücuda dağıtır',
        'Sağ karıncıktan başlar; kirli kanı akciğerde temizletir',
        'Sağ kulakçıktan başlar; besinleri bağırsaktan toplar',
        'Sol kulakçıktan başlar; kanı böbreklere taşır'
      ],
      correctIndex: 1,
      hint: 'Küçük dolaşım kalp ile akciğerler arasındadır ve kalbin kirli (sağ) tarafından çıkar.',
      explanation:
        'Küçük kan dolaşımı sağ karıncıktan başlar, oksijence fakir kanı akciğerlere göndererek oksijence zenginleştirir ve sol kulakçıkta biter.'
    },
    {
      id: 'fen-q-8',
      topicId: 'fen-dolasim-solunum',
      type: 'mcq',
      difficulty: 'zor',
      prompt: 'Soluk VERME sırasında vücudumuzda gerçekleşen olaylarla ilgili aşağıdakilerden hangisi DOĞRUDUR?',
      options: [
        'Diyafram kası kasılır ve düzleşir',
        'Göğüs boşluğunun hacmi artar',
        'Diyafram kası gevşer ve kubbeleşir, göğüs hacmi azalır',
        'Akciğer içi hava basıncı dış basınçtan düşük hâle gelir'
      ],
      correctIndex: 2,
      hint: 'Soluk alma kodlaması "A-K-D-A" idi; soluk verme bunun tam tersidir!',
      explanation:
        'Soluk verirken diyafram gevşeyip kubbeleşir, göğüs kafesi daralır (hacmi azalır), akciğer içi basınç artar ve hava dışarı itilir.'
    },
    // 4 TRUE/FALSE
    {
      id: 'fen-q-9',
      topicId: 'fen-sindirim',
      type: 'true_false',
      difficulty: 'kolay',
      prompt: 'Su, mineraller ve vitaminler sindirime uğramadan doğrudan kana geçebilir.',
      correctBool: true,
      hint: 'Bu moleküller hücre zarından geçebilecek kadar küçük müdür?',
      explanation:
        'Doğru! Su, mineral ve vitaminler zaten çok küçük yapılı olduklarından sindirilmeden kana emilirler.'
    },
    {
      id: 'fen-q-10',
      topicId: 'fen-sindirim',
      type: 'true_false',
      difficulty: 'orta',
      prompt: 'Karaciğerin ürettiği safra salgısı, yağların kimyasal sindirimini gerçekleştiren bir enzimdir.',
      correctBool: false,
      hint: 'Hocanın 1 numaralı tuzağını hatırla: Safra enzim içerir mi?',
      explanation:
        'Yanlış! Safra enzim içermez ve yağların KİMYASAL değil, FİZİKSEL (mekanik) sindirimini gerçekleştirir.'
    },
    {
      id: 'fen-q-11',
      topicId: 'fen-enerji-donusumleri',
      type: 'true_false',
      difficulty: 'kolay',
      prompt: 'Sürtünmeli bir zeminde kayıp duran bir cismin kinetik enerjisi yok olmaz, ısı enerjisine dönüşür.',
      correctBool: true,
      hint: 'Enerjinin Korunumu Kanunu ne der?',
      explanation:
        'Doğru! Enerji yoktan var olmaz, var olan enerji de yok olmaz; sürtünme etkisiyle ısı enerjisine dönüşür.'
    },
    {
      id: 'fen-q-12',
      topicId: 'fen-dolasim-solunum',
      type: 'true_false',
      difficulty: 'orta',
      prompt: 'Vücudumuzdaki tüm atardamarlar yalnızca oksijence zengin (temiz) kan taşır.',
      correctBool: false,
      hint: 'Kalpten akciğerlere kirli kan götüren damarın adını düşün!',
      explanation:
        'Yanlış! Akciğer atardamarı hariç diğer atardamarlar temiz kan taşır; akciğer atardamarı ise sağ karıncıktan akciğerlere oksijence fakir (kirli) kan taşır.'
    },
    // 4 FILL_BLANK
    {
      id: 'fen-q-13',
      topicId: 'fen-dolasim-solunum',
      type: 'fill_blank',
      difficulty: 'kolay',
      prompt: 'Akciğerlerin içinde bulunan ve kılcal damarlarla oksijen–karbondioksit gaz alışverişinin yapıldığı minik hava keseciklerine _____ denir.',
      acceptedAnswers: ['alveol', 'alveoller'],
      blankPlaceholder: 'Yapının adını yazınız',
      hint: '"A" harfi ile başlayan 6 harfli solunum yapısı.',
      explanation: 'Gaz alışverişi akciğerlerdeki alveol adı verilen hava keseciklerinde gerçekleşir.'
    },
    {
      id: 'fen-q-14',
      topicId: 'fen-fiziksel-is',
      type: 'fill_blank',
      difficulty: 'kolay',
      prompt: 'Fiziksel anlamda işin ve enerjinin uluslararası birimi _____ (J) olarak adlandırılır.',
      acceptedAnswers: ['joule', 'jul'],
      blankPlaceholder: 'Birim adını yazınız',
      hint: 'Sembolü "J" olan ünlü fizikçinin soyadı.',
      explanation: 'İş ve enerjinin birimi Joule (J)’dür (1 N·m = 1 J).'
    },
    {
      id: 'fen-q-15',
      topicId: 'fen-sindirim',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt: 'Proteinlerin kimyasal sindiriminin başladığı sindirim sistemi organı _____’dir.',
      acceptedAnswers: ['mide'],
      blankPlaceholder: 'Organ adını yazınız',
      hint: 'Kodlamamızı hatırla: Ka-A, Pro-Mi, Ya-İn!',
      explanation: 'Proteinlerin kimyasal sindirimi midede (mide öz suyu ile) başlar, ince bağırsakta biter.'
    },
    {
      id: 'fen-q-16',
      topicId: 'fen-kinetik-potansiyel',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt: 'Sıkıştırılmış bir yayda veya gerilmiş bir lastikte depolanan enerji türüne _____ potansiyel enerjisi denir.',
      acceptedAnswers: ['esneklik'],
      blankPlaceholder: 'Tek kelime yazınız',
      hint: 'Yay, lastik ve sünger gibi cisimlerin ortak özelliği nedir?',
      explanation: 'Sıkıştırılan veya gerilen esnek cisimlerde esneklik potansiyel enerjisi depolanır.'
    },
    // 4 MATCHING
    {
      id: 'fen-q-17',
      topicId: 'fen-sindirim',
      type: 'matching',
      difficulty: 'kolay',
      prompt: 'Sindirim sistemi organlarını görevleriyle doğru eşleştiriniz.',
      pairs: [
        { left: 'Ağız', right: 'Karbonhidratların kimyasal sindiriminin başladığı yer' },
        { left: 'Mide', right: 'Proteinlerin kimyasal sindiriminin başladığı yer' },
        { left: 'İnce Bağırsak', right: 'Tüm kimyasal sindirimin bittiği ve besin emiliminin yapıldığı yer' },
        { left: 'Kalın Bağırsak', right: 'Sindirim olmadan su ve minerallerin emildiği yer' }
      ],
      hint: 'Ka-A, Pro-Mi, Ya-İn kodlamasını ve kalın bağırsakta sindirim olmadığını hatırla!',
      explanation: 'Her organ sindirim yolculuğunda belirli bir görevi üstlenir.'
    },
    {
      id: 'fen-q-18',
      topicId: 'fen-dolasim-solunum',
      type: 'matching',
      difficulty: 'kolay',
      prompt: 'Kan hücrelerini ve yapılarını görevleriyle eşleştiriniz.',
      pairs: [
        { left: 'Alyuvar', right: 'Hücrelere oksijen, akciğerlere karbondioksit taşır' },
        { left: 'Akyuvar', right: 'Vücuda giren mikroplarla savaşarak bağışıklık sağlar' },
        { left: 'Kan Pulcukları', right: 'Yaralanma anında kanın pıhtılaşmasını sağlar' },
        { left: 'Kılcal Damar', right: 'Kan ile doku hücreleri arasında madde alışverişini sağlar' }
      ],
      hint: 'Al = kırmızı (O₂ taşır), Ak = beyaz (savunma askeri), Pulcuk = yara kapatıcı.',
      explanation: 'Kanın üç hücresi ve kılcal damarlar birlikte dolaşımın kesintisiz sürmesini sağlar.'
    },
    {
      id: 'fen-q-19',
      topicId: 'fen-kinetik-potansiyel',
      type: 'matching',
      difficulty: 'orta',
      prompt: 'Günlük yaşam örneklerini baskın enerji türleriyle eşleştiriniz.',
      pairs: [
        { left: 'Dalda asılı duran elma', right: 'Çekim Potansiyel Enerjisi' },
        { left: 'Düz pistte koşan atlet', right: 'Kinetik Enerji' },
        { left: 'Sıkıştırılmış tükenmez kalem yayı', right: 'Esneklik Potansiyel Enerjisi' },
        { left: 'Gökyüzünde uçan uçak', right: 'Hem Kinetik Hem Çekim Potansiyel Enerjisi' }
      ],
      hint: 'Yüksekte duran = Çekim PE; hareket eden = KE; yay/lastik = Esneklik PE.',
      explanation: 'Uçak hem yüksekte olduğu hem hareket ettiği için her iki enerjiye birden sahiptir.'
    },
    {
      id: 'fen-q-20',
      topicId: 'fen-dolasim-solunum',
      type: 'matching',
      difficulty: 'zor',
      prompt: 'Solunum sistemi organlarını temel görevleriyle eşleştiriniz.',
      pairs: [
        { left: 'Burun', right: 'Alınan havayı ısıtır, nemlendirir ve kıllarla temizler' },
        { left: 'Gırtlak', right: 'Ses tellerini barındırır ve havayı soluk borusuna iletir' },
        { left: 'Soluk Borusu', right: 'Kıkırdak halkalarla açık kalarak havayı bronşlara taşır' },
        { left: 'Alveol', right: 'Kılcal damarlarla O₂ ve CO₂ gaz alışverişini gerçekleştirir' }
      ],
      hint: 'Havanın girişten akciğer derinliklerine yolculuğunu sırayla takip et.',
      explanation: 'Solunum yolu havayı temizleyip ısıtarak gaz alışverişi için alveollere ulaştırır.'
    }
  ],
  examScenarios: [
    {
      id: 'fen-senaryo-1',
      title: 'MEB Senaryo 1 — Açık Uçlu & Klasik Yazılı',
      subtitle: 'Resmî MEB 2026–2027 Ortak Sınav Formatı (8 Açık Uçlu Soru)',
      durationMinutes: 40,
      difficulty: 'Standart MEB',
      scenarioNote:
        '2026–2027 MEB ÖDSGM 7. Sınıf Fen Bilimleri 1. Dönem 2. Yazılı Senaryo 1–4 kazanımlarına birebir uyumludur. Açıklamalarınızı neden-sonuç ilişkisi kurarak yazınız.',
      questions: [
        {
          id: 'fen-s1-q1',
          number: 1,
          points: 10,
          kazanim: 'FB.7.1.3 — Uzay araştırmalarının yol açabileceği problemler',
          format: 'open_ended',
          prompt:
            'Uzay kirliliği nedir? Uzay kirliliğine yol açan iki neden ve bu kirliliği azaltmaya yönelik iki bilimsel çözüm önerisi yazınız.',
          modelAnswer:
            'Tanım: Dünya yörüngesinde dolaşan, işlevini yitirmiş insan yapımı uydu ve roket parçalarının oluşturduğu kirliliktir.\nİki neden: 1) Ömrünü tamamlamış yapay uydular, 2) Roketlerden ayrılan boş yakıt tankları veya uydu çarpışma enkazları.\nİki çözüm önerisi: 1) Görevi biten uyduların atmosfere yönlendirilerek yakılması (veya mezarlık yörüngeye taşınması), 2) Yeniden kullanılabilir roketlerin kullanılması (veya enkaz toplayıcı uydular geliştirilmesi).',
          rubricItems: [
            { label: 'Uzay kirliliğini insan yapımı atıklar olarak doğru tanımlama', points: 2 },
            { label: 'Uzay kirliliğine yol açan iki geçerli neden yazma', points: 4 },
            { label: 'Kirliliği azaltmaya yönelik iki somut bilimsel çözüm önerme', points: 4 }
          ],
          hint: 'Doğal meteorları yazma; insan yapımı uydu/roket atıklarına odaklan!'
        },
        {
          id: 'fen-s1-q2',
          number: 2,
          points: 12,
          kazanim: 'FB.7.2.1 — Fiziksel anlamda yapılan iş',
          format: 'open_ended',
          prompt:
            'Aşağıdaki üç durumun her birinde fiziksel anlamda iş yapılıp yapılmadığını gerekçesiyle yazınız:\nI. Elindeki ağır çantayı sallamadan düz yolda yürüyen öğrenci\nII. Yerdeki kitap kutusunu kaldırıp üst rafa koyan kütüphaneci\nIII. Sabit duran beton duvarı tüm gücüyle iten sporcu',
          modelAnswer:
            'I. İş YAPILMAZ: Çantaya uygulanan kuvvet yukarı (düşey), hareket yatay doğrultudadır (kuvvet harekete diktir).\nII. İş YAPILIR: Kutuya yukarı doğru kuvvet uygulanmış ve kutu aynı doğrultuda yukarı yer değiştirmiştir.\nIII. İş YAPILMAZ: Kuvvet uygulanmasına rağmen duvar hareket etmemiştir (yer değiştirme = 0).',
          rubricItems: [
            { label: 'I. durumda iş yapılmadığını (kuvvet-yol dik) doğru gerekçelendirme', points: 4 },
            { label: 'II. durumda iş yapıldığını (kuvvet ve hareket aynı doğrultuda) doğru açıklama', points: 4 },
            { label: 'III. durumda iş yapılmadığını (yer değiştirme sıfır) doğru açıklama', points: 4 }
          ],
          hint: 'İki şartı kontrol et: 1) Hareket var mı? 2) Kuvvet ve hareket aynı doğrultuda mı?'
        },
        {
          id: 'fen-s1-q3',
          number: 3,
          points: 12,
          kazanim: 'FB.7.2.2 — Kinetik ve potansiyel enerjiyi karşılaştırma',
          format: 'open_ended',
          prompt:
            'Özdeş kum havuzlarına serbest bırakılan üç bilye şöyledir: K (2 kg, 3 m), L (4 kg, 3 m), M (4 kg, 5 m).\na) Çekim potansiyel enerjisinin KÜTLEYE bağlı olduğunu kanıtlamak için hangi iki bilye karşılaştırılmalıdır?\nb) YÜKSEKLİĞE bağlı olduğunu kanıtlamak için hangi iki bilye karşılaştırılmalıdır?\nc) Kumda en derin izi hangi bilye bırakır? Neden?',
          modelAnswer:
            'a) K ve L karşılaştırılmalıdır (yükseklikleri aynı 3 m, kütleleri farklı 2 kg ve 4 kg).\nb) L ve M karşılaştırılmalıdır (kütleleri aynı 4 kg, yükseklikleri farklı 3 m ve 5 m).\nc) En derin izi M bilyesi bırakır; çünkü hem kütlesi hem yüksekliği en büyük olduğundan çekim potansiyel enerjisi en fazladır.',
          rubricItems: [
            { label: 'Kütle için K ve L seçimini gerekçesiyle doğru yapma', points: 4 },
            { label: 'Yükseklik için L ve M seçimini gerekçesiyle doğru yapma', points: 4 },
            { label: 'M bilyesinin en derin izi bırakacağını enerji gerekçesiyle açıklama', points: 4 }
          ],
          hint: 'Kontrollü deneyde test etmek istediğin faktör farklı, diğeri sabit olmalı!'
        },
        {
          id: 'fen-s1-q4',
          number: 4,
          points: 16,
          kazanim: 'FB.7.2.3 — Enerji dönüşümleri ve enerjinin korunumu',
          format: 'open_ended',
          prompt:
            'Sürtünmesiz bir lunapark rayının en yüksek A noktasında durgun hâldeki vagonun çekim potansiyel enerjisi 180 J’dür. Serbest bırakılan vagon en alt B çukurundan (h = 0) geçip C tepesine (PE = 110 J) ulaşıyor.\na) B noktasındaki kinetik ve potansiyel enerji değerleri kaç Joule’dür?\nb) C noktasındaki kinetik enerji kaç Joule’dür?\nc) Ray sürtünmeli olsaydı C noktasındaki kinetik enerji 70 J’den az mı yoksa fazla mı olurdu? Enerjinin korunumu açısından açıklayınız.',
          modelAnswer:
            'a) Sürtünmesiz ortamda toplam enerji 180 J olarak korunur. B en alt nokta (h = 0) olduğu için PE = 0 J, KE = 180 J’dür.\nb) C noktasında PE = 110 J ise KE = 180 − 110 = 70 J bulunur.\nc) 70 J’den AZ olurdu; çünkü sürtünme kuvveti nedeniyle mekanik enerjinin bir kısmı ısı enerjisine dönüşür. Yine de toplam enerji (PE + KE + Isı = 180 J) korunur.',
          rubricItems: [
            { label: 'B noktasında PE = 0 J ve KE = 180 J değerlerini doğru bulma', points: 5 },
            { label: 'C noktasında KE = 70 J değerini doğru hesaplama', points: 5 },
            { label: 'Sürtünmeli durumda KE’nin 70 J’den az olacağını ve ısıya dönüşümle enerjinin korunduğunu açıklama', points: 6 }
          ],
          hint: 'Her noktada toplam enerji 180 J! Sürtünme varsa bir kısmı ısıya gider.'
        },
        {
          id: 'fen-s1-q5',
          number: 5,
          points: 14,
          kazanim: 'FB.7.3.1 — Sindirim sistemi organları ve görevleri',
          format: 'open_ended',
          prompt:
            'a) Karbonhidrat, protein ve yağların kimyasal sindiriminin başladığı ve bittiği organları tek tek yazınız.\nb) Karaciğerin ürettiği safra salgısının sindirimdeki görevini ve sindirim türünü açıklayınız.',
          modelAnswer:
            'a) • Karbonhidrat: Ağızda başlar, ince bağırsakta biter.\n• Protein: Midede başlar, ince bağırsakta biter.\n• Yağ: İnce bağırsakta başlar, ince bağırsakta biter.\nb) Karaciğerin ürettiği safra salgısı ince bağırsağa dökülerek büyük yağ damlalarını küçük yağ damlacıklarına ayırır. Enzim içermediği için yağların FİZİKSEL (mekanik) sindirimini sağlar.',
          rubricItems: [
            { label: 'Karbonhidratın başlangıç (ağız) ve bitiş (ince bağırsak) organlarını doğru yazma', points: 3 },
            { label: 'Proteinin başlangıç (mide) ve bitiş (ince bağırsak) organlarını doğru yazma', points: 3 },
            { label: 'Yağın başlangıç ve bitiş (ince bağırsak) organını doğru yazma', points: 3 },
            { label: 'Safranın yağların fiziksel (mekanik) sindirimini yaptığını doğru açıklama', points: 5 }
          ],
          hint: 'Kodlamayı hatırla: Ka-A, Pro-Mi, Ya-İn; safra = fiziksel sindirim!'
        },
        {
          id: 'fen-s1-q6',
          number: 6,
          points: 14,
          kazanim: 'FB.7.3.3 — Dolaşım sistemi ve kan dolaşımları',
          format: 'open_ended',
          prompt:
            'Büyük kan dolaşımı ve küçük kan dolaşımının kalpte başladığı odacığı, bittiği odacığı ve vücudumuzdaki temel amacını karşılaştırarak yazınız.',
          modelAnswer:
            '• Küçük Kan Dolaşımı: Sağ karıncıkta başlar → akciğerlere gider → sol kulakçıkta biter. Amacı kirli (oksijence fakir) kanı akciğerlerde temizleyip (oksijence zenginleştirip) kalbe geri getirmektir.\n• Büyük Kan Dolaşımı: Sol karıncıkta başlar → tüm vücut dokularına gider → sağ kulakçıkta biter. Amacı temiz kanı (O₂ ve besinleri) hücrelere ulaştırmak ve kirlenen kanı kalbe geri taşımaktır.',
          rubricItems: [
            { label: 'Küçük kan dolaşımının başlangıç (sağ karıncık), bitiş (sol kulakçık) ve amacını doğru yazma', points: 7 },
            { label: 'Büyük kan dolaşımının başlangıç (sol karıncık), bitiş (sağ kulakçık) ve amacını doğru yazma', points: 7 }
          ],
          hint: 'İkisi de karıncıktan başlar, karşı taraftaki kulakçıkta biter!'
        },
        {
          id: 'fen-s1-q7',
          number: 7,
          points: 10,
          kazanim: 'FB.7.3.4 — Kan bağışının toplumsal dayanışma açısından önemi',
          format: 'open_ended',
          prompt:
            'a) Kan bağışının toplumsal dayanışma ve insan sağlığı açısından iki önemini yazınız.\nb) Türkiye’de (Kızılay’a) kan bağışı yapabilmek için gereken temel şartlardan ikisini belirtiniz.',
          modelAnswer:
            'a) 1) Kan yapay olarak üretilemeyen tek ilaçtır; kaza, ameliyat ve hastalıklarda başka insanların hayatını kurtararak toplumsal yardımlaşma ve dayanışmayı güçlendirir.\n2) Kan veren kişide kemik iliği uyarılır, yeni ve taze kan hücreleri üretilir; ayrıca bağış öncesi sağlık taraması yapılmış olur.\nb) 18–65 yaş arasında olmak, en az 50 kg ağırlığında olmak ve bulaşıcı/kronik engelleyici bir hastalığı bulunmayan sağlıklı birey olmak.',
          rubricItems: [
            { label: 'Kan bağışının toplumsal dayanışma ve sağlık açısından iki önemini doğru açıklama', points: 6 },
            { label: 'Kan bağışı için gereken iki temel şartı (18–65 yaş, ≥50 kg, sağlıklı olmak) doğru yazma', points: 4 }
          ],
          hint: 'Kan fabrikada üretilemez; hem alanın hayatını kurtarır hem verenin kan hücrelerini yeniler.'
        },
        {
          id: 'fen-s1-q8',
          number: 8,
          points: 12,
          kazanim: 'FB.7.3.6 — Solunum sistemi yapı ve mekanizması',
          format: 'open_ended',
          prompt:
            'a) Soluk ALMA sırasında diyafram kası, göğüs boşluğunun hacmi ve akciğer içi hava basıncı nasıl değişir?\nb) Akciğerlerde bulunan alveollerin solunumdaki görevini açıklayınız.',
          modelAnswer:
            'a) Soluk alma sırasında:\n• Diyafram kası kasılır ve düzleşir.\n• Göğüs boşluğunun hacmi artar (genişler).\n• Akciğer içi hava basıncı azalır (dış basıncın altına düşer) ve hava akciğerlere dolar.\nb) Alveoller, etrafı kılcal damarlarla çevrili hava kesecikleridir; soluduğumuz havadaki oksijenin kana geçmesini, kandaki karbondioksitin ise akciğerlere geçip dışarı atılmasını (gaz alışverişini) sağlar.',
          rubricItems: [
            { label: 'Diyaframın kasılıp düzleştiğini doğru belirtme', points: 3 },
            { label: 'Göğüs boşluğu hacminin arttığını doğru belirtme', points: 3 },
            { label: 'Akciğer içi hava basıncının azaldığını doğru belirtme', points: 3 },
            { label: 'Alveollerde O₂ ve CO₂ gaz alışverişinin gerçekleştiğini doğru açıklama', points: 3 }
          ],
          hint: '"A-K-D-A" kodlamasını hatırla: Alırken Kasılır, Düzleşir, hacim Artar!'
        }
      ]
    },
    {
      id: 'fen-senaryo-2',
      title: 'MEB Senaryo 2 — Karma & Zorlayıcı Prova',
      subtitle: 'Test + D/Y + Boşluk Doldurma + Model Analizi (9 Soru)',
      durationMinutes: 40,
      difficulty: 'Zorlayıcı Prova',
      scenarioNote:
        'Çoktan seçmeli, doğru/yanlış, boşluk doldurma, deney modeli yorumlama ve çok aşamalı enerji dönüşümlerini içeren zorlayıcı karma sınav provası!',
      questions: [
        {
          id: 'fen-s2-q1',
          number: 1,
          points: 10,
          kazanim: 'FB.7.2.1 — Fiziksel iş hesaplama ve karşılaştırma',
          format: 'mcq',
          prompt:
            'Sürtünmesiz yatay yolda X kutusu 25 N’luk yatay kuvvetle 4 m, Y kutusu ise 20 N’luk yatay kuvvetle 6 m çekiliyor. Bu iki kutuda yapılan fiziksel işler arasındaki fark kaç Joule’dür?',
          options: ['10 J', '20 J', '40 J', '100 J'],
          correctIndex: 1,
          modelAnswer: 'W_X = 25 × 4 = 100 J; W_Y = 20 × 6 = 120 J. Fark = 120 − 100 = 20 J. Doğru seçenek B.',
          hint: 'İki kutu için ayrı ayrı F × x hesapla ve büyükten küçüğü çıkar.'
        },
        {
          id: 'fen-s2-q2',
          number: 2,
          points: 8,
          kazanim: 'FB.7.3.1 — Yardımcı sindirim organları',
          format: 'true_false',
          prompt:
            'Karaciğerin ürettiği safra sıvısı, yağların kimyasal sindirimini gerçekleştiren bir enzimdir.',
          correctBool: false,
          modelAnswer:
            'Yanlış. Safra enzim içermez; yağları küçük damlacıklara bölerek FİZİKSEL (mekanik) sindirim yapar.',
          hint: 'Safra kimyasal mı yoksa fiziksel sindirim mi yapar?'
        },
        {
          id: 'fen-s2-q3',
          number: 3,
          points: 10,
          kazanim: 'FB.7.3.6 — Solunum sistemi yapıları',
          format: 'fill_blank',
          prompt:
            'Akciğerlerin içinde bulunan, etrafı kılcal damarlarla çevrili ve oksijen–karbondioksit gaz alışverişinin gerçekleştiği küçük hava keseciklerine _____ denir.',
          acceptedAnswers: ['alveol', 'alveoller'],
          modelAnswer: 'Alveol (alveoller).',
          hint: 'Akciğerlerin içindeki üzüm salkımına benzeyen mikroskobik hava kesecikleri.'
        },
        {
          id: 'fen-s2-q4',
          number: 4,
          points: 10,
          kazanim: 'FB.7.2.2 — Kinetik ve potansiyel enerji karşılaştırması',
          format: 'mcq',
          prompt:
            'Aynı süratte giden 1200 kg’lık otomobil ile 4000 kg’lık kamyon ve yüksek bir dalda asılı duran elma için aşağıdakilerden hangisi YANLIŞTIR?',
          options: [
            'Kamyonun kinetik enerjisi otomobilin kinetik enerjisinden büyüktür',
            'Otomobilin sürati artarsa kinetik enerjisi artar',
            'Daldaki elma çekim potansiyel enerjisine sahiptir',
            'Elma daldan kopup düşerken çekim potansiyel enerjisi artar'
          ],
          correctIndex: 3,
          modelAnswer:
            'Elma düşerken yüksekliği azaldığı için çekim potansiyel enerjisi AZALIR, kinetik enerjisi artar. Yanlış ifade D seçeneğidir.',
          hint: 'Elma yere yaklaştıkça yüksekliği azalır — potansiyel enerjisi ne olur?'
        },
        {
          id: 'fen-s2-q5',
          number: 5,
          points: 10,
          kazanim: 'FB.7.3.3 — Kanın yapısı ve hücreleri',
          format: 'short_answer',
          prompt:
            'Kanımızda bulunan üç temel kan hücresinin adını ve birer cümleyle görevlerini yazınız.',
          modelAnswer:
            '1) Alyuvar: Hücrelere oksijen, akciğerlere karbondioksit taşır (kana kırmızı renk verir).\n2) Akyuvar: Vücuda giren mikroplarla savaşarak bağışıklık sağlar.\n3) Kan pulcukları: Yaralanmalarda kanın pıhtılaşmasını sağlayarak kan kaybını önler.',
          rubricItems: [
            { label: 'Alyuvarın adını ve gaz taşıma görevini doğru yazma', points: 4 },
            { label: 'Akyuvarın adını ve savunma/mikroplarla savaşma görevini doğru yazma', points: 3 },
            { label: 'Kan pulcuklarının adını ve pıhtılaşma görevini doğru yazma', points: 3 }
          ],
          hint: 'Al (kırmızı), Ak (beyaz), Pulcuk (pıhtılaşma)!'
        },
        {
          id: 'fen-s2-q6',
          number: 6,
          points: 14,
          kazanim: 'FB.7.2.3 — Çok aşamalı enerji dönüşümleri',
          format: 'open_ended',
          prompt:
            'Sıkıştırılmış bir yayın önüne konulan oyuncak araba serbest bırakıldığında önce düz zeminde hızlanıyor, ardından sürtünmeli bir rampadan yukarı çıkıp tepeye yakın bir noktada duruyor. Bu hareketin üç aşamasındaki enerji dönüşümlerini sırasıyla açıklayınız.',
          modelAnswer:
            '1. Aşama (Yay serbest kalırken): Yaydaki ESNEKLİK POTANSİYEL enerjisi, oyuncak arabanın KİNETİK enerjisine dönüşür.\n2. Aşama (Sürtünmeli rampadan yukarı çıkarken): Arabanın KİNETİK enerjisi yükseldikçe ÇEKİM POTANSİYEL enerjisine ve sürtünme nedeniyle ISI enerjisine dönüşür.\n3. Aşama (Araba durduğunda): Kinetik enerji sıfırlanır; başlangıçtaki toplam enerji, arabanın kazandığı çekim potansiyel enerjisi ile sürtünmeyle oluşan ısı enerjisinin toplamına eşittir (enerji korunur).',
          rubricItems: [
            { label: '1. aşamada Esneklik PE → Kinetik enerji dönüşümünü doğru belirtme', points: 5 },
            { label: '2. aşamada Kinetik → Çekim PE + Isı enerjisi dönüşümünü doğru belirtme', points: 5 },
            { label: 'Son durumda toplam enerjinin korunduğunu doğru özetleme', points: 4 }
          ],
          hint: 'Yayda esneklik PE, hızda KE, rampada çekim PE, sürtünmede ısı enerjisi var!'
        },
        {
          id: 'fen-s2-q7',
          number: 7,
          points: 14,
          kazanim: 'FB.7.3.1 — Besinlerin emilimi ve sindirim kanalı',
          format: 'open_ended',
          prompt:
            'a) Su, mineral ve vitaminler neden sindirime uğramadan doğrudan kana geçebilir?\nb) Sindirilmiş besinlerin kana emilimi hangi organda ve hangi yapılar aracılığıyla gerçekleşir?\nc) Kalın bağırsağın temel görevi nedir?',
          modelAnswer:
            'a) Su, mineral ve vitaminler zaten hücre zarından geçebilecek kadar küçük moleküller oldukları için sindirilmelerine gerek yoktur.\nb) İnce bağırsakta, iç yüzeydeki "villus" adı verilen parmaksı çıkıntılar yardımıyla kana emilir.\nc) Kalın bağırsak sindirim yapmaz; atıklardaki su, mineral ve bazı vitaminlerin kana emilimini sağlayıp posayı anüse iletir.',
          rubricItems: [
            { label: 'Su, mineral ve vitaminlerin küçük yapılı olduğu için sindirilmediğini açıklama', points: 5 },
            { label: 'İnce bağırsak ve villus yapılarını doğru yazma', points: 5 },
            { label: 'Kalın bağırsakta sindirim olmadan su ve mineral emildiğini belirtme', points: 4 }
          ],
          hint: 'Villus = ince bağırsak; su-mineral emilimi = kalın bağırsak!'
        },
        {
          id: 'fen-s2-q8',
          number: 8,
          points: 12,
          kazanim: 'FB.7.3.6 — Solunum sistemi model analizi',
          format: 'open_ended',
          prompt:
            'Bir öğrenci pet şişe, Y borusu, iki küçük balon ve şişenin alt tabanına gerilmiş esnek zar kullanarak solunum sistemi modeli oluşturuyor. Tabandaki esnek zarı aşağı doğru çektiğinde küçük balonların şiştiğini gözlemliyor.\na) Modeldeki Y borusu (üst kısım ve kolları), küçük balonlar ve esnek zar vücudumuzda hangi yapıları temsil eder?\nb) Esnek zarın aşağı çekilmesi hangi solunum olayını (soluk alma / verme) gösterir? Neden balonlar şişmiştir?',
          modelAnswer:
            'a) • Y borusunun üst kısmı = Soluk borusu; iki kolu = Bronşlar\n• Küçük balonlar = Akciğerler\n• Alttaki esnek zar = Diyafram kası\nb) Soluk ALMA olayını gösterir. Zar aşağı çekildiğinde (diyafram kasılıp düzleştiğinde) şişe içindeki hacim artar, iç basınç dış basıncın altına düşer ve dışarıdan gelen hava balonları şişirir.',
          rubricItems: [
            { label: 'Soluk borusu, bronşlar, akciğerler ve diyafram eşleştirmelerini doğru yapma', points: 6 },
            { label: 'Soluk alma olayı olduğunu ve hacim artışı–basınç düşüşü ilişkisini doğru açıklama', points: 6 }
          ],
          hint: 'Zar aşağı çekilince iç hacim büyür, basınç düşer ve hava içeri hücum eder!'
        },
        {
          id: 'fen-s2-q9',
          number: 9,
          points: 12,
          kazanim: 'FB.7.1.3 — Uzay kirliliği risk analizi ve çözümleri',
          format: 'open_ended',
          prompt:
            'Alçak Dünya yörüngesinde görevini tamamlamış bir uydunun parçalanmasıyla binlerce metal enkaz oluşmuştur. Bu durumun İMECE ve Göktürk-1 gibi aktif gözlem uydularımız açısından oluşturduğu riski ve uzay ajanslarının bu riski azaltmak için geliştirdiği iki somut önlemi yazınız.',
          modelAnswer:
            'Risk: Yörüngede çok yüksek hızla hareket eden enkaz parçaları, İMECE ve Göktürk-1 gibi aktif gözlem uydularına çarparak güneş panellerine, kameralarına veya gövdelerine zarar verebilir; görevlerinin aksamasına ve yeni enkazların oluşmasına yol açabilir.\nİki somut önlem:\n1) Görev ömrü biten alçak yörünge uydularının itki sistemleriyle atmosfere yönlendirilip sürtünmeyle yakılması.\n2) Yeniden kullanılabilir roketlerin kullanılması ve enkaz toplayıcı ağ/robotik kollu temizleme uydularının geliştirilmesi.',
          rubricItems: [
            { label: 'Yüksek hızlı enkazların aktif uydulara çarpma ve görev aksatma riskini doğru açıklama', points: 6 },
            { label: 'Uzay kirliliğini önlemeye yönelik iki somut bilimsel tedbir yazma', points: 6 }
          ],
          hint: 'Enkazın çok yüksek hızla çarpması ve görevi biten uyduların atmosferde yakılması / yeniden kullanılabilir roketler!'
        }
      ]
    }
  ]
};

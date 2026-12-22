import type { SubjectData } from '../types/curriculum';

export const matematikData: SubjectData = {
  id: 'matematik',
  name: 'Matematik',
  shortName: 'Matematik',
  emoji: '📐',
  tagline: 'Prizmaları çöz, hacimleri çevir, verileri konuştur — 100 tam puan cebinde!',
  accentColor: '#6366f1',
  gradient: 'from-indigo-500 to-blue-600',
  examScopeNote:
    '2026–2027 MEB Türkiye Yüzyılı Maarif Modeli 7. Sınıf Matematik 1. Dönem 2. Ortak Yazılı Konu Soru Dağılım Tablosu (Senaryo 1–5) esas alınmıştır: Rasyonel Sayı Problemleri (MAT.7.1.4), Eş Küpler ve Görünümleri (MAT.7.4.1), Dikdörtgenler Prizmasının Yüzey Alanı ve Hacmi (MAT.7.4.2–MAT.7.4.4, MAT.7.4.6), Hacim Ölçme Birimleri (MAT.7.4.5) ve Veri Analizi / Ortalama Mutlak Sapma (MAT.7.6.1–MAT.7.6.2).',
  topics: [
    {
      id: 'mat-rasyonel-problemler',
      unitNumber: 1,
      unitTitle: 'Tema 1: Sayılar ve Nicelikler (1)',
      title: 'Rasyonel Sayılarla İşlemler ve Problemler',
      emoji: '🧮',
      examWeight: 'Yüksek',
      mebKazanimi: 'MAT.7.1.4 — Rasyonel sayılar ve işlemler içeren gerçek yaşam problemlerini çözebilme',
      summaryPoints: [
        'Rasyonel sayılarda toplama ve çıkarma yapmadan önce mutlaka paydaları eşitle; tam sayılı kesirleri bileşik kesre çevirmek işaret hatasını önler.',
        'Çarpma işleminde payı payla, paydayı paydayla çarp; çarpmadan önce çapraz sadeleştirme yapmak büyük sayılarla boğuşmanı engeller.',
        'Bölme işleminde "Birinci Aynen, İkinci Ters Çevrilip Çarpılır" (BAİT) kuralını uygula: (a/b) ÷ (c/d) = (a/b) × (d/c).',
        'Çok adımlı işlemlerde sıra: 1) Parantez içi, 2) Üslü ifade (kare/küp), 3) Çarpma ve bölme (soldan sağa), 4) Toplama ve çıkarma.',
        'Gerçek yaşam problemlerinde "tamamının kesri" ile "kalanın kesri" ifadelerini mutlaka çizerek veya kutu modeliyle ayır!'
      ],
      keyTerms: [
        {
          term: 'Rasyonel Sayı (ℚ)',
          definition: 'a ve b tam sayı, b ≠ 0 olmak üzere a/b şeklinde yazılabilen sayılardır (ör. −¾, 0, 2,5).'
        },
        {
          term: 'Çarpma İşlemine Göre Ters',
          definition: 'Sıfırdan farklı a/b rasyonel sayısının çarpmaya göre tersi b/a sayısıdır; çarpımları 1 eder.'
        },
        {
          term: 'Kalanın Kesri',
          definition: 'Bütünden ilk harcanan kısım çıkarıldıktan sonra kalan payın belirli bir kesrini alma işlemidir (çarpma yapılır).'
        },
        {
          term: 'Çok Adımlı İşlem',
          definition: 'Kesir çizgisi, parantez ve birden fazla dört işlemin iç içe geçtiği merdiven tipi işlemlerdir.'
        }
      ],
      examTips: [
        'Hocanın Favori Tuzağı! "Önce 2/5’ini, sonra KALANIN 1/3’ünü harcadı" cümlesinde sakın 2/5 + 1/3 toplama! Önce kalanı (3/5) bul, sonra (3/5) × (1/3) = 1/5 hesapla.',
        'Negatif kesirlerin parantezli çift kuvveti pozitiftir: (−2/3)² = +4/9; ancak parantezli tek kuvveti negatiftir: (−1/2)³ = −1/8.',
        'Açık uçlu MEB yazılısında sadece cevabı yazma; payda eşitleme ve sadeleştirme basamaklarını tek tek göster ki ara puanların tamamını kap!'
      ],
      workedExamples: [
        {
          question:
            'Efe gideceği bisiklet parkurunun önce 2/5’ini, sonra kalan yolun 1/3’ünü gitmiştir. Geriye 24 km yolu kaldığına göre parkurun tamamı kaç km’dir?',
          solution:
            '1. Adım: İlk bölümden sonra kalan yol = 1 − 2/5 = 3/5.\n2. Adım: Kalan yolun 1/3’ü = (3/5) × (1/3) = 1/5.\n3. Adım: Toplam gidilen yol = 2/5 + 1/5 = 3/5.\n4. Adım: Geriye kalan kısım = 1 − 3/5 = 2/5.\n5. Adım: Yolun 2/5’i 24 km ise 1/5’i = 24 ÷ 2 = 12 km olur.\n6. Adım: Tamamı = 5 × 12 = 60 km bulunur.',
          tip: 'Kontrol et: 60’ın 2/5’i 24 km, kalan 36 km’nin 1/3’ü 12 km; 36 − 12 = 24 km kalır. Tam isabet!'
        },
        {
          question:
            'Bir su deposundaki 60 litre suyun önce 1/4’ü, ardından başlangıçtaki suyun 3/10’u bahçe sulamak için kullanılıyor. Kalan su ¾ litrelik şişelere tamamen doldurulursa kaç şişe gerekir?',
          solution:
            '1. Adım: İlk kullanılan su = 60 × (1/4) = 15 litre.\n2. Adım: İkinci kullanılan su = 60 × (3/10) = 18 litre.\n3. Adım: Toplam kullanılan = 15 + 18 = 33 litre.\n4. Adım: Depoda kalan su = 60 − 33 = 27 litre.\n5. Adım: Gerekli şişe sayısı = 27 ÷ (3/4) = 27 × (4/3) = 9 × 4 = 36 şişe.',
          tip: 'Bir bütünün içinde kaç tane kesir olduğunu bulurken her zaman BÖLME (kalan ÷ şişe hacmi) yapılır.'
        }
      ],
      flashcards: [
        {
          id: 'mat-fc-1',
          front: 'Rasyonel sayılarda bölme işlemi nasıl yapılır?',
          back: 'Birinci rasyonel sayı aynen yazılır, ikinci rasyonel sayı ters çevrilerek birinciyle çarpılır: (a/b) ÷ (c/d) = (a/b) × (d/c).',
          tag: 'Rasyonel Sayılar'
        },
        {
          id: 'mat-fc-2',
          front: 'Bir bütünün 2/5’i kullanılıp kalanın 1/3’ü alınırsa ikinci alınan kısım bütünün kaçta kaçıdır?',
          back: 'Kalan = 3/5’tir. Kalanın 1/3’ü = (3/5) × (1/3) = 1/5’tir.',
          tag: 'Problem Stratejisi'
        },
        {
          id: 'mat-fc-3',
          front: '(−2/3)² ile (−2/3)³ işlemlerinin işaretleri ve sonuçları nelerdir?',
          back: '(−2/3)² = +4/9 (çift kuvvet pozitif), (−2/3)³ = −8/27 (tek kuvvet negatif).',
          tag: 'Kare ve Küp'
        },
        {
          id: 'mat-fc-4',
          front: 'Bir sayıyı 1/2’ye bölmek o sayıyı ne yapmakla aynıdır?',
          back: '2 ile çarpmakla aynıdır! Örnek: 15 ÷ (1/2) = 15 × 2 = 30.',
          tag: 'Hızlı İşlem'
        }
      ]
    },
    {
      id: 'mat-es-kupler',
      unitNumber: 2,
      unitTitle: 'Tema 2: Geometrik Nicelikler (1)',
      title: 'Eş Küplerle Yapılar ve Görünümleri',
      emoji: '🧊',
      examWeight: 'Orta',
      mebKazanimi: 'MAT.7.4.1 — Eş küplerle oluşturulan yapılar ile görünümleri arasındaki ilişkiyi çözümleyebilme',
      summaryPoints: [
        'Eş küplerden oluşan bir yapıyı analiz etmenin en süper yolu "Üstten Görünüm Kat Haritası"dır: üstten görünen her karenin içine o sütunda üst üste kaç küp olduğunu yaz!',
        'Üstten görünüm haritasındaki tüm sayıların toplamı, yapıdaki toplam eş küp sayısını verir.',
        'Önden görünümü bulmak için her dikey sütundaki EN BÜYÜK kat sayısını alırsın; sağdan görünüm için her yatay satırdaki EN BÜYÜK kat sayısını alırsın.',
        'Zıt yönler birbirinin ayna görüntüsüdür (yatay simetriğidir): Ön ↔ Arka ve Sağ ↔ Sol her zaman yatayda ters çevrilmiş hâldedir.',
        'Görünümleri verilen bir yapıda en az ve en çok küp sayısı sorulursa, en yüksek sütunu koruyarak diğer kareleri 1 (en az için) veya sütun maksimumu (en çok için) seç!'
      ],
      keyTerms: [
        {
          term: 'Birim Küp',
          definition: 'Her bir ayrıtı 1 birim uzunluğunda olan, yapı oluşturmada ve hacim ölçmede kullanılan eş küptür.'
        },
        {
          term: 'Kat Haritası (Üstten Kodlama)',
          definition: 'Yapının üstten görünümündeki her karenin içine o kuledeki küp sayısının yazılmasıyla oluşturulan tablodur.'
        },
        {
          term: 'Yatay Simetrik Görünüm',
          definition: 'Bir yapının önden ve arkadan (veya sağdan ve soldan) görünümlerinin sağ-sol yer değiştirmiş ayna yansıması olmasıdır.'
        },
        {
          term: 'Farklı Yönlerden Görünüm',
          definition: 'Üç boyutlu bir yapının ön, arka, sağ, sol ve üstten bakıldığında iki boyutlu kareli kâğıtta oluşturduğu şekildir.'
        }
      ],
      examTips: [
        'Hocanın Favori Tuzağı! Sağdan ve soldan görünümler birbirinin AYNISI değildir; biri diğerinin yatay simetriğidir! Çizim yaparken sağ-sol yönünü mutlaka kontrol et.',
        'Önden görünümdeki kare sayısı, yapıdaki toplam küp sayısı DEĞİLDİR! Öndeki uzun bir kule arkasındaki kısa kuleyi gizleyebilir.',
        'En az küp sorularında üstten görünümde dolu görünen her karede mutlaka en az 1 küp bulunmak zorundadır (0 yazamazsın!).'
      ],
      workedExamples: [
        {
          question:
            '2×2 tabanlı eş küplerden oluşan bir yapının üstten görünüm kat haritası şöyledir:\n• Arka sıra: Sol arka = 1, Sağ arka = 2\n• Ön sıra: Sol ön = 3, Sağ ön = 3\nBu yapıda toplam kaç eş küp vardır? Önden ve sağdan görünümlerinde kaçar kare görülür?',
          solution:
            '1. Adım (Toplam küp): Haritadaki tüm kat sayılarını toplayalım → 1 + 2 + 3 + 3 = 9 eş küp.\n2. Adım (Önden görünüm): Sol sütundaki en yüksek kule = en büyük(3, 1) = 3 kare; Sağ sütundaki en yüksek kule = en büyük(3, 2) = 3 kare. Önden görünümde 3 + 3 = 6 kare görülür.\n3. Adım (Sağdan görünüm): Sağdan bakınca sol tarafta ön sıra, sağ tarafta arka sıra görünür. Ön sıranın en yükseği = en büyük(3, 3) = 3 kare; arka sıranın en yükseği = en büyük(1, 2) = 2 kare. Sağdan görünümde 3 + 2 = 5 kare görülür.',
          tip: 'Önden bakarken sütunların maksimumunu, sağdan/soldan bakarken satırların maksimumunu al!'
        },
        {
          question:
            'Üstten görünümü 2×2’lik tam kare (4 kare) olan bir yapının önden görünümünde sol sütun 3 kare, sağ sütun 1 kare yüksekliğindedir. Bu yapı en az ve en çok kaç eş küple oluşturulabilir?',
          solution:
            '1. Adım: Üstten görünüm 2×2 tam kare olduğu için tabandaki 4 karenin her birinde en az 1 küp olmalıdır.\n2. Adım: Önden görünümde sağ sütun 1 birim olduğundan sağ ön ve sağ arka kareler en fazla 1 olabilir; ikisi de kesinlikle 1’dir.\n3. Adım: Sol sütunun maksimumu 3 olmalıdır. Yani sol ön ve sol arkadan en az biri 3’tür.\n• En az küp için: Sol sütun (3 ve 1), sağ sütun (1 ve 1) → 3 + 1 + 1 + 1 = 6 eş küp.\n• En çok küp için: Sol sütun (3 ve 3), sağ sütun (1 ve 1) → 3 + 3 + 1 + 1 = 8 eş küp.',
          tip: 'En çok küp için her kareye izin verilen en büyük yüksekliği ver; en az için maksimumu tek karede tutup diğerlerini 1 yap!'
        }
      ],
      flashcards: [
        {
          id: 'mat-fc-5',
          front: 'Eş küplerden oluşan bir yapının önden ve arkadan görünümleri arasında nasıl bir ilişki vardır?',
          back: 'Birbirinin yatay simetriğidir (ayna görüntüsüdür); toplam kare sayıları aynı, sağ-sol konumları terstir.',
          tag: 'Eş Küpler'
        },
        {
          id: 'mat-fc-6',
          front: 'Kat haritası verilen bir yapının önden görünümündeki sütun yüksekliği nasıl bulunur?',
          back: 'O sütunda önden arkaya sıralanan tüm kat sayılarının EN BÜYÜĞÜ alınır.',
          tag: 'Görünüm Tekniği'
        },
        {
          id: 'mat-fc-7',
          front: 'Sağdan görünümde 4 kare, üstten görünümde 4 kare görünen bir yapıda en az kaç küp vardır?',
          back: 'Üstten 4 kare göründüğü için tabanda zaten en az 4 küp bulunmak zorundadır (her sütun 1 katlı olsa bile en az 4 küp).',
          tag: 'Mantık'
        },
        {
          id: 'mat-fc-8',
          front: 'Üstten görünümde tüm kareler 2 katlı ise 3×2’lik tabanda kaç eş küp vardır?',
          back: 'Tabanda 3 × 2 = 6 kare vardır; her birinde 2 küp olduğundan 6 × 2 = 12 eş küp vardır.',
          tag: 'Hızlı Hesap'
        }
      ]
    },
    {
      id: 'mat-yuzey-alani',
      unitNumber: 2,
      unitTitle: 'Tema 2: Geometrik Nicelikler (1)',
      title: 'Dikdörtgenler Prizmasının Yüzey Alanı',
      emoji: '📦',
      examWeight: 'Çok Yüksek',
      mebKazanimi: 'MAT.7.4.2 — Dikdörtgenler prizmasının yüzey alanını yorumlayabilme',
      summaryPoints: [
        'Dikdörtgenler prizmasının 6 yüzü, 12 ayrıtı ve 8 köşesi vardır. Karşılıklı yüzleri birbirine eş 3 çift dikdörtgenden oluşur (alt-üst, ön-arka, sağ-sol).',
        'Ayrıtları a, b ve c olan kapalı bir dikdörtgenler prizmasının yüzey alanı: YA = 2 × (a×b + a×c + b×c) bağıntısıyla hesaplanır.',
        'Küp, tüm ayrıtları eşit (a) özel bir dikdörtgenler prizmasıdır. 6 yüzü de eş kare olduğundan yüzey alanı: YA = 6 × a² olur.',
        'Kare prizmada alt ve üst taban eş karedir (a×a), 4 yan yüz eş dikdörtgendir (a×h). Yüzey alanı: YA = 2×a² + 4×a×h.',
        'Açınım sorularında üstü açık kutu, havuz içi veya duvar boyama gibi durumlarda eksik olan yüzü (genellikle üst tabanı) kesinlikle toplam alana EKLEME!'
      ],
      keyTerms: [
        {
          term: 'Yüzey Alanı',
          definition: 'Üç boyutlu bir cismin dışını tamamen kaplayan tüm yüzlerinin alanları toplamıdır (birimi cm², m² vb.).'
        },
        {
          term: 'Prizma Açınımı',
          definition: 'Bir prizmanın ayrıtları boyunca kesilip düzlem üzerine serilmesiyle oluşan, 6 yüzü gösteren iki boyutlu şekildir.'
        },
        {
          term: 'Kare Prizma',
          definition: 'Alt ve üst tabanı kare, 4 yan yüzü birbirine eş dikdörtgen olan özel dikdörtgenler prizmasıdır.'
        },
        {
          term: 'Küp',
          definition: '6 yüzünün tamamı birbirine eş kareden oluşan dikdörtgenler prizmasıdır (YA = 6a²).'
        }
      ],
      examTips: [
        'Hocanın Favori Tuzağı! "Üstü açık akvaryum / havuz" veya "hediye kutusunun sadece yan yüzleri" dediğinde hemen 2×(ab+ac+bc) formülüne atlama; hangi yüzlerin boyandığını/kaplandığını tek tek listele!',
        'Kodlama: Üç ayrıtı (a, b, c) bir üçgen gibi düşün; her kenarı diğerleriyle birer kez çarp, topla ve 2 ile çarp! (Ör. 3, 4, 5 → 3×4=12, 3×5=15, 4×5=20 → Toplam 47 → ×2 = 94).',
        'Yüzey alanı birimi daima KARE (cm², m²), hacim birimi daima KÜP (cm³, m³) olur; yazılıda birimi yazmayı unutma!'
      ],
      workedExamples: [
        {
          question:
            'Ayrıt uzunlukları 6 cm, 4 cm ve 5 cm olan kapalı bir dikdörtgenler prizması şeklindeki hediye kutusunun tamamını kaplamak için en az kaç cm² hediye kâğıdı gerekir?',
          solution:
            '1. Adım: Farklı üç yüzün alanlarını ayrı ayrı bulalım:\n• Alt/üst yüz: 6 × 4 = 24 cm²\n• Ön/arka yüz: 6 × 5 = 30 cm²\n• Sağ/sol yüz: 4 × 5 = 20 cm²\n2. Adım: Her yüzden ikişer adet olduğu için toplamı 2 ile çarpalım:\nYüzey Alanı = 2 × (24 + 30 + 20) = 2 × 74 = 148 cm².',
          tip: 'Önce 3 farklı yüzü toplayıp tek seferde 2 ile çarpmak işlem hatası riskini yarıya indirir.'
        },
        {
          question:
            'Taban ayrıtları 8 m ve 5 m, derinliği 2 m olan üstü açık bir yüzme havuzunun tabanı ve dört iç duvarı fayansla kaplanacaktır. Toplam kaç m² fayans gerekir?',
          solution:
            '1. Adım: Üstü açık olduğu için 1 taban + 4 yan duvar (toplam 5 yüz) kaplanacaktır.\n2. Adım: Taban alanı = 8 × 5 = 40 m².\n3. Adım: Uzun yan duvarlar (2 adet) = 2 × (8 × 2) = 32 m².\n4. Adım: Kısa yan duvarlar (2 adet) = 2 × (5 × 2) = 20 m².\n5. Adım: Toplam fayans alanı = 40 + 32 + 20 = 92 m².',
          tip: 'Sağlama: Kapalı olsaydı 2×(40+16+10) = 132 m² olurdu; üst taban 40 m² çıkarılınca 132 − 40 = 92 m²!'
        }
      ],
      flashcards: [
        {
          id: 'mat-fc-9',
          front: 'Ayrıtları a, b, c olan kapalı dikdörtgenler prizmasının yüzey alanı formülü nedir?',
          back: 'Yüzey Alanı = 2 × (a×b + a×c + b×c).',
          tag: 'Yüzey Alanı'
        },
        {
          id: 'mat-fc-10',
          front: 'Bir ayrıtı 7 cm olan küpün yüzey alanı kaç cm²’dir?',
          back: '6 × 7² = 6 × 49 = 294 cm².',
          tag: 'Küp'
        },
        {
          id: 'mat-fc-11',
          front: 'Dikdörtgenler prizmasının kaç yüzü, kaç ayrıtı ve kaç köşesi vardır?',
          back: '6 yüzü, 12 ayrıtı ve 8 köşesi vardır.',
          tag: 'Temel Özellik'
        },
        {
          id: 'mat-fc-12',
          front: 'Üstü açık bir kutunun yüzey alanı hesaplanırken kapalı yüzey alanından ne çıkarılır?',
          back: 'Üst tabanın alanı (taban eni × taban boyu) bir kez çıkarılır; toplam 5 yüz hesaplanır.',
          tag: 'Sınav Tuzağı'
        }
      ]
    },
    {
      id: 'mat-prizma-hacim',
      unitNumber: 2,
      unitTitle: 'Tema 2: Geometrik Nicelikler (1)',
      title: 'Dikdörtgenler Prizmasının Hacmi ve Problemleri',
      emoji: '📐',
      examWeight: 'Çok Yüksek',
      mebKazanimi: 'MAT.7.4.3, MAT.7.4.4, MAT.7.4.6 — Prizmanın hacmini eş nesnelerle yorumlama, hacim bağıntısı ve günlük hayat problemleri',
      summaryPoints: [
        'Hacim, bir cismin uzayda kapladığı yer miktarıdır. Bir prizmanın içini hiç boşluk kalmadan dolduran eş birim küp sayısı o prizmanın hacmini verir.',
        'Katman mantığı: Tabana sığan birim küp sayısı (en × boy) ile üst üste dizilen kat sayısının (yükseklik) çarpımı toplam hacimdir: V = Taban Alanı × Yükseklik = a × b × c.',
        'Küpün tüm ayrıtları eşit olduğu için hacmi V = a × a × a = a³ şeklinde bulunur (ör. ayrıtı 4 cm olan küpün hacmi 4³ = 64 cm³).',
        'Hacim ve iki ayrıt verilip üçüncü ayrıt (yükseklik) sorulursa, hacmi bilinen taban alanına böl: h = V ÷ (a × b).',
        'Büyük kutunun içine küçük kutular yerleştirilirken ayrıtlar tam bölünmüyorsa hacimleri bölmek YANLIŞTIR; her ayrıtı ayrı ayrı bölüp tam kısımlarını çarp!'
      ],
      keyTerms: [
        {
          term: 'Hacim (V)',
          definition: 'Üç boyutlu bir cismin uzayda kapladığı boşluk miktarıdır; dikdörtgenler prizmasında V = a × b × c’dir.'
        },
        {
          term: 'Taban Alanı × Yükseklik',
          definition: 'Tüm dik prizmalarda geçerli ortak hacim bağıntısıdır: V = T_A × h.'
        },
        {
          term: 'Ayrıt Bölme Yöntemi',
          definition: 'Büyük prizmaya küçük prizmalar yerleştirilirken her boyutun (boy, en, yükseklik) ayrı ayrı bölünüp tam kısımlarının çarpılmasıdır.'
        },
        {
          term: 'Su Yükselmesi Yöntemi',
          definition: 'Bir kaba tamamen batan cismin hacminin, yükselttiği su sütununun hacmine (Taban Alanı × Δh) eşit olmasıdır.'
        }
      ],
      examTips: [
        'Hocanın Favori Tuzağı! "Ayrıtları 15 cm, 12 cm, 10 cm olan kutuya 3 cm’lik küplerden kaç tane sığar?" sorusunda (15×12×10)÷27 = 66 yaparsan YANILIRSIN! Doğrusu: (15÷3) × (12÷3) × (10÷3’ün tam kısmı) = 5 × 4 × 3 = 60 küp!',
        'Bir cismin su dolu kaba atılıp tamamen batması sorularında cismin hacmi = Taban Alanı × (Son Yükseklik − İlk Yükseklik) formülünü kullan, saniyeler içinde çöz!',
        'Küpün bir ayrıtı 2 katına çıkarsa yüzey alanı 4 katına (2²), hacmi ise 8 katına (2³) çıkar — bu kıyaslama sorularında çok çıkar!'
      ],
      workedExamples: [
        {
          question:
            'Ayrıt uzunlukları 12 cm, 8 cm ve 10 cm olan bir kolinin içine ayrıtı 2 cm olan küp şeklindeki oyuncak kutularından en fazla kaç tane yerleştirilebilir?',
          solution:
            '1. Adım: Her bir ayrıt boyunca kaç kutu sığacağını bulalım:\n• Boy boyunca: 12 ÷ 2 = 6 kutu\n• En boyunca: 8 ÷ 2 = 4 kutu\n• Yükseklik boyunca: 10 ÷ 2 = 5 kutu\n2. Adım: Katman mantığıyla çarpalım:\nToplam kutu sayısı = 6 × 4 × 5 = 120 kutu.',
          tip: 'Burada tüm ayrıtlar 2’ye tam bölündüğü için büyük hacmi küçük hacme bölsen de (960 ÷ 8 = 120) aynı sonuç çıkar; ama tam bölünmeyen sorularda mutlaka ayrıt bölme kullan!'
        },
        {
          question:
            'Taban ayrıtları 10 cm ve 6 cm, yüksekliği 15 cm olan dikdörtgenler prizması şeklindeki akvaryumda 9 cm yüksekliğinde su vardır. Akvaryuma tamamen batan bir taş bırakıldığında su seviyesi 12 cm’ye yükseliyor. Taşın hacmi kaç cm³’tür?',
          solution:
            '1. Adım: Su seviyesindeki yükselme miktarı: 12 − 9 = 3 cm.\n2. Adım: Taşın hacmi, yükselttiği suyun hacmine eşittir.\n3. Adım: V_taş = Taban Alanı × Yükselme = (10 × 6) × 3 = 60 × 3 = 180 cm³.',
          tip: 'Akvaryumun toplam yüksekliği olan 15 cm burada suyun taşmadığını (12 < 15) doğrulamak için verilmiştir!'
        }
      ],
      flashcards: [
        {
          id: 'mat-fc-13',
          front: 'Dikdörtgenler prizmasının hacmi hangi iki formülle hesaplanır?',
          back: 'V = a × b × c veya V = Taban Alanı × Yükseklik.',
          tag: 'Hacim Formülü'
        },
        {
          id: 'mat-fc-14',
          front: 'Taban alanı 45 cm² ve hacmi 360 cm³ olan bir prizmanın yüksekliği kaç cm’dir?',
          back: 'h = V ÷ Taban Alanı = 360 ÷ 45 = 8 cm.',
          tag: 'Ters İşlem'
        },
        {
          id: 'mat-fc-15',
          front: 'Bir küpün her ayrıtı 3 katına çıkarılırsa hacmi kaç katına çıkar?',
          back: '3³ = 27 katına çıkar!',
          tag: 'Hacim İlişkisi'
        },
        {
          id: 'mat-fc-16',
          front: 'İçi boşluksuz 4×3’lük taban ve 5 kat birim küpten oluşan prizmanın hacmi kaç birim küptür?',
          back: '4 × 3 × 5 = 60 birim küp (60 br³).',
          tag: 'Birim Küpler'
        }
      ]
    },
    {
      id: 'mat-hacim-birimleri',
      unitNumber: 2,
      unitTitle: 'Tema 2: Geometrik Nicelikler (1)',
      title: 'Hacim Ölçme Birimleri ve Sıvı Ölçüleri',
      emoji: '🧪',
      examWeight: 'Çok Yüksek',
      mebKazanimi: 'MAT.7.4.5 — Hacim ölçme birimleri arasındaki ilişkileri değerlendirebilme',
      summaryPoints: [
        'MEB’in yayımladığı 5 ortak yazılı senaryosunun TAMAMINDA istisnasız 1 soru bu konudan gelir — kaçırılmayacak garanti puan!',
        'Hacim ölçü merdiveni: m³ → dm³ → cm³ → mm³. Her basamakta aşağı inerken 1000 ile çarp (3 sıfır ekle veya virgülü 3 sağa kaydır), yukarı çıkarken 1000’e böl (3 sıfır sil veya virgülü 3 sola kaydır).',
        'Sıvı ölçü merdiveni: L → dL → cL → mL. Burada her basamakta 10 ile çarpılır veya 10’a bölünür (1 L = 10 dL = 100 cL = 1000 mL).',
        'Üç Altın Köprü (Bunları ezberle, tüm soruları çöz!): 1 dm³ = 1 Litre (L), 1 cm³ = 1 mililitre (mL), 1 m³ = 1000 Litre (L).',
        'Toplama veya çıkarma yaparken tüm terimleri önce istenen TEK birime (genellikle dm³ = L veya cm³ = mL) çevir, sonra işlem yap!'
      ],
      keyTerms: [
        {
          term: 'Desimetreküp (dm³) = Litre (L)',
          definition: 'Bir ayrıtı 1 dm (10 cm) olan küpün hacmidir ve tam olarak 1 litre sıvı alır (1 dm³ = 1 L).'
        },
        {
          term: 'Santimetreküp (cm³) = Mililitre (mL)',
          definition: 'Bir ayrıtı 1 cm olan küpün hacmidir ve tam olarak 1 mililitreye eşittir (1 cm³ = 1 mL).'
        },
        {
          term: 'Metreküp (m³)',
          definition: 'Temel hacim ölçme birimidir; 1 m³ = 1000 dm³ = 1000 L = 1 000 000 cm³.'
        },
        {
          term: 'Sıvı Ölçme Birimleri',
          definition: 'Litre (L), desilitre (dL), santilitre (cL) ve mililitre (mL) olup her adımda 10’ar kat değişir.'
        }
      ],
      examTips: [
        'Hocanın Favori Tuzağı! Öğrenciler alan birimleriyle (100’er değişir) hacim birimlerini (1000’er değişir) karıştırır. Üstündeki sayıya bak: m² → 2 sıfır (×100), m³ → 3 sıfır (×1000)!',
        'Kodlama: "De-Li" → Desimetreküp = Litre (1 dm³ = 1 L)! Bu kodlamayı aklında tutarsan cm³’ten L’ye ve m³’ten L’ye geçişleri hiç unutmazsın.',
        'Soruda ayrıtlar cm cinsinden verilip cevap LİTRE isteniyorsa, önce cm³ olarak hacmi bul, sonra 1000’e bölerek dm³ (= L) değerine ulaş!'
      ],
      workedExamples: [
        {
          question: '0,04 m³ + 15 dm³ + 2000 cm³ işleminin sonucu kaç litredir?',
          solution:
            '1. Adım: Tüm birimleri litreye (dm³) çevirelim (1 dm³ = 1 L).\n• 0,04 m³ = 0,04 × 1000 = 40 dm³ = 40 L\n• 15 dm³ = 15 L\n• 2000 cm³ = 2000 ÷ 1000 = 2 dm³ = 2 L\n2. Adım: Litre değerlerini toplayalım:\n40 + 15 + 2 = 57 litre.',
          tip: 'Ondalık sayıyı 1000 ile çarparken virgülü 3 basamak sağa kaydır: 0,04 → 0,4 → 4 → 40!'
        },
        {
          question:
            'Ayrıtları 50 cm, 40 cm ve 30 cm olan dikdörtgenler prizması şeklindeki boş su deposuna dakikada 3 litre su akıtan bir musluk açılıyor. Depo kaç dakikada tamamen dolar?',
          solution:
            '1. Adım: Deponun hacmini cm³ cinsinden bulalım:\nV = 50 × 40 × 30 = 60 000 cm³.\n2. Adım: cm³’ü litreye (dm³) çevirmek için 1000’e bölelim:\n60 000 cm³ = 60 dm³ = 60 litre.\n3. Adım: Dolma süresini bulalım:\n60 L ÷ 3 L/dk = 20 dakika.',
          tip: 'Alternatif kısa yol: Başta cm’leri dm’ye çevirebilirsin! 5 dm × 4 dm × 3 dm = 60 dm³ = 60 L. Çok daha az sıfırla uğraşırsın!'
        }
      ],
      flashcards: [
        {
          id: 'mat-fc-17',
          front: 'Hacim ölçme birimleri her basamakta kaçar kaçar büyür ve küçülür?',
          back: '1000’er (10³)! Aşağı inerken ×1000, yukarı çıkarken ÷1000.',
          tag: 'Birim Merdiveni'
        },
        {
          id: 'mat-fc-18',
          front: '1 dm³ kaç litredir ve 1 cm³ kaç mililitredir?',
          back: '1 dm³ = 1 L (Litre), 1 cm³ = 1 mL (mililitre).',
          tag: 'Altın Köprü'
        },
        {
          id: 'mat-fc-19',
          front: '2,5 m³ kaç litre eder?',
          back: '1 m³ = 1000 L olduğu için 2,5 × 1000 = 2500 litre.',
          tag: 'Dönüşüm'
        },
        {
          id: 'mat-fc-20',
          front: '3,4 L kaç cm³ eder?',
          back: '3,4 L = 3,4 dm³ = 3,4 × 1000 = 3400 cm³.',
          tag: 'Dönüşüm'
        }
      ]
    },
    {
      id: 'mat-veri-analizi',
      unitNumber: 3,
      unitTitle: 'Tema 3: İstatistiksel Araştırma Süreci',
      title: 'Veri Analizi, OMS ve Yorumları Tartışma',
      emoji: '📊',
      examWeight: 'Çok Yüksek',
      mebKazanimi: 'MAT.7.6.1, MAT.7.6.2 — Kategorik/nicel veri ile çalışma, veriye dayalı karar verme ve istatistiksel yorumları tartışma',
      summaryPoints: [
        'İstatistiksel araştırma sorusu tek bir kesin cevabı olmayan, birden fazla kişiden/ölçümden değişebilirlik gösteren veri toplamayı gerektiren sorudur (ör. "Okulumuzdaki 7. sınıfların günlük kitap okuma süreleri nasıldır?").',
        'Kategorik veri sınıflama belirtir (en sevilen spor, göz rengi); nicel veri sayısal ölçüm veya sayma belirtir (boy uzunluğu, sınav puanı, hava sıcaklığı).',
        'Merkezi eğilim ölçüleri verinin merkezini gösterir: Aritmetik Ortalama (toplam ÷ adet), Ortanca/Medyan (sıralanınca ortadaki sayı), Tepe Değer/Mod (en çok tekrar eden).',
        'Yayılım ölçüleri verinin dağınıklığını gösterir: Açıklık (En Büyük − En Küçük) ve Ortalama Mutlak Sapma (OMS: her verinin ortalamaya olan pozitif uzaklıklarının ortalaması).',
        'OMS küçükse veriler birbirine yakın ve İSTİKRARLI (homojen), OMS büyükse veriler dağınık ve DENGESİZ (heterojen) demektir! Hazır grafikleri incelerken y ekseninin 0’dan başlayıp başlamadığına ve örneklemin yanlı olup olmadığına dikkat et!'
      ],
      keyTerms: [
        {
          term: 'Ortalama Mutlak Sapma (OMS)',
          definition: 'Veri grubundaki her bir verinin aritmetik ortalamaya olan uzaklıklarının (mutlak farklarının) aritmetik ortalamasıdır.'
        },
        {
          term: 'Açıklık',
          definition: 'Bir veri grubundaki en büyük değer ile en küçük değer arasındaki farktır (Açıklık = En Büyük − En Küçük).'
        },
        {
          term: 'Kategorik ve Nicel Veri',
          definition: 'Kategorik veri sözel/sınıfsal özellik (renk, branş); nicel veri sayısal büyüklüktür (kütle, sıcaklık, puan).'
        },
        {
          term: 'Yanlı (Hatalı) Grafik / Örneklem',
          definition: 'Dikey eksenin 0’dan başlamaması veya evreni temsil etmeyen dar bir grubun seçilmesiyle okuyucuyu yanıltan sunumdur.'
        }
      ],
      examTips: [
        'Hocanın Favori Tuzağı! OMS hesaplarken veriden ortalamayı çıkarıp EKSİ (-) sonuç yazma! Adı üstünde "Mutlak Sapma": |veri − ortalama| daima pozitif (veya 0) alınır.',
        'İki grubun aritmetik ortalaması eşit çıktığında karar vermek için OMS veya açıklığa bak: OMS’si KÜÇÜK olan grup daha istikrarlı ve güvenilirdir!',
        'Yorum tartışma (MAT.7.6.2) sorularında 3 şeye bak: 1) Örneklem evreni temsil ediyor mu? 2) Grafik ekseni 0’dan başlıyor ve eşit aralıklı mı? 3) Uç bir değer ortalamayı yapay olarak şişirmiş mi?'
      ],
      workedExamples: [
        {
          question:
            'Zeynep’in son 5 denemedeki matematik netleri: 12, 16, 14, 18, 15. Bu veri grubunun aritmetik ortalamasını, açıklığını ve Ortalama Mutlak Sapmasını (OMS) bulunuz.',
          solution:
            '1. Adım (Aritmetik Ortalama): (12 + 16 + 14 + 18 + 15) ÷ 5 = 75 ÷ 5 = 15.\n2. Adım (Açıklık): En büyük − En küçük = 18 − 12 = 6.\n3. Adım (Mutlak Sapmalar): Her verinin 15’e uzaklığı:\n• |12 − 15| = 3\n• |16 − 15| = 1\n• |14 − 15| = 1\n• |18 − 15| = 3\n• |15 − 15| = 0\n4. Adım (OMS): Sapmalar toplamı ÷ veri sayısı = (3 + 1 + 1 + 3 + 0) ÷ 5 = 8 ÷ 5 = 1,6.',
          tip: 'Sapmaları toplarken 0 olan veriyi atlama; veri adedi hâlâ 5 olduğu için mutlaka 5’e böl!'
        },
        {
          question:
            'İki basketbolcunun son 4 maçta attıkları sayılar:\n• Ali: 14, 16, 15, 15\n• Berk: 6, 24, 10, 20\nİki oyuncunun aritmetik ortalamasını ve OMS’sini hesaplayıp hangisinin daha istikrarlı olduğunu gerekçesiyle açıklayınız.',
          solution:
            '1. Adım (Ortalamalar):\n• Ali = (14 + 16 + 15 + 15) ÷ 4 = 60 ÷ 4 = 15\n• Berk = (6 + 24 + 10 + 20) ÷ 4 = 60 ÷ 4 = 15\n2. Adım (OMS Değerleri):\n• Ali’nin sapmaları: |14−15|=1, |16−15|=1, |15−15|=0, |15−15|=0 → OMS = (1+1+0+0) ÷ 4 = 2 ÷ 4 = 0,5.\n• Berk’in sapmaları: |6−15|=9, |24−15|=9, |10−15|=5, |20−15|=5 → OMS = (9+9+5+5) ÷ 4 = 28 ÷ 4 = 7.\n3. Adım (Karar): İkisinin de ortalaması 15 olmasına rağmen Ali’nin OMS’si (0,5) Berk’inkinden (7) çok daha küçük olduğu için Ali daha istikrarlı bir oyuncudur.',
          tip: 'MEB açık uçlu puanlamasında sadece "Ali" yazmak tam puan vermez; "OMS daha küçük olduğundan veriler ortalamaya yakındır" cümlesini mutlaka ekle!'
        }
      ],
      flashcards: [
        {
          id: 'mat-fc-21',
          front: 'Ortalama Mutlak Sapma (OMS) hangi 3 adımda hesaplanır?',
          back: '1) Aritmetik ortalamayı bul, 2) Her verinin ortalamaya pozitif uzaklığını (|veri − ort|) hesapla, 3) Bu uzaklıkların ortalamasını al.',
          tag: 'OMS'
        },
        {
          id: 'mat-fc-22',
          front: 'Aynı ortalamaya sahip iki gruptan OMS’si küçük olan ne anlama gelir?',
          back: 'Verilerin ortalamaya daha yakın, birbirine benzer ve daha istikrarlı (homojen) olduğunu gösterir.',
          tag: 'Veri Yorumlama'
        },
        {
          id: 'mat-fc-23',
          front: 'Kategorik veri ile nicel veri arasındaki fark nedir?',
          back: 'Kategorik veri sözel sınıflamadır (sevilen ders, şehir); nicel veri sayısal ölçüm veya saymadır (boy, kütle, puan).',
          tag: 'Veri Türleri'
        },
        {
          id: 'mat-fc-24',
          front: 'Bir sütun grafiğinde dikey eksenin 0 yerine 50’den başlaması nasıl bir soruna yol açar?',
          back: 'Küçük farkların görsel olarak olduğundan çok daha büyükmüş gibi abartılmasına (yanıltıcı grafiğe) yol açar.',
          tag: 'Eleştirel Okuryazarlık'
        }
      ]
    }
  ],
  practiceQuestions: [
    // 8 MCQ
    {
      id: 'mat-q-1',
      topicId: 'mat-rasyonel-problemler',
      type: 'mcq',
      difficulty: 'orta',
      prompt: 'Bir kitabın önce 1/4’ünü, sonra kalan sayfaların 2/3’ünü okuyan Defne’nin okuması gereken 40 sayfası kalmıştır. Bu kitap toplam kaç sayfadır?',
      options: ['120', '160', '180', '200'],
      correctIndex: 1,
      hint: 'Önce kalanı bul (3/4), sonra kalanın 2/3’ünü hesaplayıp toplam okunanı bütünden çıkar.',
      explanation:
        'İlk aşamadan sonra kalan = 1 − 1/4 = 3/4. İkinci aşamada okunan = (3/4) × (2/3) = 2/4. Toplam okunan = 1/4 + 2/4 = 3/4. Geriye kalan 1/4 = 40 sayfa ise kitabın tamamı 40 × 4 = 160 sayfadır.'
    },
    {
      id: 'mat-q-2',
      topicId: 'mat-rasyonel-problemler',
      type: 'mcq',
      difficulty: 'kolay',
      prompt: '(−2/3)² + (−1/3) işleminin sonucu aşağıdakilerden hangisidir?',
      options: ['1/9', '−1/9', '7/9', '−5/9'],
      correctIndex: 0,
      hint: 'Negatif sayının çift kuvveti pozitiftir. Sonra paydaları 9’da eşitle!',
      explanation:
        '(−2/3)² = +4/9’dur. −1/3 = −3/9 olarak genişletilir. 4/9 + (−3/9) = 1/9 bulunur.'
    },
    {
      id: 'mat-q-3',
      topicId: 'mat-es-kupler',
      type: 'mcq',
      difficulty: 'orta',
      prompt: '2×2 tabanlı eş küplerden oluşan bir yapının üstten görünüm kat sayıları şöyledir: Sol ön = 4, Sağ ön = 1, Sol arka = 2, Sağ arka = 3. Bu yapının önden görünümünde toplam kaç kare görülür?',
      options: ['5', '6', '7', '10'],
      correctIndex: 2,
      hint: 'Önden bakıldığında her dikey sütundaki en büyük kat sayısı görünür.',
      explanation:
        'Önden görünümde sol sütunun yüksekliği = en büyük(4, 2) = 4 kare; sağ sütunun yüksekliği = en büyük(1, 3) = 3 kare olur. Toplam 4 + 3 = 7 kare görülür.'
    },
    {
      id: 'mat-q-4',
      topicId: 'mat-yuzey-alani',
      type: 'mcq',
      difficulty: 'kolay',
      prompt: 'Ayrıt uzunlukları 5 cm, 4 cm ve 3 cm olan kapalı bir dikdörtgenler prizmasının yüzey alanı kaç cm²’dir?',
      options: ['47', '60', '94', '120'],
      correctIndex: 2,
      hint: 'YA = 2 × (a×b + a×c + b×c) formülünü kullan.',
      explanation:
        'Üç farklı yüz alanı: 5×4 = 20, 5×3 = 15, 4×3 = 12. Toplam = 47 cm². Karşılıklı ikişer yüz olduğundan YA = 2 × 47 = 94 cm²’dir.'
    },
    {
      id: 'mat-q-5',
      topicId: 'mat-yuzey-alani',
      type: 'mcq',
      difficulty: 'zor',
      prompt: 'Taban ayrıtları 6 m ve 4 m, yüksekliği 3 m olan üstü açık bir su deposunun iç yüzeyi boyanacaktır. Boyanacak toplam alan kaç m²’dir?',
      options: ['60', '84', '96', '108'],
      correctIndex: 1,
      hint: 'Depo üstü açık olduğu için üst tabanı (6×4) toplam alana katma!',
      explanation:
        'Taban alanı = 6 × 4 = 24 m². Yan duvarlar = 2×(6×3) + 2×(4×3) = 36 + 24 = 60 m². Toplam boyanacak alan = 24 + 60 = 84 m².'
    },
    {
      id: 'mat-q-6',
      topicId: 'mat-prizma-hacim',
      type: 'mcq',
      difficulty: 'zor',
      prompt: 'Ayrıtları 14 cm, 10 cm ve 9 cm olan dikdörtgenler prizması şeklindeki bir kutuya ayrıtı 3 cm olan küplerden en fazla kaç tane sığar?',
      options: ['36', '42', '46', '48'],
      correctIndex: 0,
      hint: 'Hacimleri bölme! Her bir ayrıtı 3’e bölüp sadece tam kısımlarını çarp.',
      explanation:
        '14 ÷ 3 = 4 (kalan 2), 10 ÷ 3 = 3 (kalan 1), 9 ÷ 3 = 3. En fazla 4 × 3 × 3 = 36 küp sığar.'
    },
    {
      id: 'mat-q-7',
      topicId: 'mat-hacim-birimleri',
      type: 'mcq',
      difficulty: 'orta',
      prompt: '0,025 m³ + 8 dm³ + 500 cm³ işleminin sonucu kaç litredir?',
      options: ['33,5 L', '38 L', '25,5 L', '335 L'],
      correctIndex: 0,
      hint: '1 m³ = 1000 L, 1 dm³ = 1 L ve 1000 cm³ = 1 L eşitliklerini kullan.',
      explanation:
        '0,025 m³ = 25 L; 8 dm³ = 8 L; 500 cm³ = 0,5 L. Toplam = 25 + 8 + 0,5 = 33,5 L.'
    },
    {
      id: 'mat-q-8',
      topicId: 'mat-veri-analizi',
      type: 'mcq',
      difficulty: 'orta',
      prompt: 'Veri grubu: 10, 14, 16, 20. Bu veri grubunun Ortalama Mutlak Sapması (OMS) kaçtır?',
      options: ['2,5', '3', '3,5', '4'],
      correctIndex: 1,
      hint: 'Önce ortalamayı (15) bul, sonra her verinin 15’e uzaklıklarını toplayıp 4’e böl.',
      explanation:
        'Ortalama = (10+14+16+20) ÷ 4 = 60 ÷ 4 = 15. Mutlak sapmalar: |10−15|=5, |14−15|=1, |16−15|=1, |20−15|=5. OMS = (5+1+1+5) ÷ 4 = 12 ÷ 4 = 3.'
    },
    // 4 TRUE/FALSE
    {
      id: 'mat-q-9',
      topicId: 'mat-es-kupler',
      type: 'true_false',
      difficulty: 'kolay',
      prompt: 'Eş küplerden oluşan bir yapının sağdan görünümü ile soldan görünümü her zaman birbirinin yatay simetriğidir.',
      correctBool: true,
      hint: 'Zıt iki yönden (sağ-sol veya ön-arka) bakıldığında ne değişir?',
      explanation:
        'Doğru! Zıt yönlerden bakıldığında kulelerin sağ-sol yerleri aynadaki gibi ters döner; bu yüzden sağdan ve soldan görünümler daima yatay simetriktir.'
    },
    {
      id: 'mat-q-10',
      topicId: 'mat-hacim-birimleri',
      type: 'true_false',
      difficulty: 'kolay',
      prompt: '1 santimetreküp (1 cm³) tam olarak 1 litreye eşittir.',
      correctBool: false,
      hint: 'Kodlamamızı hatırla: "De-Li" ne demekti?',
      explanation:
        'Yanlış! 1 L = 1 dm³’tür. 1 cm³ ise 1 mililitreye (1 mL) eşittir (1 L = 1000 cm³).'
    },
    {
      id: 'mat-q-11',
      topicId: 'mat-prizma-hacim',
      type: 'true_false',
      difficulty: 'orta',
      prompt: 'Bir küpün bir ayrıt uzunluğu 2 katına çıkarılırsa hacmi 8 katına çıkar.',
      correctBool: true,
      hint: 'Ayrıtı 2 cm olan küp ile 4 cm olan küpün hacimlerini karşılaştır.',
      explanation:
        'Doğru! Ayrıt a iken V = a³, ayrıt 2a olduğunda V = (2a)³ = 8a³ olur. Yani hacim 2³ = 8 katına çıkar.'
    },
    {
      id: 'mat-q-12',
      topicId: 'mat-veri-analizi',
      type: 'true_false',
      difficulty: 'orta',
      prompt: 'Aritmetik ortalamaları eşit olan iki sınıftan Ortalama Mutlak Sapması (OMS) daha büyük olan sınıfın notları daha istikrarlıdır.',
      correctBool: false,
      hint: 'OMS, verilerin ortalamadan ne kadar uzaklaştığını (dağınıklığını) ölçer.',
      explanation:
        'Yanlış! OMS büyüdükçe veriler ortalamadan uzaklaşır ve dağınıklaşır. Daha istikrarlı (homojen) grup, OMS’si KÜÇÜK olan gruptur.'
    },
    // 4 FILL_BLANK
    {
      id: 'mat-q-13',
      topicId: 'mat-hacim-birimleri',
      type: 'fill_blank',
      difficulty: 'kolay',
      prompt: '3,6 dm³ = _____ cm³ (Sadece sayıyı yazınız)',
      acceptedAnswers: ['3600', '3.600', '3600 cm³', '3600 cm3'],
      blankPlaceholder: 'Örn: 3600',
      hint: 'dm³’ten cm³’e 1 basamak aşağı inerken 1000 ile çarpılır.',
      explanation: '1 dm³ = 1000 cm³ olduğundan 3,6 × 1000 = 3600 cm³ bulunur.'
    },
    {
      id: 'mat-q-14',
      topicId: 'mat-prizma-hacim',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt: 'Taban ayrıtları 9 cm ve 5 cm olan bir dikdörtgenler prizmasının hacmi 315 cm³ ise yüksekliği _____ cm’dir.',
      acceptedAnswers: ['7', '7 cm'],
      blankPlaceholder: 'Sayı yazınız',
      hint: 'Yükseklik = Hacim ÷ Taban Alanı.',
      explanation: 'Taban alanı = 9 × 5 = 45 cm². Yükseklik = 315 ÷ 45 = 7 cm.'
    },
    {
      id: 'mat-q-15',
      topicId: 'mat-yuzey-alani',
      type: 'fill_blank',
      difficulty: 'kolay',
      prompt: 'Bir ayrıtı 6 cm olan küpün yüzey alanı _____ cm²’dir.',
      acceptedAnswers: ['216', '216 cm²', '216 cm2'],
      blankPlaceholder: 'Sayı yazınız',
      hint: 'Küpün 6 eş kare yüzü vardır: 6 × a².',
      explanation: 'Bir yüzün alanı 6 × 6 = 36 cm². 6 yüzün toplamı = 6 × 36 = 216 cm².'
    },
    {
      id: 'mat-q-16',
      topicId: 'mat-veri-analizi',
      type: 'fill_blank',
      difficulty: 'zor',
      prompt: 'Veri grubu: 12, 18, 15, x, 20. Bu grubun açıklığı 14 olduğuna göre x’in alabileceği EN BÜYÜK doğal sayı değeri _____ olur.',
      acceptedAnswers: ['26'],
      blankPlaceholder: 'Sayı yazınız',
      hint: 'x en büyük değer seçilirse en küçük değer 12 olur; x − 12 = 14.',
      explanation:
        'Bilinen en küçük sayı 12, en büyük sayı 20’dir. x en büyük seçilirse x − 12 = 14 ⇒ x = 26 olur (en küçük seçilseydi 20 − x = 14 ⇒ x = 6 olurdu).'
    },
    // 4 MATCHING
    {
      id: 'mat-q-17',
      topicId: 'mat-hacim-birimleri',
      type: 'matching',
      difficulty: 'kolay',
      prompt: 'Aşağıdaki hacim ve sıvı ölçüsü eşitliklerini doğru şekilde eşleştiriniz.',
      pairs: [
        { left: '1 m³', right: '1000 L' },
        { left: '1 dm³', right: '1 L' },
        { left: '1 cm³', right: '1 mL' },
        { left: '1 L', right: '1000 mL' }
      ],
      hint: '"1 dm³ = 1 L" ve "1 cm³ = 1 mL" altın köprülerini hatırla!',
      explanation: '1 m³ = 1000 dm³ = 1000 L; 1 dm³ = 1 L = 1000 mL; 1 cm³ = 1 mL.'
    },
    {
      id: 'mat-q-18',
      topicId: 'mat-yuzey-alani',
      type: 'matching',
      difficulty: 'orta',
      prompt: 'Geometrik cisimler ile ilgili formülleri eşleştiriniz.',
      pairs: [
        { left: 'Küpün Yüzey Alanı', right: '6 × a²' },
        { left: 'Küpün Hacmi', right: 'a³' },
        { left: 'Dikdörtgenler Prizması Yüzey Alanı', right: '2 × (ab + ac + bc)' },
        { left: 'Dikdörtgenler Prizması Hacmi', right: 'a × b × c' }
      ],
      hint: 'Alan formülleri iki uzunluk çarpımından (kare), hacim formülleri üç uzunluk çarpımından (küp) oluşur.',
      explanation: 'Yüzey alanı dış yüzlerin toplamı, hacim ise üç boyutun çarpımıdır.'
    },
    {
      id: 'mat-q-19',
      topicId: 'mat-veri-analizi',
      type: 'matching',
      difficulty: 'orta',
      prompt: 'İstatistik kavramlarını açıklamalarıyla eşleştiriniz.',
      pairs: [
        { left: 'Aritmetik Ortalama', right: 'Verilerin toplamının veri sayısına bölümü' },
        { left: 'Açıklık', right: 'En büyük değer ile en küçük değer arasındaki fark' },
        { left: 'Ortalama Mutlak Sapma (OMS)', right: 'Verilerin ortalamaya uzaklıklarının ortalaması' },
        { left: 'Kategorik Veri', right: 'Göz rengi veya sevilen spor gibi sözel sınıflama' }
      ],
      hint: 'OMS uzaklıkların ortalaması, açıklık ise iki uç arasındaki farktır.',
      explanation: 'Aritmetik ortalama merkezi eğilim; açıklık ve OMS yayılım ölçüsüdür.'
    },
    {
      id: 'mat-q-20',
      topicId: 'mat-rasyonel-problemler',
      type: 'matching',
      difficulty: 'zor',
      prompt: 'Aşağıdaki rasyonel sayı işlemlerini doğru sonuçlarıyla eşleştiriniz.',
      pairs: [
        { left: '(1 − 1/2) × (1 − 1/3)', right: '1/3' },
        { left: '(−3/4) ÷ (3/8)', right: '−2' },
        { left: '(−1/2)³', right: '−1/8' },
        { left: '2/3 + 5/6', right: '3/2' }
      ],
      hint: 'Bölmede ikinciyi ters çevirip çarp; toplamada paydaları 6’da eşitle.',
      explanation:
        '(1/2)×(2/3) = 1/3; (−3/4)×(8/3) = −2; (−1/2)³ = −1/8; 4/6 + 5/6 = 9/6 = 3/2.'
    }
  ],
  examScenarios: [
    {
      id: 'mat-senaryo-1',
      title: 'MEB Senaryo 1 — Açık Uçlu & Klasik Yazılı',
      subtitle: 'Resmî MEB 2026–2027 Ortak Sınav Formatı (8 Açık Uçlu Soru)',
      durationMinutes: 40,
      difficulty: 'Standart MEB',
      scenarioNote:
        'Bu yazılı MEB ÖDSGM 2026–2027 7. Sınıf Matematik 1. Dönem 2. Yazılı Senaryo 1–2 dağılımına birebir uygundur. Tüm sorularda işlem basamaklarını açıkça yazınız.',
      questions: [
        {
          id: 'mat-s1-q1',
          number: 1,
          points: 12,
          kazanim: 'MAT.7.1.4 — Rasyonel sayı problemleri',
          format: 'open_ended',
          prompt:
            'Kerem 480 TL birikiminin önce 3/8’i ile roman seti, sonra kalan parasının 2/5’i ile kulaklık almıştır. Kerem’in geriye kaç TL parası kalmıştır? İşlem basamaklarını göstererek bulunuz.',
          modelAnswer:
            '1) Roman setine harcanan: 480 × (3/8) = 180 TL\n2) İlk harcamadan sonra kalan: 480 − 180 = 300 TL\n3) Kulaklığa harcanan (kalanın 2/5’i): 300 × (2/5) = 120 TL\n4) Geriye kalan para: 300 − 120 = 180 TL.',
          rubricItems: [
            { label: 'Roman setinin ücretini (180 TL) ve ilk kalan parayı (300 TL) doğru bulma', points: 4 },
            { label: 'Kalan paranın 2/5’ini (120 TL) doğru hesaplama', points: 4 },
            { label: 'Son kalan parayı (180 TL) doğru sonuçlandırma', points: 4 }
          ],
          hint: 'İkinci kesir "kalan paranın" 2/5’i — 480 üzerinden değil 300 üzerinden hesapla!'
        },
        {
          id: 'mat-s1-q2',
          number: 2,
          points: 10,
          kazanim: 'MAT.7.4.1 — Eş küplerle yapılar ve görünümleri',
          format: 'open_ended',
          prompt:
            '2×2 tabanlı eş birim küplerden oluşturulan bir yapının üstten görünüm kat haritası şöyledir:\n• Arka sıra: Sol arka = 1, Sağ arka = 2\n• Ön sıra: Sol ön = 3, Sağ ön = 2\na) Bu yapıda toplam kaç eş küp vardır?\nb) Yapının önden görünümünde toplam kaç kare görülür? Sütun yüksekliklerini belirterek yazınız.',
          modelAnswer:
            'a) Toplam eş küp sayısı = 1 + 2 + 3 + 2 = 8 eş küp.\nb) Önden görünümde sol sütun = en büyük(3, 1) = 3 kare; sağ sütun = en büyük(2, 2) = 2 kare. Toplam 3 + 2 = 5 kare görülür.',
          rubricItems: [
            { label: 'Toplam eş küp sayısını (8) doğru hesaplama', points: 5 },
            { label: 'Önden görünüm sütun yüksekliklerini (3 ve 2) ve toplam kare sayısını (5) doğru bulma', points: 5 }
          ],
          hint: 'Önden bakarken her dikey sütundaki en yüksek kuleyi seç!'
        },
        {
          id: 'mat-s1-q3',
          number: 3,
          points: 12,
          kazanim: 'MAT.7.4.2 — Dikdörtgenler prizmasının yüzey alanı',
          format: 'open_ended',
          prompt:
            'Ayrıt uzunlukları 7 cm, 5 cm ve 4 cm olan kapalı bir dikdörtgenler prizmasının yüzey alanını adım adım hesaplayınız.',
          modelAnswer:
            'Üç farklı yüzün alanları:\n• 7 × 5 = 35 cm²\n• 7 × 4 = 28 cm²\n• 5 × 4 = 20 cm²\nYüzey Alanı = 2 × (35 + 28 + 20) = 2 × 83 = 166 cm².',
          rubricItems: [
            { label: 'Üç farklı yüzün alanlarını (35, 28 ve 20 cm²) doğru bulma', points: 4 },
            { label: 'Toplamı 2 ile çarpma kuralını (2 × 83) doğru kurma', points: 4 },
            { label: 'Sonucu 166 cm² olarak birimle birlikte doğru bulma', points: 4 }
          ],
          hint: 'YA = 2 × (a×b + a×c + b×c) formülünü uygula.'
        },
        {
          id: 'mat-s1-q4',
          number: 4,
          points: 12,
          kazanim: 'MAT.7.4.4 — Dikdörtgenler prizmasının hacim bağıntısı',
          format: 'open_ended',
          prompt:
            'Taban ayrıtları 8 cm ve 5 cm olan bir dikdörtgenler prizmasının hacmi 360 cm³’tür. Bu prizmanın yüksekliği kaç cm’dir?',
          modelAnswer:
            'Taban Alanı = 8 × 5 = 40 cm².\nHacim = Taban Alanı × Yükseklik ⇒ 360 = 40 × h\nh = 360 ÷ 40 = 9 cm.',
          rubricItems: [
            { label: 'Taban alanını (40 cm²) doğru hesaplama', points: 4 },
            { label: 'Hacim = Taban Alanı × Yükseklik bağıntısını doğru kurma', points: 4 },
            { label: 'Yüksekliği 9 cm olarak doğru bulma', points: 4 }
          ],
          hint: 'Önce taban alanını bul, sonra hacmi taban alanına böl.'
        },
        {
          id: 'mat-s1-q5',
          number: 5,
          points: 12,
          kazanim: 'MAT.7.4.5 — Hacim ölçme birimleri',
          format: 'short_answer',
          prompt:
            '0,03 m³ + 25 dm³ − 5000 cm³ işleminin sonucu kaç litredir? (Dönüşümleri gösteriniz.)',
          acceptedAnswers: ['50', '50 L', '50 litre'],
          modelAnswer:
            '• 0,03 m³ = 0,03 × 1000 = 30 dm³ = 30 L\n• 25 dm³ = 25 L\n• 5000 cm³ = 5000 ÷ 1000 = 5 dm³ = 5 L\nİşlem: 30 + 25 − 5 = 50 L.',
          rubricItems: [
            { label: '0,03 m³ = 30 L dönüşümünü doğru yapma', points: 4 },
            { label: '5000 cm³ = 5 L ve 25 dm³ = 25 L dönüşümlerini doğru yapma', points: 4 },
            { label: 'Sonucu 50 L olarak doğru bulma', points: 4 }
          ],
          hint: '1 m³ = 1000 L, 1 dm³ = 1 L ve 1000 cm³ = 1 L.'
        },
        {
          id: 'mat-s1-q6',
          number: 6,
          points: 14,
          kazanim: 'MAT.7.4.6 — Yüzey alanı ve hacim problemleri',
          format: 'open_ended',
          prompt:
            'Taban ayrıtları 6 m ve 4 m, yüksekliği 3 m olan üstü açık dikdörtgenler prizması şeklindeki bir su deposu için:\na) Deponun iç yüzey (taban + 4 yan duvar) alanı kaç m²’dir?\nb) Bu depo tamamen doldurulduğunda en fazla kaç litre su alır?',
          modelAnswer:
            'a) Taban = 6 × 4 = 24 m²; Ön-arka duvarlar = 2 × (6 × 3) = 36 m²; Sağ-sol duvarlar = 2 × (4 × 3) = 24 m². Toplam iç yüzey alanı = 24 + 36 + 24 = 84 m².\nb) Hacim = 6 × 4 × 3 = 72 m³. 1 m³ = 1000 L olduğundan 72 × 1000 = 72 000 litre su alır.',
          rubricItems: [
            { label: 'Üstü açık deponun iç yüzey alanını (84 m²) doğru bulma', points: 7 },
            { label: 'Hacmi (72 m³) bulup litreye (72 000 L) doğru çevirme', points: 7 }
          ],
          hint: 'a şıkkında sadece 1 taban al; b şıkkında m³ bulduktan sonra 1000 ile çarp!'
        },
        {
          id: 'mat-s1-q7',
          number: 7,
          points: 16,
          kazanim: 'MAT.7.6.1 — Veri analizi ve Ortalama Mutlak Sapma',
          format: 'open_ended',
          prompt:
            'Ecem’in 5 gün boyunca okuduğu sayfa sayıları sırasıyla: 20, 26, 24, 30, 25.\na) Bu veri grubunun aritmetik ortalamasını bulunuz.\nb) Açıklığını bulunuz.\nc) Ortalama Mutlak Sapmasını (OMS) adım adım hesaplayınız.',
          modelAnswer:
            'a) Aritmetik Ortalama = (20 + 26 + 24 + 30 + 25) ÷ 5 = 125 ÷ 5 = 25.\nb) Açıklık = 30 − 20 = 10.\nc) Mutlak sapmalar: |20−25|=5, |26−25|=1, |24−25|=1, |30−25|=5, |25−25|=0.\nOMS = (5 + 1 + 1 + 5 + 0) ÷ 5 = 12 ÷ 5 = 2,4.',
          rubricItems: [
            { label: 'Aritmetik ortalamayı (25) doğru hesaplama', points: 5 },
            { label: 'Açıklığı (10) doğru bulma', points: 3 },
            { label: '5 mutlak sapmayı doğru bulup OMS’yi (2,4) doğru hesaplama', points: 8 }
          ],
          hint: 'Mutlak sapmaların hepsi pozitiftir (veya 0); toplamlarını 5’e bölmeyi unutma!'
        },
        {
          id: 'mat-s1-q8',
          number: 8,
          points: 12,
          kazanim: 'MAT.7.6.2 — Hazır veri yorumlarını tartışma',
          format: 'open_ended',
          prompt:
            'Bir okulda araştırma yapan bir öğrenci yalnızca okul basketbol takımındaki 5 öğrencinin boyunu ölçüp ortalamayı 172 cm bulmuş ve okul panosuna "Okulumuzdaki tüm 7. sınıf öğrencilerinin boy ortalaması 172 cm’dir!" yazmıştır. Bu istatistiksel yorumdaki iki temel hatayı gerekçeleriyle yazınız.',
          modelAnswer:
            '1. Yanlı örneklem seçimi: Basketbol takımı genellikle uzun boylu öğrencilerden oluştuğu için okulun tüm 7. sınıflarını (evreni) temsil etmez.\n2. Yetersiz örneklem büyüklüğü: Sadece 5 kişiden alınan veri, tüm okul hakkında genelleme yapmak için çok küçüktür.',
          rubricItems: [
            { label: 'Örneklemin yanlı olduğunu (basketbol takımının evreni temsil etmediğini) belirtme', points: 6 },
            { label: '5 kişinin tüm okul için genelleme yapmaya yetersiz (çok küçük örneklem) olduğunu açıklama', points: 6 }
          ],
          hint: 'Basketbol takımındaki öğrenciler tüm okulu tarafsız temsil eder mi? 5 kişi yeterli mi?'
        }
      ]
    },
    {
      id: 'mat-senaryo-2',
      title: 'MEB Senaryo 2 — Karma & Zorlayıcı Prova',
      subtitle: 'Test + D/Y + Boşluk Doldurma + Zorlayıcı Açık Uçlu (9 Soru)',
      durationMinutes: 40,
      difficulty: 'Zorlayıcı Prova',
      scenarioNote:
        'Okul yazılılarında öğretmenlerin en çok sevdiği tuzaklı soru tiplerini (ayrıt bölme, su yüksekliği, OMS karşılaştırma, yanıltıcı grafik) bir araya getiren zorlayıcı karma prova!',
      questions: [
        {
          id: 'mat-s2-q1',
          number: 1,
          points: 10,
          kazanim: 'MAT.7.1.4 — Rasyonel sayılarla çok adımlı işlemler',
          format: 'mcq',
          prompt: '(1 − 1/3) × (1 − 1/4) ÷ (1/2) işleminin sonucu kaçtır?',
          options: ['1/4', '1/2', '1', '2'],
          correctIndex: 2,
          modelAnswer: '(2/3) × (3/4) ÷ (1/2) = (1/2) × 2 = 1. Doğru seçenek C (1).',
          hint: 'Önce parantez içlerini yap, sonra sadeleştirip 1/2’ye böl (yani 2 ile çarp).'
        },
        {
          id: 'mat-s2-q2',
          number: 2,
          points: 8,
          kazanim: 'MAT.7.4.1 — Eş küplerle yapılar ve görünümleri',
          format: 'true_false',
          prompt:
            'Eş küplerle oluşturulan bir yapının önden görünümü ile arkadan görünümü her zaman birbirinin yatay simetriğidir.',
          correctBool: true,
          modelAnswer: 'Doğru. Ön ve arka zıt yönlerdir; birinin sağındaki kule diğerinde solda görünür.',
          hint: 'Bir bina maketine önce önden, sonra tam arkasından baktığını hayal et.'
        },
        {
          id: 'mat-s2-q3',
          number: 3,
          points: 10,
          kazanim: 'MAT.7.4.5 — Hacim ve sıvı ölçme birimleri',
          format: 'fill_blank',
          prompt: '4,5 dm³ + 750 cm³ = _____ mL (Sadece sayıyı yazınız)',
          acceptedAnswers: ['5250', '5.250', '5250 mL', '5250 ml'],
          modelAnswer: '4,5 dm³ = 4,5 L = 4500 mL; 750 cm³ = 750 mL. Toplam = 4500 + 750 = 5250 mL.',
          hint: '1 dm³ = 1000 mL ve 1 cm³ = 1 mL!'
        },
        {
          id: 'mat-s2-q4',
          number: 4,
          points: 10,
          kazanim: 'MAT.7.4.2 — Küp ve prizma yüzey alanı karşılaştırma',
          format: 'mcq',
          prompt:
            'Bir ayrıtı 5 cm olan küpün yüzey alanı ile ayrıtları 4 cm, 5 cm ve 6 cm olan dikdörtgenler prizmasının yüzey alanı arasındaki fark kaç cm²’dir?',
          options: ['0', '2', '4', '8'],
          correctIndex: 1,
          modelAnswer:
            'Küp YA = 6 × 5² = 150 cm². Prizma YA = 2 × (4×5 + 4×6 + 5×6) = 2 × (20 + 24 + 30) = 148 cm². Fark = 150 − 148 = 2 cm². Doğru seçenek B.',
          hint: 'İki cismin yüzey alanlarını ayrı ayrı hesaplayıp farkını al.'
        },
        {
          id: 'mat-s2-q5',
          number: 5,
          points: 10,
          kazanim: 'MAT.7.4.3 — Hacmi eş nesnelerle yorumlama',
          format: 'short_answer',
          prompt:
            'Birim küplerle oluşturulan bir dikdörtgenler prizmasının tabanında 4×5 birim küp vardır ve yüksekliği 6 kattır. Bu prizmanın üstüne aynı birim küplerden 2 tam kat daha eklenirse son hacim kaç birim küp olur?',
          acceptedAnswers: ['160', '160 birim küp', '160 br³', '160 br3'],
          modelAnswer:
            '1 katta 4 × 5 = 20 birim küp vardır. 6 + 2 = 8 kat olunca toplam hacim 20 × 8 = 160 birim küp olur.',
          rubricItems: [
            { label: '1 kattaki küp sayısını (20) ve toplam kat sayısını (8) doğru belirleme', points: 5 },
            { label: 'Son hacmi 160 birim küp olarak doğru bulma', points: 5 }
          ],
          hint: 'Toplam kat sayısı 6 + 2 = 8 oluyor!'
        },
        {
          id: 'mat-s2-q6',
          number: 6,
          points: 14,
          kazanim: 'MAT.7.4.6 — Günlük hayat paketleme problemi',
          format: 'open_ended',
          prompt:
            'Ayrıtları 15 cm, 12 cm ve 10 cm olan dikdörtgenler prizması şeklindeki bir kutunun içine ayrıtı 3 cm olan küp şeklindeki lokum kutularından en fazla kaç adet yerleştirilebilir? Neden hacimleri doğrudan bölmediğinizi de kısaca açıklayınız.',
          modelAnswer:
            'Her ayrıt boyunca sığan kutu sayıları:\n• 15 ÷ 3 = 5 adet\n• 12 ÷ 3 = 4 adet\n• 10 ÷ 3 = 3 adet (1 cm boşluk kalır, kutular kesilemez)\nToplam = 5 × 4 × 3 = 60 adet lokum kutusu sığar.\nAçıklama: 10 cm, 3 cm’ye tam bölünmediği için üstte 1 cm kullanılmaz boşluk kalır; hacimleri doğrudan bölmek (1800 ÷ 27 = 66) bu boşluğu hesaba katmadığı için hatalı olur.',
          rubricItems: [
            { label: 'Her ayrıt için 5, 4 ve 3 değerlerini doğru bulma', points: 5 },
            { label: 'Toplam 5 × 4 × 3 = 60 adet sonucunu doğru hesaplama', points: 5 },
            { label: '10 cm’lik ayrıtta 1 cm boşluk kaldığı için hacim bölmenin hatalı olacağını açıklama', points: 4 }
          ],
          hint: '10 ÷ 3 işleminde kalan 1 cm’ye yeni küp sığmaz!'
        },
        {
          id: 'mat-s2-q7',
          number: 7,
          points: 14,
          kazanim: 'MAT.7.4.6 & MAT.7.4.5 — Su yüksekliği ve litre problemi',
          format: 'open_ended',
          prompt:
            'Taban ayrıtları 20 cm ve 15 cm, yüksekliği 25 cm olan dikdörtgenler prizması şeklindeki kapta 4,5 litre su bulunmaktadır.\na) Suyun kaptaki yüksekliği kaç cm’dir?\nb) Kabın tamamen dolması için kaç litre daha su eklenmelidir?',
          modelAnswer:
            'a) 4,5 L = 4,5 dm³ = 4500 cm³. Taban alanı = 20 × 15 = 300 cm². Su yüksekliği = 4500 ÷ 300 = 15 cm.\nb) Boş yükseklik = 25 − 15 = 10 cm. Gerekli su = 300 × 10 = 3000 cm³ = 3 litre. (Alternatif: Toplam hacim 300 × 25 = 7500 cm³ = 7,5 L; 7,5 − 4,5 = 3 L.)',
          rubricItems: [
            { label: '4,5 L = 4500 cm³ dönüşümünü doğru yapma', points: 4 },
            { label: 'Taban alanından su yüksekliğini (15 cm) doğru hesaplama', points: 5 },
            { label: 'Gerekli ek su miktarını (3 litre) doğru bulma', points: 5 }
          ],
          hint: 'Önce 4,5 litreyi cm³’e çevir (×1000), sonra taban alanına böl!'
        },
        {
          id: 'mat-s2-q8',
          number: 8,
          points: 14,
          kazanim: 'MAT.7.6.1 — Veri dağılımlarını OMS ile karşılaştırma',
          format: 'open_ended',
          prompt:
            'İki sınıfın matematik yazılısından seçilen 5’er öğrencisinin puanları:\n• 7-A: 70, 75, 80, 85, 90\n• 7-B: 50, 80, 80, 90, 100\nHer iki sınıfın aritmetik ortalamasını ve Ortalama Mutlak Sapmasını (OMS) hesaplayarak hangi sınıfın daha homojen (istikrarlı) olduğunu yazınız.',
          modelAnswer:
            '• 7-A Ortalama = 400 ÷ 5 = 80. Sapmalar: 10, 5, 0, 5, 10 → OMS = 30 ÷ 5 = 6.\n• 7-B Ortalama = 400 ÷ 5 = 80. Sapmalar: 30, 0, 0, 10, 20 → OMS = 60 ÷ 5 = 12.\nKarar: İki sınıfın ortalaması eşit (80) olsa da 7-A’nın OMS’si (6) 7-B’den (12) daha küçük olduğu için 7-A daha homojen ve istikrarlıdır.',
          rubricItems: [
            { label: 'Her iki sınıfın aritmetik ortalamasını (80) doğru bulma', points: 4 },
            { label: '7-A (6) ve 7-B (12) OMS değerlerini doğru hesaplama', points: 5 },
            { label: 'OMS’si küçük olan 7-A’nın daha homojen olduğunu gerekçesiyle yazma', points: 5 }
          ],
          hint: 'Ortalamalar eşit çıkacak; farkı OMS belirleyecek!'
        },
        {
          id: 'mat-s2-q9',
          number: 9,
          points: 10,
          kazanim: 'MAT.7.6.2 — Yanıltıcı grafikleri eleştirel değerlendirme',
          format: 'open_ended',
          prompt:
            'Bir reklam broşüründe A markasının 1020, B markasının 1000 ürün sattığı sütun grafiğiyle gösterilmiştir. Ancak dikey eksen 0 yerine 990’dan başlatıldığı için A markasının sütunu B markasının tam 3 katı uzunlukta görünmektedir. Bu grafiğin neden yanıltıcı olduğunu matematiksel gerekçesiyle açıklayınız.',
          modelAnswer:
            'Eksen 990’dan başladığı için A’nın sütunu 1020 − 990 = 30 birim, B’nin sütunu 1000 − 990 = 10 birim çizilmiştir (3 kat gibi görünür). Oysa gerçek satış farkı yalnızca 20 üründür (yaklaşık %2 fark). Dikey eksenin 0’dan başlamaması veriyi olduğundan çok daha farklı göstererek okuyucuyu yanıltır.',
          rubricItems: [
            { label: 'Dikey eksenin 0’dan başlamamasının görsel abartmaya (3 kat algısına) yol açtığını belirtme', points: 5 },
            { label: 'Gerçek farkın sadece 20 ürün (1020 ve 1000’in çok yakın) olduğunu sayısal gerekçeyle gösterme', points: 5 }
          ],
          hint: '990’dan başlayan eksende 1020 ile 1000’in yükseklikleri kaç birim çizilir, gerçekte fark ne kadar?'
        }
      ]
    }
  ]
};

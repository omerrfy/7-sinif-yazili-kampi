import type { SubjectData } from '../types/curriculum';

export const matematikData: SubjectData = {
  id: 'matematik',
  name: 'Matematik',
  shortName: 'Matematik',
  emoji: '📐',
  tagline: 'Senaryo 5’in 7 altın sorusunu fethet — rasyonel problemler, prizmalar ve hacimler cebinde!',
  accentColor: '#6366f1',
  gradient: 'from-indigo-500 to-blue-600',
  examScopeNote:
    'Okulunuzun 2026–2027 MEB 7. Sınıf Matematik 1. Dönem 2. Ortak Yazılı Senaryo 5 (7 Soru) tablosuna %100 uyarlanmıştır: 2× Rasyonel Sayı Problemleri (MAT.7.1.4), 1× Hacmi Eş Nesnelerle Yorumlama (MAT.7.4.3), 1× Prizmanın Hacim Bağıntısı (MAT.7.4.4), 1× Hacim Ölçme Birimleri (MAT.7.4.5) ve 2× Yüzey Alanı & Hacim Günlük Hayat Problemleri (MAT.7.4.6). Senaryo 5’te 0 soru gelen Eş Küpler (MAT.7.4.1) ve Veri Analizi / OMS (MAT.7.6.1–7.6.2) konuları bu sınav için erişime kapatılmıştır.',
  topics: [
    {
      id: 'mat-rasyonel-problemler',
      unitNumber: 1,
      unitTitle: 'Tema 1: Sayılar ve Nicelikler (1)',
      title: 'Rasyonel Sayılarla İşlemler ve Gerçek Yaşam Problemleri',
      emoji: '🧮',
      examWeight: 'Çok Yüksek',
      mebKazanimi: 'MAT.7.1.4 — Rasyonel sayılar ve işlemler içeren gerçek yaşam problemlerini çözebilme (Senaryo 5: 2 Soru!)',
      summaryPoints: [
        'Senaryo 5’in lokomotif kazanımı: Yazılıda tam 2 soru doğrudan bu konudan gelir! Hem tam sayılarla (sıcaklık, yükseklik, asansör, sapma tablosu) hem kesirlerle gerçek yaşam problemlerine hazır ol.',
        'Sıcaklık ve yükseklik farklarında çıkarma kuralına dikkat: +223 m ile −675 m arasındaki fark (+223) − (−675) = 223 + 675 = 898 m’dir (eksi eksi artı olur!).',
        '"Kalanın kesri" stratejisi: Önce ilk harcananı 1 tamdan çıkarıp kalanı bul, sonra kalan kesri ikinci kesirle ÇARP! (Örn. 1/5’i gidince 4/5 kalır; kalanın 3/4’ü = (4/5)×(3/4) = 3/5.)',
        'Kaba su ekleme sorularında iki doluluk kesri arasındaki fark, eklenen suya eşittir (ör. 1/4’ten 2/3’e çıktıysa eklenen su = 2/3 − 1/4 = 5/12’dir).',
        'Kat problemlerinde (ör. yağ kütlesi tenekenin 6 katıysa) tenekeye 1 kat, yağa 6 kat ver → toplam 7 kat! Raf/şişe doldurma sorularında ise bölme yapıp sığan tam adedi al!'
      ],
      keyTerms: [
        {
          term: 'Kalanın Kesri',
          definition: 'Bütünden ilk kullanılan kısım çıkarıldıktan sonra kalan payın belirli bir kesrini bulmak için yapılan çarpma işlemidir.'
        },
        {
          term: 'Sıfır (0) Çarpım Tuzağı',
          definition: 'Sayı doğrusunda negatiften pozitife kadar tüm tam sayıların çarpımı sorulursa arada 0 bulunduğundan sonuç daima 0 olur!'
        },
        {
          term: 'Sapma Tablosu',
          definition: 'Hedef değerden (ör. 250 g paket) fazla (+) ve eksik (−) değerlerin işaretli toplamıyla net farkı bulma yöntemidir.'
        },
        {
          term: 'Ters İşlem & Kat Modeli',
          definition: 'Sonuçtan başa dönerek (asansör/harçlık) veya nesneleri "1 kat, 6 kat" şeklinde bölerek bilinmeyeni bulma tekniğidir.'
        }
      ],
      examTips: [
        'Hocanın Favori Tuzağı! "−6 ile +3 arasındaki tam sayıların çarpımı kaçtır?" sorusunda saatlerce çarpma yapma — aralarında 0 olduğu için cevap saniyesinde 0!',
        'Derin dondurucu veya dağa tırmanma sorularında önce toplam sıcaklık/yükseklik farkını bul, sonra adım sayısına bölüp süre/derece ile çarp!',
        'Kitap rafına kesirli kalınlıkta (ör. 1 3/4 cm) kitap sığdırma sorularında raf uzunluğunu kalınlığa böl ve sadece TAM KISMI al (kitap kesilmez!).'
      ],
      workedExamples: [
        {
          question:
            'Sıcaklığı +15 °C olan bir derin dondurucu çalıştırıldığında sıcaklığı her 5 dakikada 3 °C azalmaktadır. Dondurucunun sıcaklığı kaç dakika sonra −18 °C olur?',
          solution:
            '1. Adım (Toplam sıcaklık değişimi): (+15) − (−18) = 15 + 18 = 33 °C azalmalı.\n2. Adım (Kaç kez 3 °C düşecek?): 33 ÷ 3 = 11 adım.\n3. Adım (Toplam süre): Her adım 5 dakika olduğundan 11 × 5 = 55 dakika.',
          tip: 'Sağlama yap: 55 dakikada 11 kez 3 °C düşer → 15 − 33 = −18 °C! Eksiksiz doğru.'
        },
        {
          question:
            'Bir su deposunun 1/4’ü doludur. Depoya 25 litre daha su eklendiğinde deponun 2/3’ü doluyor. Bu deponun tamamı kaç litre su alır?',
          solution:
            '1. Adım (Eklenen suyun kesri): 2/3 − 1/4 = 8/12 − 3/12 = 5/12.\n2. Adım (Birim kesri bulma): Deponun 5/12’si 25 litre ise 1/12’si = 25 ÷ 5 = 5 litredir.\n3. Adım (Deponun tamamı): 12 × 5 = 60 litre.',
          tip: 'Kontrol et: 60’ın 1/4’ü 15 L; 15 + 25 = 40 L; 40/60 sadeleşince 2/3 eder!'
        }
      ],
      flashcards: [
        {
          id: 'mat-fc-1',
          front: 'Sayı doğrusunda −6 ile +3 arasındaki tüm tam sayıların çarpımı kaçtır?',
          back: '0! Çünkü bu aralıkta 0 tam sayısı bulunur ve 0 yutan elemandır.',
          tag: 'Hoca Tuzağı'
        },
        {
          id: 'mat-fc-2',
          front: 'Deniz seviyesinin 675 m altı (−675 m) ile 223 m üstü (+223 m) arasındaki fark kaç metredir?',
          back: '(+223) − (−675) = 223 + 675 = 898 metre!',
          tag: 'Tam Sayılar'
        },
        {
          id: 'mat-fc-3',
          front: 'Bir bütünün 1/5’i harcanıp kalanın 3/4’ü harcanırsa geriye bütünün kaçta kaçı kalır?',
          back: 'Kalan = 4/5; ikinci harcanan = (4/5)×(3/4) = 3/5; toplam harcanan 4/5 → geriye 1/5 kalır.',
          tag: 'Kalanın Kesri'
        },
        {
          id: 'mat-fc-4',
          front: 'İçindeki yağ, boş tenekenin 6 katı ağırlığındaysa dolu teneke toplam kaç kattır?',
          back: '1 kat (teneke) + 6 kat (yağ) = 7 kat! Toplam kütleyi 7’ye bölerek boş tenekeyi bulursun.',
          tag: 'Kat Problemi'
        },
        {
          id: 'mat-fc-5',
          front: '25 cm’lik rafa 1 3/4 cm kalınlığında en fazla kaç kitap sığar?',
          back: '25 ÷ (7/4) = 100/7 = 14,28... → kitap kesilemeyeceği için en fazla 14 kitap sığar.',
          tag: 'Bölme & Tam Kısım'
        }
      ]
    },
    {
      id: 'mat-yuzey-alani',
      unitNumber: 2,
      unitTitle: 'Tema 2: Geometrik Nicelikler (1)',
      title: 'Dikdörtgenler Prizmasının Yüzey Alanı ve Kaplama Problemleri',
      emoji: '📦',
      examWeight: 'Yüksek',
      mebKazanimi: 'MAT.7.4.2 & MAT.7.4.6 — Dikdörtgenler prizmasının yüzey alanı, ayrıt toplamı ve günlük hayat kaplama problemleri',
      summaryPoints: [
        'Dikdörtgenler prizmasının 6 yüzü (3 çift eş dikdörtgen), 12 ayrıtı (her ayrıttan 4’er adet) ve 8 köşesi vardır. Tüm ayrıt uzunlukları toplamı = 4 × (a + b + h).',
        'Kapalı dikdörtgenler prizmasının yüzey alanı: YA = 2 × (a×b + a×h + b×h). Kare prizmada (taban a×a): YA = 2a² + 4ah. Küpte: YA = 6a².',
        'Üstü açık havuz, akvaryum veya kapaksız kutu sorularında yalnızca 1 taban + 4 yan duvar (toplam 5 yüz) hesaplanır: YA_açık = a×b + 2ah + 2bh.',
        'Bir prizma ortadan kesilip iki eş parçaya ayrıldığında, kesim yüzeyinde 2 YENİ yüz açığa çıkar; bu yüzden iki parçanın toplam yüzey alanı ilk prizmadan büyük olur!',
        'Sim, boya veya kâğıt kaplama problemlerinde (ör. her 100 cm² için 4 g sim) önce toplam yüzey alanını bul, sonra 100’e bölüp birim miktarla çarp!'
      ],
      keyTerms: [
        {
          term: 'Ayrıt Uzunlukları Toplamı',
          definition: 'Bir prizmada her ayrıttan 4’er tane bulunduğu için 4 × (a + b + h) formülüyle hesaplanan toplam kenar uzunluğudur.'
        },
        {
          term: 'Yüzey Alanı (YA)',
          definition: 'Üç boyutlu cismin tüm dış yüzlerinin alanları toplamıdır; kapalı prizmada 2 × (ab + ah + bh) ile bulunur.'
        },
        {
          term: 'Kare Prizma Yüzey Alanı',
          definition: 'Alt ve üst tabanı a×a kare, 4 yan yüzü a×h dikdörtgen olan prizmanın yüzey alanıdır: 2a² + 4ah.'
        },
        {
          term: 'Üstü Açık Yüzey',
          definition: 'Havuz veya açık kutu gibi 5 yüzlü yapılarda üst taban çıkarılarak bulunan alandır: ab + 2ah + 2bh.'
        }
      ],
      examTips: [
        'Hocanın Favori Tuzağı! "Kutu etrafına kurdele bağlamak" veya "telden iskelet yapmak" soruluyorsa YÜZEY ALANI değil, AYRIT UZUNLUKLARI TOPLAMI [4×(a+b+h)] hesaplanır!',
        'Üstü açık havuz/akvaryum sorularında 2×(ab+ah+bh) yazıp bırakma; mutlaka bir kez taban alanını (a×b) çıkar!',
        'Bir kare prizma tabana paralel kesilip iki eş parçaya bölünürse toplam yüzey alanı tam 2 × (taban alanı) kadar artar!'
      ],
      workedExamples: [
        {
          question:
            'Taban ayrıtı 10 cm, yüksekliği 5 cm olan kapalı bir kare prizma hediye kutusunun tamamı simle kaplanacaktır. Her 100 cm² yüzey için 4 gram sim kullanıldığına göre toplam kaç gram sim gerekir?',
          solution:
            '1. Adım (Alt ve üst kare tabanlar): 2 × (10 × 10) = 200 cm².\n2. Adım (4 eş yan yüz): 4 × (10 × 5) = 200 cm².\n3. Adım (Toplam yüzey alanı): 200 + 200 = 400 cm².\n4. Adım (Gerekli sim): (400 ÷ 100) × 4 = 4 × 4 = 16 gram sim.',
          tip: 'Kare prizmada 2 kare + 4 eş dikdörtgen formülü (2a² + 4ah) işlemi çok hızlandırır!'
        },
        {
          question:
            'Taban ayrıtları 10 m ve 6 m, derinliği 2 m olan üstü açık bir yüzme havuzunun tabanı ve iç duvarları fayansla kaplanacaktır. Toplam kaç m² fayans gerekir?',
          solution:
            '1. Adım (Taban — 1 adet): 10 × 6 = 60 m².\n2. Adım (Uzun duvarlar — 2 adet): 2 × (10 × 2) = 40 m².\n3. Adım (Kısa duvarlar — 2 adet): 2 × (6 × 2) = 24 m².\n4. Adım (Toplam): 60 + 40 + 24 = 124 m² fayans.',
          tip: 'Sağlama: Kapalı olsaydı 2×(60+20+12) = 184 m²; üst taban 60 m² çıkınca 184 − 60 = 124 m²!'
        }
      ],
      flashcards: [
        {
          id: 'mat-fc-6',
          front: 'Ayrıtları a, b, h olan dikdörtgenler prizmasının tüm ayrıtları toplamı formülü nedir?',
          back: '4 × (a + b + h). Çünkü her ayrıt uzunluğundan 4’er adet vardır (toplam 12 ayrıt).',
          tag: 'Ayrıt Toplamı'
        },
        {
          id: 'mat-fc-7',
          front: 'Ayrıtları 6 cm, 4 cm, 5 cm olan kapalı prizmanın yüzey alanı kaç cm²’dir?',
          back: '2 × (24 + 30 + 20) = 2 × 74 = 148 cm².',
          tag: 'Yüzey Alanı'
        },
        {
          id: 'mat-fc-8',
          front: 'Bir prizma ortadan iki eş parçaya kesilirse toplam yüzey alanı nasıl değişir?',
          back: 'ARTAR! Kesim yerinden 2 yeni yüzey açığa çıktığı için toplam yüzey alanı büyür.',
          tag: 'Hoca Tuzağı'
        },
        {
          id: 'mat-fc-9',
          front: 'Üstü açık prizma yüzey alanı nasıl bulunur?',
          back: 'Kapalı yüzey alanından 1 taban alanı çıkarılır: a×b + 2×a×h + 2×b×h (toplam 5 yüz).',
          tag: 'Günlük Hayat'
        },
        {
          id: 'mat-fc-10',
          front: 'Taban ayrıtı 4 cm, yüksekliği 10 cm olan kapalı kare prizmanın yüzey alanı kaç cm²’dir?',
          back: '2×(4×4) + 4×(4×10) = 32 + 160 = 192 cm².',
          tag: 'Kare Prizma'
        }
      ]
    },
    {
      id: 'mat-prizma-hacim',
      unitNumber: 2,
      unitTitle: 'Tema 2: Geometrik Nicelikler (1)',
      title: 'Dikdörtgenler Prizmasının Hacmi, Eş Küpler ve Hacim Problemleri',
      emoji: '📐',
      examWeight: 'Çok Yüksek',
      mebKazanimi: 'MAT.7.4.3, MAT.7.4.4, MAT.7.4.6 — Hacmi eş nesnelerle yorumlama, hacim bağıntısı ve problemler (Senaryo 5: 3–4 Soru!)',
      summaryPoints: [
        'Birim küp yorumu (MAT.7.4.3): Bir prizmanın içini boşluksuz dolduran eş birim küp sayısı hacmidir. Kısmen dolu prizmada "kaç birim küpe daha ihtiyaç var?" = Toplam Kapasite − Mevcut Küp!',
        'Hacim bağıntısı (MAT.7.4.4): V = Taban Alanı × Yükseklik = a × b × h. Kare tabanın çevresi verilmişse önce 4’e bölüp kenarı (a) bul, sonra a × a × h yap! Eksik ayrıt: x = V ÷ (bilinen iki ayrıtın çarpımı).',
        'Ayrıt değişimi kuralı: Prizmanın YALNIZCA bir ayrıtı 3 katına çıkarsa hacmi 3 katına çıkar; ama bir küpün TÜM ayrıtları 3 katına çıkarsa hacmi 3³ = 27 katına çıkar!',
        'Kesip çıkarma problemleri: Bir bloktan köşe prizması veya 3 cm ayrıtlı 20 küp kesilip çıkarıldığında: Kalan Hacim = İlk Hacim − Çıkarılan Parçaların Toplam Hacmi.',
        'Kutu içine küçük küp yerleştirme (ayrıt bölme!): Her ayrıtı küçük küpün ayrıtına ayrı ayrı böl, sadece TAM KISIMLARI çarp! (15÷2 = 7 gibi — küpler kesilemez!)'
      ],
      keyTerms: [
        {
          term: 'Hacim Bağıntısı (V)',
          definition: 'Dikdörtgenler prizmasında V = Taban Alanı × Yükseklik = a × b × h; küpte V = a³’tür.'
        },
        {
          term: 'Eksik Birim Küp',
          definition: 'Kısmen doldurulmuş bir prizmayı tam doldurmak için gereken küp sayısıdır: (a × b × h) − mevcut küp.'
        },
        {
          term: 'Ayrıt Bölme Yöntemi',
          definition: 'Büyük koliye küçük kutular yerleştirilirken her boyutun ayrı ayrı bölünüp tam kısımlarının çarpılmasıdır.'
        },
        {
          term: 'Artan Küp Problemi',
          definition: 'Verilen küp sayısından (ör. 40) yapılabilecek en büyük tam küp (3³ = 27) çıkarılarak kalan küpü bulmadır.'
        }
      ],
      examTips: [
        'Hocanın Favori Tuzağı! "36 (veya 40) eş küpten en büyük küp yapılınca kaç küp artar?" sorularında tam küp sayılarını (1, 8, 27, 64, 125) hemen hatırla: 36 − 27 = 9 artar!',
        'Kutu içine 2 cm’lik veya 3 cm’lik küpler sığdırma sorularında ayrıtlar tam bölünmüyorsa ASLA hacimleri bölme! Her ayrıtı ayrı ayrı bölüp tam kısımları çarp!',
        'Kare taban çevresi 20 cm dendiğinde 20’yi kenar sanma! Karede 4 kenar olduğundan önce 20 ÷ 4 = 5 cm bul, sonra 5 × 5 × h hesapla!'
      ],
      workedExamples: [
        {
          question:
            'Ayrıtları 15 cm, 12 cm ve 6 cm olan dikdörtgenler prizması şeklindeki ahşap bloktan, bir ayrıtı 3 cm olan 20 adet küp kesilip çıkarılıyor. Geriye kalan bloğun hacmi kaç cm³’tür?',
          solution:
            '1. Adım (Başlangıç hacmi): V_ilk = 15 × 12 × 6 = 1080 cm³.\n2. Adım (1 küçük küpün hacmi): 3 × 3 × 3 = 27 cm³.\n3. Adım (20 küçük küpün toplam hacmi): 20 × 27 = 540 cm³.\n4. Adım (Kalan hacim): 1080 − 540 = 540 cm³.',
          tip: 'Çıkarılan 20 küp toplam bloğun tam yarısı (540 cm³) kadar hacim kaplıyor!'
        },
        {
          question:
            'Ayrıtları 15 cm, 10 cm ve 9 cm olan bir kutuya, bir ayrıtı 2 cm olan küp şeklindeki silgilerden en fazla kaç tane sığar?',
          solution:
            '1. Adım: Her ayrıt boyunca tam sığan silgi sayısını bulalım:\n• 15 ÷ 2 = 7 adet (1 cm boşluk kalır)\n• 10 ÷ 2 = 5 adet\n• 9 ÷ 2 = 4 adet (1 cm boşluk kalır)\n2. Adım: Çarpalım → 7 × 5 × 4 = 140 adet silgi.',
          tip: 'Dikkat: Hacimleri doğrudan bölseydin 1350 ÷ 8 = 168 çıkardı ama silgileri kesemeyeceğin için doğru cevap 140’tır!'
        }
      ],
      flashcards: [
        {
          id: 'mat-fc-11',
          front: 'Taban çevresi 20 cm olan kare prizmanın yüksekliği 12 cm ise hacmi kaç cm³’tür?',
          back: 'Bir kenar = 20 ÷ 4 = 5 cm. Hacim = 5 × 5 × 12 = 300 cm³.',
          tag: 'Kare Prizma'
        },
        {
          id: 'mat-fc-12',
          front: 'Bir dikdörtgenler prizmasının sadece en kısa ayrıtı 3 katına çıkarsa hacmi kaç katına çıkar?',
          back: '3 katına çıkar! (Tüm 3 ayrıt 3 katına çıksaydı 3³ = 27 katına çıkardı.)',
          tag: 'Hacim İlişkisi'
        },
        {
          id: 'mat-fc-13',
          front: '36 adet eş birim küple yapılabilecek en büyük içi dolu küp oluşturulduğunda kaç küp artar?',
          back: '3³ = 27 küp kullanılır; 36 − 27 = 9 küp artar.',
          tag: 'Birim Küpler'
        },
        {
          id: 'mat-fc-14',
          front: 'Tamamı dolu 6×4×5 birim küplük prizmadan küplerin 5/12’si çıkarılırsa kaç küp kalır?',
          back: 'Toplam 120 küp; 120 × (5/12) = 50 çıkarılır → 120 − 50 = 70 birim küp kalır.',
          tag: 'Kesir & Hacim'
        },
        {
          id: 'mat-fc-15',
          front: 'Hacmi 480 cm³, taban ayrıtları 12 cm ve 5 cm olan prizmanın yüksekliği kaç cm’dir?',
          back: 'Taban alanı = 60 cm²; yükseklik = 480 ÷ 60 = 8 cm.',
          tag: 'Eksik Ayrıt'
        }
      ]
    },
    {
      id: 'mat-hacim-birimleri',
      unitNumber: 2,
      unitTitle: 'Tema 2: Geometrik Nicelikler (1)',
      title: 'Hacim Ölçme Birimleri, Sıvı Ölçüleri ve Akvaryum/Taşma Problemleri',
      emoji: '🧪',
      examWeight: 'Çok Yüksek',
      mebKazanimi: 'MAT.7.4.5 & MAT.7.4.6 — Hacim ve sıvı ölçme birimleri arası dönüşümler ve günlük hayat problemleri (Senaryo 5: Kesin Soru!)',
      summaryPoints: [
        'Hacim ölçü merdiveni: m³ → dm³ → cm³ → mm³. Her basamakta aşağı inerken ×1000 (virgül 3 sağa), yukarı çıkarken ÷1000 (virgül 3 sola)!',
        'Sıvı ölçü merdiveni: L → dL → cL → mL. Her basamakta 10’ar değişir! Özellikle 1 L = 100 cL = 1000 mL ve 1 cL = 10 mL dönüşümlerini çok iyi bil.',
        'Üç Altın Köprü ("De-Li" Kodlaması): 1 dm³ = 1 Litre (L), 1 cm³ = 1 mililitre (mL), 1 m³ = 1000 Litre (L).',
        'Karma birimli akvaryum/depo sorularında (ör. 0,4 m × 30 cm ve 24 dm³) önce TÜM ayrıtları ve hacmi tek birime (hepsini dm veya hepsini cm) çevir, sonra çarp/böl!',
        'Taşan su problemleri: Boş kalan hacmi bul (Toplam Hacim − Mevcut Su); dökülen su boş hacimden fazlaysa Taşan Su = Dökülen Su − Boş Hacim!'
      ],
      keyTerms: [
        {
          term: '1 dm³ = 1 L ("De-Li")',
          definition: 'Hacim birimleri ile sıvı ölçü birimleri arasındaki ana köprüdür; 1 desimetreküp tam 1 litredir.'
        },
        {
          term: 'Santilitre (cL)',
          definition: 'Litrenin yüzde biridir: 1 L = 100 cL ve 1 cL = 10 mL (ör. 300 cL = 3 L).'
        },
        {
          term: '1 cm³ = 1 mL',
          definition: '1 santimetreküp hacim tam olarak 1 mililitre sıvı alır; 1000 cm³ = 1 L’dir.'
        },
        {
          term: 'Taşan Su Miktarı',
          definition: 'Kaba eklenen sıvı miktarının, kabın boş kalan hacmini aşan kısmıdır (Taşan = Eklenen − Boş Hacim).'
        }
      ],
      examTips: [
        'Hocanın Favori Tuzağı! Akvaryumun bir kenarını metre (0,4 m), diğerini santimetre (30 cm), içindeki suyu dm³ veya litre verirler! Hepsini önce dm’ye çevirmek (4 dm × 3 dm) sıfır hatasını sıfırlar!',
        'Santilitre (cL) sorularda çok çıkar: cL’den L’ye 2 basamak yukarı = ÷100 (ör. 250 cL = 2,5 L); cL’den mL’ye 1 basamak aşağı = ×10 (ör. 85 cL = 850 mL)!',
        'Koli × kutu × 200 mL gibi tüketim sorularında önce toplam mL’yi bulup 1000’e bölerek litreye çevir, sonra günlük litreye böl!'
      ],
      workedExamples: [
        {
          question:
            'Taban ayrıtları 0,4 m ve 30 cm, yüksekliği 25 cm olan akvaryumda 20 cm yüksekliğinde su vardır. Akvaryuma 8 litre daha su dökülürse kaç litre su dışarı taşar?',
          solution:
            '1. Adım (Hepsini dm’ye çevir — çünkü 1 dm³ = 1 L!):\n• 0,4 m = 4 dm, 30 cm = 3 dm, 25 cm = 2,5 dm, 20 cm = 2 dm.\n2. Adım (Boş kalan yükseklik ve hacim): Boş yükseklik = 2,5 − 2 = 0,5 dm.\nBoş hacim = 4 × 3 × 0,5 = 6 dm³ = 6 litre.\n3. Adım (Taşan su): Kaba 8 litre döküldüğünde 6 litresi kabı doldurur, 8 − 6 = 2 litre su dışarı taşar!',
          tip: 'Ayrıtları hemen dm’ye çevirince sonuç doğrudan litre (dm³) çıkar — sıfırlarla uğraşmazsın!'
        },
        {
          question:
            'Bir boya makinesi saatte 250 cL boya tüketmektedir. Bu makine 8 saat çalıştığında toplam kaç litre boya harcar?',
          solution:
            '1. Adım (Toplam cL): 250 cL × 8 = 2000 cL.\n2. Adım (cL → L dönüşümü, ÷100): 2000 ÷ 100 = 20 litre.',
          tip: 'Önce çevirip de çarpabilirsin: 250 cL = 2,5 L; 2,5 × 8 = 20 L!'
        }
      ],
      flashcards: [
        {
          id: 'mat-fc-16',
          front: '1 L kaç cL ve kaç mL eder?',
          back: '1 L = 100 cL = 1000 mL (ve 1 cL = 10 mL).',
          tag: 'Sıvı Ölçüleri'
        },
        {
          id: 'mat-fc-17',
          front: '0,4 L sıvı sabun, her basışta 5 mL veriyorsa kaç basışta biter?',
          back: '0,4 L = 400 mL; 400 ÷ 5 = 80 basışta biter.',
          tag: 'Günlük Hayat'
        },
        {
          id: 'mat-fc-18',
          front: '6 L kolonya 150 mL’lik şişelere doldurulursa kaç şişe gerekir?',
          back: '6 L = 6000 mL; 6000 ÷ 150 = 40 şişe.',
          tag: 'Birim Dönüşümü'
        },
        {
          id: 'mat-fc-19',
          front: '1 m³ kaç dm³ ve kaç litredir?',
          back: '1 m³ = 1000 dm³ = 1000 Litre.',
          tag: 'Altın Köprü'
        },
        {
          id: 'mat-fc-20',
          front: '2,4 dm³ + 85 cL − 450 cm³ kaç mL eder?',
          back: '2400 mL + 850 mL − 450 mL = 2800 mL.',
          tag: 'Karma İşlem'
        }
      ]
    },
    // LOCKED OUT-OF-SCOPE TOPICS FOR SENARYO 5 (0 SORU)
    {
      id: 'mat-es-kupler',
      unitNumber: 2,
      unitTitle: 'Tema 2: Geometrik Nicelikler (1)',
      title: 'Eş Küplerle Yapılar ve Görünümleri',
      emoji: '🧊',
      examWeight: 'Orta',
      mebKazanimi: 'MAT.7.4.1 — Eş küplerle oluşturulan yapılar ile görünümleri arasındaki ilişkiyi çözümleyebilme',
      locked: true,
      lockedReason: 'Senaryo 5 tablosunda çıkmıyor (0 soru)',
      summaryPoints: [
        'Bu konu MEB Senaryo 5 tablosunda 0 soru olarak yer aldığı için 1. Dönem 2. Yazılı kapsamında erişime kapatılmıştır.',
        'Üstten görünüm kat haritasındaki sayıların toplamı toplam eş küp sayısını verir.',
        'Önden-arkadan ve sağdan-soldan görünümler birbirinin yatay simetriğidir.',
        'Senaryo 5’te bunun yerine MAT.7.4.3 (birim küplerle hacim yorumlama) sorulmaktadır.'
      ],
      keyTerms: [
        { term: 'Kat Haritası', definition: 'Üstten görünümdeki her kareye sütundaki küp sayısını yazma yöntemidir.' },
        { term: 'Yatay Simetrik Görünüm', definition: 'Zıt yönlerin ayna görüntüsü olmasıdır.' },
        { term: 'Birim Küp', definition: 'Ayrıtı 1 birim olan eş küptür.' }
      ],
      examTips: [
        'Okulunuz Senaryo 5’i uyguladığı için bu konudan soru gelmeyecektir; zamanını aktif 4 konuya ayır!',
        'Yine de MAT.7.4.3 (birim küplerle prizma hacmi) aktif konular arasında yer alır.'
      ],
      workedExamples: [
        {
          question: '2×2 tabanlı yapıda kat haritası 1, 2, 3, 3 ise toplam kaç eş küp vardır?',
          solution: '1 + 2 + 3 + 3 = 9 eş küp.'
        },
        {
          question: 'Zıt yönlerden (ön–arka) görünümler nasıl ilişkilidir?',
          solution: 'Birbirinin yatay simetriğidir (ayna görüntüsü).'
        }
      ],
      flashcards: [
        {
          id: 'mat-fc-21',
          front: 'Önden ve arkadan görünümler arasında nasıl bir ilişki vardır?',
          back: 'Birbirinin yatay simetriğidir.',
          tag: 'Kapsam Dışı'
        },
        {
          id: 'mat-fc-22',
          front: 'Kat haritasındaki tüm sayıların toplamı neyi verir?',
          back: 'Yapıdaki toplam eş küp sayısını verir.',
          tag: 'Kapsam Dışı'
        },
        {
          id: 'mat-fc-23',
          front: 'Sağdan görünüm ile soldan görünüm aynı mıdır?',
          back: 'Hayır, birbirinin yatay simetriğidir.',
          tag: 'Kapsam Dışı'
        },
        {
          id: 'mat-fc-24',
          front: 'Üstten görünümde 4 kare varsa tabanda en az kaç küp vardır?',
          back: 'En az 4 küp vardır.',
          tag: 'Kapsam Dışı'
        }
      ]
    },
    {
      id: 'mat-veri-analizi',
      unitNumber: 3,
      unitTitle: 'Tema 3: İstatistiksel Araştırma Süreci',
      title: 'Veri Analizi, OMS ve Yorumları Tartışma',
      emoji: '📊',
      examWeight: 'Orta',
      mebKazanimi: 'MAT.7.6.1, MAT.7.6.2 — Veri analizi, Ortalama Mutlak Sapma (OMS) ve yorum tartışma',
      locked: true,
      lockedReason: 'Senaryo 5 tablosunda çıkmıyor (0 soru)',
      summaryPoints: [
        'Bu konu MEB Senaryo 5 tablosunda 0 soru olarak yer aldığı için 1. Dönem 2. Yazılı kapsamında erişime kapatılmıştır.',
        'Ortalama Mutlak Sapma (OMS), verilerin aritmetik ortalamaya olan uzaklıklarının ortalamasıdır.',
        'Açıklık = En Büyük − En Küçük değerdir.',
        'Senaryo 5’te Veri Analizi yerine 2 adet Rasyonel Sayı Problemi ve Prizma Hacim/Alan problemleri sorulmaktadır.'
      ],
      keyTerms: [
        { term: 'Ortalama Mutlak Sapma (OMS)', definition: 'Verilerin ortalamaya uzaklıklarının ortalamasıdır.' },
        { term: 'Açıklık', definition: 'En büyük değer ile en küçük değer arasındaki farktır.' },
        { term: 'Aritmetik Ortalama', definition: 'Verilerin toplamının veri adedine bölümüdür.' }
      ],
      examTips: [
        'Okulunuzun seçtiği Senaryo 5’te Veri Analizi (MAT.7.6.1–7.6.2) çıkmıyor — enerjini aktif 4 konuya odakla!',
        'Bu konu 2. dönem çalışmalarında tekrar açılabilir.'
      ],
      workedExamples: [
        {
          question: '10, 14, 16, 20 verilerinin aritmetik ortalaması kaçtır?',
          solution: '(10 + 14 + 16 + 20) ÷ 4 = 60 ÷ 4 = 15.'
        },
        {
          question: '10, 14, 16, 20 verilerinin açıklığı kaçtır?',
          solution: '20 − 10 = 10.'
        }
      ],
      flashcards: [
        {
          id: 'mat-fc-25',
          front: 'Açıklık nasıl hesaplanır?',
          back: 'En Büyük Değer − En Küçük Değer.',
          tag: 'Kapsam Dışı'
        },
        {
          id: 'mat-fc-26',
          front: 'OMS neyi ölçer?',
          back: 'Verilerin aritmetik ortalamadan ortalama uzaklığını (dağınıklığını).',
          tag: 'Kapsam Dışı'
        },
        {
          id: 'mat-fc-27',
          front: 'OMS küçükse veri grubu nasıldır?',
          back: 'Daha homojen ve istikrarlıdır.',
          tag: 'Kapsam Dışı'
        },
        {
          id: 'mat-fc-28',
          front: 'Kategorik veriye bir örnek nedir?',
          back: 'Göz rengi veya en sevilen spor dalı.',
          tag: 'Kapsam Dışı'
        }
      ]
    }
  ],
  practiceQuestions: [
    // --- MAT.7.1.4 (6 questions: mat-q-1 to mat-q-6) ---
    {
      id: 'mat-q-1',
      topicId: 'mat-rasyonel-problemler',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'İç sıcaklığı +15 °C olan bir derin dondurucu çalıştırıldığında sıcaklığı her 5 dakikada 3 °C düşmektedir. Dondurucunun sıcaklığının −18 °C’ye inmesi kaç dakika sürer?',
      options: ['45', '50', '55', '60'],
      correctIndex: 2,
      hint: 'Önce toplam düşmesi gereken dereceyi (+15 − (−18)) bul, sonra 3’e bölüp 5 ile çarp!',
      explanation:
        'Toplam düşüş = 15 − (−18) = 33 °C. 33 ÷ 3 = 11 adım gerekir. Her adım 5 dakika olduğundan 11 × 5 = 55 dakika sürer.'
    },
    {
      id: 'mat-q-2',
      topicId: 'mat-rasyonel-problemler',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Bir su deposunun 1/4’ü su ile doludur. Depoya 25 litre daha su eklendiğinde deponun 2/3’ü doluyor. Bu deponun tamamı kaç litredir?',
      options: ['48 L', '60 L', '72 L', '84 L'],
      correctIndex: 1,
      hint: 'Eklenen 25 litre su, 2/3 ile 1/4 arasındaki kesir farkına eşittir!',
      explanation:
        '2/3 − 1/4 = 8/12 − 3/12 = 5/12. Deponun 5/12’si 25 L ise 1/12’si 5 L, tamamı 12 × 5 = 60 L’dir.'
    },
    {
      id: 'mat-q-3',
      topicId: 'mat-rasyonel-problemler',
      type: 'mcq',
      difficulty: 'zor',
      prompt:
        'Uzunluğu 25 cm olan bir kitaplık rafına kalınlığı 1 3/4 cm olan özdeş hikâye kitaplarından yan yana en fazla kaç tane yerleştirilebilir?',
      options: ['13', '14', '15', '16'],
      correctIndex: 1,
      hint: '1 3/4’ü bileşik kesre (7/4) çevir, 25’i 7/4’e böl ve sadece tam kısmını al!',
      explanation:
        '1 3/4 = 7/4 cm. 25 ÷ (7/4) = 25 × (4/7) = 100/7 = 14 2/7. Kitap kesilemeyeceğinden en fazla 14 kitap sığar.'
    },
    {
      id: 'mat-q-4',
      topicId: 'mat-rasyonel-problemler',
      type: 'true_false',
      difficulty: 'kolay',
      prompt: 'Sayı doğrusunda −7 ile +4 arasındaki tüm tam sayıların çarpımı negatif bir sayıdır.',
      correctBool: false,
      hint: '−7 ile +4 arasında hangi özel yutan tam sayı vardır?',
      explanation:
        'Yanlış! −7 ile +4 arasında 0 tam sayısı bulunduğundan tüm çarpım 0 olur; 0 negatif değil, işaretsiz (nötr) bir sayıdır.'
    },
    {
      id: 'mat-q-5',
      topicId: 'mat-rasyonel-problemler',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt:
        'Deniz seviyesinin 420 m altındaki (−420 m) bir maden galerisi ile deniz seviyesinin 185 m üstündeki (+185 m) bir yayla evi arasındaki düşey yükseklik farkı _____ metredir.',
      acceptedAnswers: ['605', '605 m', '605 metre'],
      blankPlaceholder: 'Sadece sayıyı yazınız',
      hint: '(+185) − (−420) işlemini yap — eksi ile eksi yan yana gelince artı olur!',
      explanation: 'Yükseklik farkı = (+185) − (−420) = 185 + 420 = 605 metredir.'
    },
    {
      id: 'mat-q-6',
      topicId: 'mat-rasyonel-problemler',
      type: 'matching',
      difficulty: 'zor',
      prompt: 'Aşağıdaki gerçek yaşam problemlerini doğru sonuçlarıyla eşleştiriniz.',
      pairs: [
        { left: 'Her 200 m çıkışta 1 °C düşen yerde 1000 m çıkış değişimi', right: '−5 °C' },
        { left: '10 L damacanadan 1/4 L bardakla 16 kez içilince kalan', right: '6 L' },
        { left: 'Yağ = 5 kat teneke ve toplam 24 kg ise boş teneke', right: '4 kg' },
        { left: '250 g paket sapmaları +8, −5, +4, −7 ise toplam sapma', right: '0 g' }
      ],
      hint: '1000÷200 = 5; 16×(1/4) = 4 L içilir; 5+1 = 6 kat = 24 kg; sapmaları topla!',
      explanation:
        '1000 m çıkışta −5 °C düşer; 10 − 4 = 6 L kalır; 24 ÷ 6 = 4 kg teneke; (+8 − 5 + 4 − 7) = 0 g sapma.'
    },

    // --- MAT.7.4.2 & 7.4.6 Yüzey Alanı (6 questions: mat-q-7 to mat-q-12) ---
    {
      id: 'mat-q-7',
      topicId: 'mat-yuzey-alani',
      type: 'mcq',
      difficulty: 'kolay',
      prompt:
        'Ayrıt uzunlukları 8 cm, 5 cm ve 4 cm olan bir dikdörtgenler prizmasının tüm ayrıtlarının uzunlukları toplamı kaç cm’dir?',
      options: ['17', '34', '68', '184'],
      correctIndex: 2,
      hint: 'Prizmada her ayrıttan 4’er adet vardır: 4 × (a + b + h).',
      explanation: 'Ayrıt uzunlukları toplamı = 4 × (8 + 5 + 4) = 4 × 17 = 68 cm.'
    },
    {
      id: 'mat-q-8',
      topicId: 'mat-yuzey-alani',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Taban ayrıtı 10 cm, yüksekliği 5 cm olan kapalı bir kare prizma hediye kutusunun tamamı simle kaplanacaktır. Her 100 cm² yüzey için 4 gram sim kullanıldığına göre toplam kaç gram sim gerekir?',
      options: ['8 g', '12 g', '16 g', '20 g'],
      correctIndex: 2,
      hint: 'Önce kare prizmanın yüzey alanını (2a² + 4ah) bul, sonra 100’e bölüp 4 ile çarp.',
      explanation:
        'YA = 2×(10×10) + 4×(10×5) = 200 + 200 = 400 cm². Gerekli sim = (400 ÷ 100) × 4 = 16 gram.'
    },
    {
      id: 'mat-q-9',
      topicId: 'mat-yuzey-alani',
      type: 'mcq',
      difficulty: 'zor',
      prompt:
        'Taban ayrıtları 10 m ve 6 m, derinliği 2 m olan üstü açık bir yüzme havuzunun tabanı ve dört iç duvarı fayansla kaplanacaktır. Toplam kaç m² fayans gerekir?',
      options: ['104 m²', '124 m²', '164 m²', '184 m²'],
      correctIndex: 1,
      hint: 'Üstü açık olduğu için yalnızca 1 taban (10×6) + 4 yan duvarı topla!',
      explanation:
        'Taban = 10 × 6 = 60 m². Yan duvarlar = 2×(10×2) + 2×(6×2) = 40 + 24 = 64 m². Toplam = 60 + 64 = 124 m².'
    },
    {
      id: 'mat-q-10',
      topicId: 'mat-yuzey-alani',
      type: 'true_false',
      difficulty: 'orta',
      prompt:
        'Ayrıtları 4 cm, 4 cm ve 10 cm olan bir kare prizma tam ortasından kesilerek iki eş kare prizmaya ayrıldığında, iki parçanın toplam yüzey alanı ilk prizmanın yüzey alanından daha büyük olur.',
      correctBool: true,
      hint: 'Bir bloğu ikiye kestiğinde kesim yerinden yeni yüzler ortaya çıkar mı?',
      explanation:
        'Doğru! Kesim yüzeyinden iki adet yeni 4×4 = 16 cm² yüz doğar; toplam yüzey alanı 192 cm²’den 224 cm²’ye çıkar.'
    },
    {
      id: 'mat-q-11',
      topicId: 'mat-yuzey-alani',
      type: 'fill_blank',
      difficulty: 'kolay',
      prompt: 'Bir ayrıtının uzunluğu 7 cm olan küpün toplam yüzey alanı _____ cm²’dir.',
      acceptedAnswers: ['294', '294 cm²', '294 cm2'],
      blankPlaceholder: 'Sadece sayıyı yazınız',
      hint: 'Küpün 6 eş kare yüzü vardır: 6 × a².',
      explanation: 'Bir yüz = 7 × 7 = 49 cm². Toplam yüzey alanı = 6 × 49 = 294 cm².'
    },
    {
      id: 'mat-q-12',
      topicId: 'mat-yuzey-alani',
      type: 'matching',
      difficulty: 'orta',
      prompt: 'Dikdörtgenler prizması ile ilgili uzunluk ve alan bağıntılarını eşleştiriniz.',
      pairs: [
        { left: 'Dikdörtgenler prizmasının ayrıtları toplamı', right: '4 × (a + b + h)' },
        { left: 'Kapalı dikdörtgenler prizması yüzey alanı', right: '2 × (ab + ah + bh)' },
        { left: 'Kapalı kare prizma yüzey alanı', right: '2a² + 4ah' },
        { left: 'Üstü açık prizma yüzey alanı', right: 'ab + 2ah + 2bh' }
      ],
      hint: 'Ayrıtlar 4’er adet; kapalı prizmada 6 yüz, üstü açık prizmada 5 yüz vardır.',
      explanation: 'Her bağıntı prizmanın ayrıt ve yüz sayısına göre doğrudan elde edilir.'
    },

    // --- MAT.7.4.3 & 7.4.4 & 7.4.6 Hacim (6 questions: mat-q-13 to mat-q-18) ---
    {
      id: 'mat-q-13',
      topicId: 'mat-prizma-hacim',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Tabanına 5×4 birim küp sığan ve yüksekliği 6 birim olan şeffaf bir dikdörtgenler prizmasının içine 48 adet birim küp yerleştirilmiştir. Prizmanın tamamen dolması için kaç birim küpe daha ihtiyaç vardır?',
      options: ['62', '68', '72', '80'],
      correctIndex: 2,
      hint: 'Toplam kapasiteyi (5 × 4 × 6) bulup içindeki 48 küpü çıkar.',
      explanation: 'Toplam kapasite = 5 × 4 × 6 = 120 birim küp. Gerekli ek küp = 120 − 48 = 72.'
    },
    {
      id: 'mat-q-14',
      topicId: 'mat-prizma-hacim',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Tabanı kare olan bir dikdörtgenler prizmasının taban çevresi 24 cm ve yüksekliği 9 cm’dir. Bu prizmanın hacmi kaç cm³’tür?',
      options: ['216 cm³', '288 cm³', '324 cm³', '360 cm³'],
      correctIndex: 2,
      hint: 'Önce taban çevresini 4’e bölerek karenin bir kenarını bul, sonra a × a × h hesapla!',
      explanation:
        'Karenin bir kenarı = 24 ÷ 4 = 6 cm. Taban alanı = 6 × 6 = 36 cm². Hacim = 36 × 9 = 324 cm³.'
    },
    {
      id: 'mat-q-15',
      topicId: 'mat-prizma-hacim',
      type: 'mcq',
      difficulty: 'zor',
      prompt:
        'Ayrıtları 15 cm, 12 cm ve 6 cm olan dikdörtgenler prizması şeklindeki ahşap bloktan, bir ayrıtı 3 cm olan 20 adet küp kesilip çıkarılıyor. Geriye kalan bloğun hacmi kaç cm³’tür?',
      options: ['480 cm³', '540 cm³', '600 cm³', '720 cm³'],
      correctIndex: 1,
      hint: 'İlk hacmi bul; sonra 20 × (3³) değerini ilk hacimden çıkar!',
      explanation:
        'İlk hacim = 15 × 12 × 6 = 1080 cm³. Çıkarılan 20 küp = 20 × 27 = 540 cm³. Kalan = 1080 − 540 = 540 cm³.'
    },
    {
      id: 'mat-q-16',
      topicId: 'mat-prizma-hacim',
      type: 'true_false',
      difficulty: 'kolay',
      prompt:
        'Bir dikdörtgenler prizmasının yalnızca en kısa ayrıtı 3 katına çıkarılıp diğer iki ayrıtı sabit bırakılırsa prizmanın hacmi 3 katına çıkar.',
      correctBool: true,
      hint: 'a × b × c ifadesinde a yerine 3a yazıldığında çarpım kaç katına çıkar?',
      explanation:
        'Doğru! V₁ = a×b×c iken V₂ = (3a)×b×c = 3×V₁ olur; tek ayrıt k katına çıkarsa hacim k katına çıkar.'
    },
    {
      id: 'mat-q-17',
      topicId: 'mat-prizma-hacim',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt:
        'Elinde 40 adet eş birim küp bulunan Arda, bu küplerle yapabileceği en büyük içi dolu küpü oluşturduğunda elinde kullanılmayan _____ adet birim küp artar.',
      acceptedAnswers: ['13', '13 adet', '13 küp'],
      blankPlaceholder: 'Sadece sayıyı yazınız',
      hint: 'Tam küp sayıları 1, 8, 27, 64… 40’tan küçük en büyük tam küp hangisi?',
      explanation:
        '40 küple en büyük 3×3×3 = 27 birim küplük küp yapılabilir. Artan küp sayısı = 40 − 27 = 13.'
    },
    {
      id: 'mat-q-18',
      topicId: 'mat-prizma-hacim',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt:
        'Ayrıt uzunlukları 12 cm, 5 cm ve x cm olan dikdörtgenler prizmasının hacmi 480 cm³ olduğuna göre x = _____ cm’dir.',
      acceptedAnswers: ['8', '8 cm'],
      blankPlaceholder: 'Sadece sayıyı yazınız',
      hint: 'x = Hacim ÷ (12 × 5).',
      explanation: 'Taban alanı = 12 × 5 = 60 cm². x = 480 ÷ 60 = 8 cm.'
    },

    // --- MAT.7.4.5 & 7.4.6 Hacim & Sıvı Birimleri (6 questions: mat-q-19 to mat-q-24) ---
    {
      id: 'mat-q-19',
      topicId: 'mat-hacim-birimleri',
      type: 'mcq',
      difficulty: 'kolay',
      prompt:
        'İçinde 0,4 litre sıvı sabun bulunan bir şişenin pompasına her basıldığında 5 mL sabun çıkmaktadır. Bu şişedeki sabun toplam kaç basışta tamamen biter?',
      options: ['40', '60', '80', '100'],
      correctIndex: 2,
      hint: 'Önce 0,4 litreyi mL’ye çevir (×1000), sonra 5’e böl!',
      explanation: '0,4 L = 0,4 × 1000 = 400 mL. Basış sayısı = 400 ÷ 5 = 80.'
    },
    {
      id: 'mat-q-20',
      topicId: 'mat-hacim-birimleri',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Bir boya makinesi saatte 250 cL boya tüketmektedir. Bu makine 8 saat kesintisiz çalıştırıldığında toplam kaç litre boya tüketir?',
      options: ['16 L', '20 L', '25 L', '200 L'],
      correctIndex: 1,
      hint: '1 L = 100 cL! Önce 8 saatte kaç cL olduğunu bulup 100’e böl.',
      explanation: '8 × 250 cL = 2000 cL. 1 L = 100 cL olduğundan 2000 ÷ 100 = 20 litre.'
    },
    {
      id: 'mat-q-21',
      topicId: 'mat-hacim-birimleri',
      type: 'true_false',
      difficulty: 'kolay',
      prompt: '1 santimetreküp (1 cm³) sıvı tam olarak 1 litreye eşittir.',
      correctBool: false,
      hint: '"De-Li" kodlamasını hatırla: 1 litre hangi birime eşitti?',
      explanation: 'Yanlış! 1 L = 1 dm³’tür. 1 cm³ ise 1 mililitreye (1 mL) eşittir.'
    },
    {
      id: 'mat-q-22',
      topicId: 'mat-hacim-birimleri',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt:
        '6 litre limon kolonyası 150 mL’lik özdeş şişelere hiç artmadan tamamen doldurulursa toplam _____ adet şişe elde edilir.',
      acceptedAnswers: ['40', '40 şişe', '40 adet'],
      blankPlaceholder: 'Sadece sayıyı yazınız',
      hint: '6 litreyi mL’ye çevir (6000 mL), sonra 150’ye böl!',
      explanation: '6 L = 6000 mL. Şişe sayısı = 6000 ÷ 150 = 40 adet.'
    },
    {
      id: 'mat-q-23',
      topicId: 'mat-hacim-birimleri',
      type: 'fill_blank',
      difficulty: 'zor',
      prompt:
        'Taban ayrıtları 0,4 m ve 25 cm olan dikdörtgenler prizması şeklindeki boş akvaryuma 30 dm³ su doldurulduğunda suyun yüksekliği _____ cm olur.',
      acceptedAnswers: ['30', '30 cm'],
      blankPlaceholder: 'Sadece sayıyı yazınız',
      hint: 'Hepsini cm’ye çevir: 0,4 m = 40 cm ve 30 dm³ = 30 000 cm³!',
      explanation:
        'Taban alanı = 40 cm × 25 cm = 1000 cm². Hacim = 30 dm³ = 30 000 cm³. Yükseklik = 30 000 ÷ 1000 = 30 cm.'
    },
    {
      id: 'mat-q-24',
      topicId: 'mat-hacim-birimleri',
      type: 'matching',
      difficulty: 'kolay',
      prompt: 'Aşağıdaki hacim ve sıvı ölçme dönüşümlerini doğru şekilde eşleştiriniz.',
      pairs: [
        { left: '0,5 m³', right: '500 L' },
        { left: '3,5 dm³', right: '3500 cm³' },
        { left: '400 cL', right: '4 L' },
        { left: '2500 cm³', right: '2500 mL' }
      ],
      hint: '1 m³ = 1000 L, 1 dm³ = 1000 cm³, 100 cL = 1 L ve 1 cm³ = 1 mL!',
      explanation: '0,5 m³ = 500 L; 3,5 dm³ = 3500 cm³; 400 cL = 4 L; 2500 cm³ = 2500 mL.'
    }
  ],
  examScenarios: [
    {
      id: 'mat-senaryo-1',
      title: 'MEB Senaryo 5 (Okul Sınavı) — Prova 1 (7 Soru • 100 Puan)',
      subtitle: 'Okulunuzun Resmî Senaryo 5 Dağılımına %100 Birebir (7 Açık Uçlu Soru)',
      durationMinutes: 40,
      difficulty: 'Standart MEB',
      scenarioNote:
        'Senaryo 5 resmî soru dağılımı: 2× MAT.7.1.4 (Soru 1–2), 1× MAT.7.4.3 (Soru 3), 1× MAT.7.4.4 (Soru 4), 1× MAT.7.4.5 (Soru 5) ve 2× MAT.7.4.6 Yüzey Alanı & Hacim Günlük Hayat Problemleri (Soru 6–7). Tüm işlem basamaklarını açıkça yazınız.',
      questions: [
        {
          id: 'mat-s1-q1',
          number: 1,
          points: 14,
          kazanim: 'MAT.7.1.4 — Rasyonel sayılar ve işlemler içeren gerçek yaşam problemleri (1/2)',
          format: 'open_ended',
          prompt:
            'Sıcaklığı +12 °C olan bir soğuk hava deposu çalıştırıldığında içerideki sıcaklık her 4 dakikada 3 °C azalmaktadır.\na) 36 dakika sonra deponun sıcaklığı kaç °C olur?\nb) Deponun sıcaklığının −24 °C’ye düşmesi için toplam kaç dakika geçmelidir?',
          modelAnswer:
            'a) 36 ÷ 4 = 9 kez 3 °C düşer → 9 × 3 = 27 °C azalma.\nSon sıcaklık = (+12) − 27 = −15 °C.\nb) Toplam sıcaklık düşüşü = (+12) − (−24) = 12 + 24 = 36 °C.\nAdım sayısı = 36 ÷ 3 = 12 adım → Süre = 12 × 4 = 48 dakika.',
          rubricItems: [
            { label: '36 dakikadaki düşüşü (27 °C) ve son sıcaklığı (−15 °C) doğru bulma', points: 7 },
            { label: 'Toplam 36 °C düşüşü, 12 adımı ve 48 dakika süresini doğru hesaplama', points: 7 }
          ],
          hint: '+12 °C’den −24 °C’ye toplam fark 12 − (−24) = 36 °C’dir!'
        },
        {
          id: 'mat-s1-q2',
          number: 2,
          points: 14,
          kazanim: 'MAT.7.1.4 — Rasyonel sayılar ve işlemler içeren gerçek yaşam problemleri (2/2)',
          format: 'open_ended',
          prompt:
            'Bir süt satıcısı güğümündeki sütün sabah 1/5’ini, öğleden sonra ise kalan sütün 3/4’ünü satmıştır. Günün sonunda güğümde 16 litre süt kaldığına göre başlangıçta güğümde kaç litre süt vardı? İşlem basamaklarını gösteriniz.',
          modelAnswer:
            '1) Sabah satışından sonra kalan: 1 − 1/5 = 4/5.\n2) Öğleden sonra satılan (kalanın 3/4’ü): (4/5) × (3/4) = 3/5.\n3) Toplam satılan: 1/5 + 3/5 = 4/5.\n4) Kalan kesir: 1 − 4/5 = 1/5.\n5) 1/5’i 16 litre ise tamamı = 16 × 5 = 80 litre.',
          rubricItems: [
            { label: 'İlk kalan kesri (4/5) ve öğleden sonra satılanı (3/5) doğru bulma', points: 5 },
            { label: 'Son kalan kesri (1/5) doğru hesaplama', points: 5 },
            { label: 'Başlangıçtaki süt miktarını 80 litre olarak doğru sonuçlandırma', points: 4 }
          ],
          hint: 'Öğleden sonraki 3/4, kalan 4/5 üzerinden hesaplanır!'
        },
        {
          id: 'mat-s1-q3',
          number: 3,
          points: 14,
          kazanim: 'MAT.7.4.3 — Dikdörtgenler prizmasının hacmini eş nesneler aracılığıyla yorumlama',
          format: 'open_ended',
          prompt:
            'Ayrıtları 6 birim, 4 birim ve 5 birim olan şeffaf bir dikdörtgenler prizmasının tamamı eş birim küplerle dolduruluyor.\na) Bu prizmanın hacmi kaç birim küptür?\nb) Prizmadan bu birim küplerin 5/12’si çıkarılırsa prizmada kaç birim küp kalır?',
          modelAnswer:
            'a) Tabanda 6 × 4 = 24 birim küp, 5 kat olduğundan toplam hacim = 24 × 5 = 120 birim küp.\nb) Çıkarılan küp sayısı = 120 × (5/12) = 50 birim küp.\nKalan küp sayısı = 120 − 50 = 70 birim küp.',
          rubricItems: [
            { label: 'Toplam hacmi 120 birim küp olarak doğru bulma', points: 6 },
            { label: 'Çıkarılan 50 küpü ve kalan 70 birim küpü doğru hesaplama', points: 8 }
          ],
          hint: 'Önce 6 × 4 × 5 ile toplam küp sayısını bul, sonra 5/12’sini çıkar.'
        },
        {
          id: 'mat-s1-q4',
          number: 4,
          points: 14,
          kazanim: 'MAT.7.4.4 — Dikdörtgenler prizmasının hacim bağıntısını değerlendirme',
          format: 'open_ended',
          prompt:
            'Tabanı kare olan bir dikdörtgenler prizmasının taban çevresi 20 cm, hacmi ise 300 cm³’tür.\na) Tabanının bir kenar uzunluğu kaç cm ve taban alanı kaç cm²’dir?\nb) Bu prizmanın yüksekliği kaç cm’dir?',
          modelAnswer:
            'a) Kare tabanın bir kenarı = 20 ÷ 4 = 5 cm.\nTaban alanı = 5 × 5 = 25 cm².\nb) Hacim = Taban Alanı × Yükseklik ⇒ 300 = 25 × h ⇒ h = 300 ÷ 25 = 12 cm.',
          rubricItems: [
            { label: 'Karenin bir kenarını (5 cm) ve taban alanını (25 cm²) doğru bulma', points: 7 },
            { label: 'Hacim bağıntısından yüksekliği 12 cm olarak doğru hesaplama', points: 7 }
          ],
          hint: 'Karenin 4 eş kenarı olduğundan önce 20 ÷ 4 yap!'
        },
        {
          id: 'mat-s1-q5',
          number: 5,
          points: 14,
          kazanim: 'MAT.7.4.5 — Hacim ölçme birimleri arasındaki ilişkiler',
          format: 'short_answer',
          prompt:
            '0,04 m³ + 18 dm³ + 600 cL − 4000 cm³ işleminin sonucunu litre (L) cinsinden adım adım bulunuz.',
          acceptedAnswers: ['60', '60 L', '60 litre'],
          modelAnswer:
            '• 0,04 m³ = 40 dm³ = 40 L\n• 18 dm³ = 18 L\n• 600 cL = 600 ÷ 100 = 6 L\n• 4000 cm³ = 4 dm³ = 4 L\nSonuç = 40 + 18 + 6 − 4 = 60 L.',
          rubricItems: [
            { label: '0,04 m³ = 40 L ve 18 dm³ = 18 L dönüşümlerini doğru yapma', points: 4 },
            { label: '600 cL = 6 L dönüşümünü doğru yapma', points: 4 },
            { label: '4000 cm³ = 4 L dönüşümünü doğru yapma', points: 3 },
            { label: 'İşlem sonucunu 60 L olarak doğru bulma', points: 3 }
          ],
          hint: '1 m³ = 1000 L, 1 dm³ = 1 L, 100 cL = 1 L, 1000 cm³ = 1 L.'
        },
        {
          id: 'mat-s1-q6',
          number: 6,
          points: 15,
          kazanim: 'MAT.7.4.6 — Günlük hayat yüzey alanı problemi (1/2)',
          format: 'open_ended',
          prompt:
            'Taban ayrıtları 8 m ve 5 m, derinliği 2 m olan üstü açık dikdörtgenler prizması şeklindeki bir havuzun tabanı ve dört iç yan duvarı su geçirmez seramikle kaplanacaktır.\na) Kaplanacak toplam yüzey alanı kaç m²’dir?\nb) Seramik kaplama maliyeti m² başına 150 TL olduğuna göre toplam maliyet kaç TL’dir?',
          modelAnswer:
            'a) Taban alanı = 8 × 5 = 40 m².\nUzun duvarlar (2 adet) = 2 × (8 × 2) = 32 m².\nKısa duvarlar (2 adet) = 2 × (5 × 2) = 20 m².\nToplam alan = 40 + 32 + 20 = 92 m².\nb) Toplam maliyet = 92 × 150 = 13 800 TL.',
          rubricItems: [
            { label: 'Taban alanını (40 m²) üstü açık olarak tek seferde doğru alma', points: 4 },
            { label: 'Dört yan duvarı (32 + 20 = 52 m²) ve toplam alanı (92 m²) doğru bulma', points: 6 },
            { label: 'Toplam maliyeti 13 800 TL olarak doğru hesaplama', points: 5 }
          ],
          hint: 'Havuz üstü açık olduğu için üst tabanı (40 m²) hesaba katma!'
        },
        {
          id: 'mat-s1-q7',
          number: 7,
          points: 15,
          kazanim: 'MAT.7.4.6 — Günlük hayat hacim ve sıvı problemi (2/2)',
          format: 'open_ended',
          prompt:
            'Bir okul kantinine her birinde 15 adet 200 mL’lik meyve suyu kutusu bulunan 20 koli meyve suyu gelmiştir.\na) Kantindeki toplam meyve suyu miktarı kaç litredir?\nb) Kantinde günde ortalama 12 litre meyve suyu satıldığına göre bu meyve suları kaç günde tamamen biter?',
          modelAnswer:
            'a) Toplam kutu sayısı = 20 × 15 = 300 kutu.\nToplam hacim = 300 × 200 mL = 60 000 mL.\nLitreye çevirme: 60 000 ÷ 1000 = 60 litre.\nb) Bitme süresi = 60 ÷ 12 = 5 gün.',
          rubricItems: [
            { label: 'Toplam 300 kutu ve 60 000 mL hacmi doğru hesaplama', points: 5 },
            { label: '60 000 mL = 60 L dönüşümünü doğru yapma', points: 5 },
            { label: 'Bitme süresini 5 gün olarak doğru bulma', points: 5 }
          ],
          hint: 'Önce toplam mL’yi bul, 1000’e bölerek litreye çevir, sonra 12’ye böl!'
        }
      ]
    },
    {
      id: 'mat-senaryo-2',
      title: 'MEB Senaryo 5 — Prova 2 (Zorlayıcı 7 Soru • 100 Puan)',
      subtitle: 'Fasikül Tipi Zorlayıcı Senaryo 5 Varyantları (7 Soru • 100 Puan)',
      durationMinutes: 40,
      difficulty: 'Zorlayıcı Prova',
      scenarioNote:
        'Aynı resmî Senaryo 5 dağılımıyla (2× MAT.7.1.4, 1× MAT.7.4.3, 1× MAT.7.4.4, 1× MAT.7.4.5, 2× MAT.7.4.6) hazırlanmış; teneke-yağ, kesir artışı, köşeden parça çıkarma, ayrıt bölme, sim kaplama ve taşan su içeren zorlayıcı prova!',
      questions: [
        {
          id: 'mat-s2-q1',
          number: 1,
          points: 14,
          kazanim: 'MAT.7.1.4 — Kat ve kesir içeren gerçek yaşam problemi (1/2)',
          format: 'open_ended',
          prompt:
            'Tamamen zeytinyağı dolu bir tenekenin toplam kütlesi 28 kg’dır. İçindeki zeytinyağının kütlesi, boş tenekenin kütlesinin 6 katıdır.\na) Boş tenekenin kütlesi kaç kg’dır?\nb) Tenekedeki zeytinyağının 5/8’i satılırsa geriye kalan yağ ile birlikte teneke tartıldığında terazi kaç kg gösterir?',
          modelAnswer:
            'a) Boş teneke = 1 kat, zeytinyağı = 6 kat → Toplam 7 kat = 28 kg.\nBoş teneke = 28 ÷ 7 = 4 kg; zeytinyağı = 6 × 4 = 24 kg.\nb) Satılan yağ = 24 × (5/8) = 15 kg. Kalan yağ = 24 − 15 = 9 kg.\nTerazi (kalan yağ + boş teneke) = 9 + 4 = 13 kg gösterir.',
          rubricItems: [
            { label: '7 kat = 28 kg modelini kurup boş tenekeyi (4 kg) ve yağı (24 kg) doğru bulma', points: 6 },
            { label: 'Satılan yağı (15 kg) ve kalan yağı (9 kg) doğru hesaplama', points: 4 },
            { label: 'Boş tenekeyi de ekleyerek terazi değerini 13 kg olarak doğru bulma', points: 4 }
          ],
          hint: 'Teneke tartıda durmaya devam ettiği için kalan yağa 4 kg tenekeyi eklemeyi unutma!'
        },
        {
          id: 'mat-s2-q2',
          number: 2,
          points: 14,
          kazanim: 'MAT.7.1.4 — Rasyonel sayı doluluk ve şişeleme problemi (2/2)',
          format: 'open_ended',
          prompt:
            'Bir su deposunun 1/6’sı su ile doludur. Depoya 35 litre daha su eklendiğinde deponun 3/4’ü dolmaktadır.\na) Deponun tamamı kaç litre su alır?\nb) Depodaki son su miktarı 3/4 litrelik şişelere tamamen doldurulursa kaç şişe gerekir?',
          modelAnswer:
            'a) Eklenen suyun kesri = 3/4 − 1/6 = 9/12 − 2/12 = 7/12.\n7/12’si 35 litre ise 1/12’si = 35 ÷ 7 = 5 litre → Deponun tamamı = 12 × 5 = 60 litre.\nb) Son su miktarı = 60 × (3/4) = 45 litre.\nŞişe sayısı = 45 ÷ (3/4) = 45 × (4/3) = 60 şişe.',
          rubricItems: [
            { label: '3/4 − 1/6 = 7/12 farkından deponun tamamını (60 L) doğru bulma', points: 7 },
            { label: 'Son su miktarını (45 L) bulup 3/4 L şişeye bölerek 60 şişe sonucuna ulaşma', points: 7 }
          ],
          hint: 'Paydaları 12’de eşitle; b şıkkında 45’i 3/4’e böl!'
        },
        {
          id: 'mat-s2-q3',
          number: 3,
          points: 14,
          kazanim: 'MAT.7.4.3 — Eş birim küplerle hacim değişimini yorumlama',
          format: 'open_ended',
          prompt:
            'Ayrıtları 5 br, 4 br ve 4 br olan içi tamamen birim küplerle dolu bir dikdörtgenler prizmasının bir köşesinden boyutları 1 br × 1 br × 4 br olan bir kare prizma kesilip çıkarılıyor, ardından kalan bloğa dışarıdan 12 adet birim küp yapıştırılıyor.\na) Başlangıçtaki prizmanın hacmi kaç birim küptür?\nb) Çıkarılan kare prizma kaç birim küpten oluşur ve tüm işlemler sonunda oluşan yapının hacmi kaç birim küp olur?',
          modelAnswer:
            'a) Başlangıç hacmi = 5 × 4 × 4 = 80 birim küp.\nb) Çıkarılan parça = 1 × 1 × 4 = 4 birim küp.\nÇıkarma sonrası = 80 − 4 = 76 birim küp.\n12 birim küp eklenince son hacim = 76 + 12 = 88 birim küp.',
          rubricItems: [
            { label: 'Başlangıç hacmini 80 birim küp olarak doğru bulma', points: 5 },
            { label: 'Çıkarılan parçayı 4 birim küp olarak doğru hesaplama', points: 4 },
            { label: 'Son hacmi 88 birim küp olarak doğru bulma', points: 5 }
          ],
          hint: 'Çıkarılan 4 birim küpü eksilt, eklenen 12 birim küpü topla.'
        },
        {
          id: 'mat-s2-q4',
          number: 4,
          points: 14,
          kazanim: 'MAT.7.4.4 — Hacim bağıntısı ve ayrıt bölme stratejisi',
          format: 'open_ended',
          prompt:
            'Ayrıtları 15 cm, 10 cm ve 9 cm olan dikdörtgenler prizması şeklindeki bir kolinin içine, bir ayrıtı 2 cm olan küp şeklindeki oyuncak kutularından en fazla kaç adet yerleştirilebilir? Neden hacimleri doğrudan bölemediğinizi de kısaca açıklayınız.',
          modelAnswer:
            'Her ayrıt boyunca sığan küp sayıları:\n• 15 ÷ 2 = 7 adet (1 cm boşluk kalır)\n• 10 ÷ 2 = 5 adet\n• 9 ÷ 2 = 4 adet (1 cm boşluk kalır)\nToplam = 7 × 5 × 4 = 140 adet küp yerleştirilebilir.\nAçıklama: 15 cm ve 9 cm ayrıtları 2 cm’ye tam bölünmediğinden kenarlarda 1’er cm kullanılmaz boşluk kalır; oyuncak kutuları kesilemeyeceği için büyük hacmi küçük hacme doğrudan bölmek (1350 ÷ 8 = 168) hatalı sonuç verir.',
          rubricItems: [
            { label: 'Ayrıt bölmelerini 7, 5 ve 4 olarak doğru bulma', points: 5 },
            { label: 'En fazla 7 × 5 × 4 = 140 adet sonucunu doğru hesaplama', points: 5 },
            { label: 'Tam bölünmeyen ayrıtlarda boşluk kaldığı için hacim bölmenin hatalı olacağını açıklama', points: 4 }
          ],
          hint: 'Her ayrıtı 2’ye böl ve yalnızca tam kısımları çarp!'
        },
        {
          id: 'mat-s2-q5',
          number: 5,
          points: 14,
          kazanim: 'MAT.7.4.5 — Hacim ve sıvı ölçme birimleri arası dönüşümler',
          format: 'short_answer',
          prompt:
            '2,4 dm³ + 85 cL − 450 cm³ işleminin sonucunu mililitre (mL) cinsinden işlem basamaklarını göstererek bulunuz.',
          acceptedAnswers: ['2800', '2.800', '2800 mL', '2800 ml'],
          modelAnswer:
            '• 2,4 dm³ = 2,4 L = 2400 mL\n• 85 cL = 85 × 10 = 850 mL\n• 450 cm³ = 450 mL\nİşlem = 2400 + 850 − 450 = 2800 mL.',
          rubricItems: [
            { label: '2,4 dm³ = 2400 mL dönüşümünü doğru yapma', points: 5 },
            { label: '85 cL = 850 mL ve 450 cm³ = 450 mL dönüşümlerini doğru yapma', points: 5 },
            { label: 'Sonucu 2800 mL olarak doğru hesaplama', points: 4 }
          ],
          hint: '1 dm³ = 1000 mL, 1 cL = 10 mL ve 1 cm³ = 1 mL!'
        },
        {
          id: 'mat-s2-q6',
          number: 6,
          points: 15,
          kazanim: 'MAT.7.4.6 — Günlük hayat ayrıt toplamı ve yüzey kaplama problemi (1/2)',
          format: 'open_ended',
          prompt:
            'Taban ayrıtı 10 cm, yüksekliği 15 cm olan kapalı bir kare prizma şeklindeki hediye kutusu için:\na) Kutunun tüm ayrıtlarına kurdele geçirileceğine göre en az kaç cm kurdele gerekir?\nb) Kutunun tüm dış yüzeyi simle kaplanacaktır. Her 100 cm² için 4 gram sim kullanıldığına göre toplam kaç gram sim gerekir?',
          modelAnswer:
            'a) Kare prizmanın ayrıtları 10 cm, 10 cm ve 15 cm’dir.\nAyrıt uzunlukları toplamı = 4 × (10 + 10 + 15) = 4 × 35 = 140 cm kurdele gerekir.\nb) Yüzey alanı = 2 × (10 × 10) + 4 × (10 × 15) = 200 + 600 = 800 cm².\nSim miktarı = (800 ÷ 100) × 4 = 8 × 4 = 32 gram sim gerekir.',
          rubricItems: [
            { label: 'Ayrıt uzunlukları toplamını 4 × (10+10+15) = 140 cm olarak doğru bulma', points: 5 },
            { label: 'Kare prizmanın yüzey alanını 800 cm² olarak doğru hesaplama', points: 5 },
            { label: 'Gerekli sim miktarını 32 gram olarak doğru bulma', points: 5 }
          ],
          hint: 'a şıkkında 4×(a+b+h), b şıkkında 2a² + 4ah formüllerini kullan!'
        },
        {
          id: 'mat-s2-q7',
          number: 7,
          points: 15,
          kazanim: 'MAT.7.4.6 — Günlük hayat akvaryum ve taşan su problemi (2/2)',
          format: 'open_ended',
          prompt:
            'Taban ayrıtları 0,4 m ve 30 cm, yüksekliği 25 cm olan dikdörtgenler prizması şeklindeki akvaryumun içinde 20 cm yüksekliğinde su bulunmaktadır.\na) Akvaryumun toplam hacmi kaç litredir?\nb) Bu akvaryuma 8 litre daha su döküldüğünde kaç litre su dışarı taşar?',
          modelAnswer:
            'Birimleri dm’ye çevirelim (1 dm³ = 1 L): 0,4 m = 4 dm, 30 cm = 3 dm, 25 cm = 2,5 dm, 20 cm = 2 dm.\na) Toplam hacim = 4 × 3 × 2,5 = 30 dm³ = 30 litre.\nb) Mevcut su = 4 × 3 × 2 = 24 litre. Boş kalan hacim = 30 − 24 = 6 litre.\n8 litre su döküldüğünde taşan su = 8 − 6 = 2 litre.',
          rubricItems: [
            { label: '0,4 m = 40 cm (4 dm) birim dönüşümünü ve toplam hacmi (30 L) doğru bulma', points: 5 },
            { label: 'Mevcut su hacmini (24 L) ve boş hacmi (6 L) doğru hesaplama', points: 5 },
            { label: 'Taşan su miktarını 2 litre olarak doğru bulma', points: 5 }
          ],
          hint: 'Önce 0,4 m = 4 dm ve diğerlerini dm’ye çevir — tüm sonuçlar doğrudan litre çıkar!'
        }
      ]
    }
  ]
};

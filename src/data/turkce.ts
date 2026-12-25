import type { SubjectData } from '../types/curriculum';

export const turkceData: SubjectData = {
  id: 'turkce',
  name: 'Türkçe',
  shortName: 'Türkçe',
  emoji: '📚',
  tagline: 'Ek-1\'in 7 kazanımını ve 24 konuşma konusunu fethet, yazılıdan 100 kap!',
  accentColor: '#f43f5e',
  gradient: 'from-rose-500 to-pink-600',
  examScopeNote:
    'Okulun 2026–2027 7. Sınıf Türkçe 1. Dönem 2. Ortak Yazılı Sınav Konu Soru Dağılım Tablosu (Ek-1 • 7 Soru): T.O.7.4 (Bağlamdan Söz Varlığı Tahmini), T.O.7.8 (Derin Anlam & Üst Düzey Çıkarım), T.O.7.15 (Anahtar Kelimeler), T.O.7.18 (Düşünceyi Geliştirme Yolları), T.O.7.19 (Söz Sanatları), T.O.7.20 (İkna Etme Teknikleri), T.Y.7.1 (Yazma Sürecini Yönetme) + 24 Konuşma/Araştırma Sınavı Konusu Rehberi. Ek-1 tablosunda yer almayan dil bilgisi (Fiiller, Ek Fiil, Zarflar) ve Yazım-Noktalama konuları bu sınav için erişime kapatılmıştır.',
  topics: [
    {
      id: 'tr-soz-varligi-tahmin',
      unitNumber: 1,
      unitTitle: 'Ek-1 • Okuma Becerisi (T.O.7.4)',
      title: 'Bağlamdan Söz Varlığı Anlamı Tahmin Etme',
      emoji: '🔎',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'T.O.7.4. Metinde geçen, anlamını bilmediği söz varlığı unsurlarının (kelime, kelime grubu, deyim) anlamını bağlamdan hareketle tahmin edebilme.',
      summaryPoints: [
        'Bağlam (Söz Gelişi) Nedir? Bir sözcüğün tek başına sözlükteki anlamı değil, içinde geçtiği cümle ve paragrafın tamamından kazandığı özel anlamdır. Aynı sözcük farklı bağlamlarda bambaşka anlamlara gelebilir!',
        '3 Adımda Bağlam Dedektifliği: 1) Bilmediğin sözcüğün bulunduğu cümleyi, bir önceki ve bir sonraki cümleyle birlikte oku. 2) Zıtlık ("ama, oysa, buna karşın") veya açıklama ("yani, başka bir deyişle") ipuçlarını yakala. 3) Tahmin ettiğin anlamı kelimenin yerine koyup cümlenin akıp akmadığını test et!',
        'Gerçek, Mecaz ve Terim Anlam Farkı: Akla ilk gelen sözlük anlamı GERÇEK ("Kuru dallar kırıldı"), gerçek anlamından sıyrılıp kazandığı yeni anlam MECAZ ("Kuru bir selam verip geçti"), bilim/sanat/meslek dalına özgü anlam TERİM anlamdır ("Üçgenin hipotenüsü").',
        'Deyim ve Söz Gruplarında Tahmin: Deyimler çoğunlukla mecaz anlam taşır ("kabuğundan çıkmak", "ufkunu genişletmek", "iğneyle kuyu kazmak"). Cümledeki olayın olumlu mu olumsuz mu olduğuna bakmak anlamı hemen ele verir!',
        'Kök ve Ek İpucu: Kelimenin köküne ve aldığı yapım eklerine bakmak da güçlü bir tahmin yöntemidir (Örn: "sürdürülebilir" = sürdürmek + -ebil- -> uzun süre devam ettirilebilen).'
      ],
      keyTerms: [
        {
          term: 'Bağlam (Söz Gelişi)',
          definition: 'Bir sözcüğün veya söz öbeğinin anlamını netleştiren çevre cümleler ve metnin genel anlam bütünüdür.'
        },
        {
          term: 'Söz Varlığı Unsuru',
          definition: 'Bir dildeki kelimeler, ikilemeler, deyimler, atasözleri ve kalıplaşmış söz gruplarının tamamıdır.'
        },
        {
          term: 'Mecaz Anlam',
          definition: 'Bir sözcüğün gerçek anlamından tamamen uzaklaşarak cümle içinde kazandığı yeni, soyut veya etkileyici anlamdır.'
        },
        {
          term: 'Bağlamsal İpucu',
          definition: 'Metin içinde bilinmeyen sözcüğün anlamını sezdirmeye yarayan eş anlamlı, zıt anlamlı veya açıklayıcı ifadelerdir.'
        }
      ],
      examTips: [
        'Yazılıda Hoca Bunu Sorar! "Altı çizili sözcüğün/ifadenin bu metindeki anlamını kendi cümlelerinizle yazınız." Cevap yazarken kelimenin kendisini tekrar etme ("fedakârlık -> fedakâr olmak" YANLIŞ; "başkaları için kendi çıkarından vazgeçmek" DOĞRU!).',
        'Sözcük gerçek anlamda değil mecaz anlamda kullanılmışsa mutlaka metindeki mecaz anlamını yaz! Örneğin "soğuk bakış" için "ısısı düşük" değil, "ilgisiz, mesafeli, samimiyetsiz" yazmalısın.',
        'Tahminini mutlaka cümlede yerine koy: Anlam bozulmuyorsa %100 doğru yoldasın!'
      ],
      workedExamples: [
        {
          question:
            'Metin: "Küçük yaşta büyük bir başarı yakalayan sporcu, herkesin övgülerine rağmen hiç şımarmadı; aksine her zamanki mütevazı tavrını koruyarak antrenmanlara devam etti."\nBu parçada geçen "mütevazı" sözcüğünün anlamını bağlamdan hareketle yazınız.',
          solution:
            'Bağlam ipucu: "hiç şımarmadı; aksine..." ifadesi zıtlık kuruyor! Şımarmamanın ve böbürlenmemenin zıddı alçak gönüllü olmaktır.\nTahminî Anlam: Alçak gönüllü, gösterişten uzak, böbürlenmeyen.',
          tip: '"Aksine, oysa, buna rağmen" gibi zıtlık bağlaçları aradığın kelimenin tam zıddını hemen yanında saklar!'
        },
        {
          question:
            'Metin: "Projenin başında herkes bu fikrin hayata geçmeyeceğini söylüyordu; ancak Defne tüm engellere göğüs gerdi ve sabırla çalışarak ekibine ilham verdi."\n"Göğüs germek" ve "ilham vermek" söz gruplarının metindeki anlamlarını açıklayınız.',
          solution:
            '• Göğüs germek: Karşılaşılan zorluklara ve engellere yılmadan dayanmak, cesaretle mücadele etmek.\n• İlham vermek: Güzel örnek olup başkalarının da üretme ve başarma isteğini harekete geçirmek, esin kaynağı olmak.',
          tip: 'Deyimleri açıklarken hem eylemin duygusunu hem de metindeki duruma katkısını net yaz!'
        }
      ],
      flashcards: [
        {
          id: 'tr-fc-01',
          front: 'T.O.7.4 sorularında bilinmeyen bir kelimenin anlamını bulmanın en garantili 3 adımı nedir?',
          back: '1) Önceki ve sonraki cümleyi oku. 2) Zıtlık/açıklama ipuçlarını yakala. 3) Tahminini cümlede yerine koyup test et!',
          tag: 'T.O.7.4'
        },
        {
          id: 'tr-fc-02',
          front: 'Açık uçlu sınavda bir kelimenin anlamını açıklarken yapılmaması gereken en büyük hata nedir?',
          back: 'Kelimenin kendisini veya aynı kökten türemiş hâlini tanım diye yazmak! ("Tutarlılık = tutarlı olmaktır" puan getirmez.)',
          tag: 'Yazılı Tüyosu'
        },
        {
          id: 'tr-fc-03',
          front: '"Bu proje okulun çehresini değiştirdi." cümlesinde "çehresini değiştirmek" bağlama göre ne demektir?',
          back: 'Görünüşünü, havasını ve genel durumunu belirgin biçimde yenileyip güzelleştirmek.',
          tag: 'Bağlamdan Tahmin'
        },
        {
          id: 'tr-fc-04',
          front: 'Metinde "oysa, buna karşın, aksine" ifadeleri kelime tahmininde bize nasıl yardım eder?',
          back: 'Önceki ifadeyle ZITLIK kurduğu için bilmediğimiz kelimenin, önceki ifadenin tersi anlamda olduğunu ele verir!',
          tag: 'Bağlam İpucu'
        }
      ]
    },
    {
      id: 'tr-derin-anlam-cikarim',
      unitNumber: 2,
      unitTitle: 'Ek-1 • Okuma Becerisi (T.O.7.8)',
      title: 'Metnin Derin Anlamı ve Üst Düzey Çıkarım',
      emoji: '🧠',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'T.O.7.8. Metnin derin anlamını belirlemeye yönelik üst düzey çıkarımlar yapabilme (ana düşünce, örtülü ileti, yazarın amacı ve tutumu, metinler arası bağ).',
      summaryPoints: [
        'Yüzey Anlam vs Derin Anlam: Yüzey anlam metinde açıkça yazan somut bilgidir ("Ali sabah 7\'de uyandı"). Derin anlam ise satır aralarından akıl yürüterek ulaştığımız gizli mesaj, ana düşünce, yazarın tutumu ve örtülü iletidir.',
        'Üst Düzey Çıkarım (T.O.7.8) Nasıl Yapılır? Metindeki somut ipuçlarını + kendi ön bilgilerini + neden-sonuç ilişkilerini birleştirerek metinde kelimesi kelimesine yazmayan ama kesinlikle kastedilen yargıya ulaşırsın!',
        'Ana Düşünce (Temel Mesaj): "Yazar bu metni niçin yazdı, okura hangi dersi/mesajı vermek istiyor?" sorusunun TÜM metni kapsayan, yargı bildiren tam cümle hâlindeki cevabıdır. Tek bir örneğe (yardımcı düşünceye) takılma!',
        'Yazarın Amacı ve Tutumu: Yazar metinde eleştirel mi, umutlu mu, uyarıcı mı, özlem dolu mu yaklaşıyor? Seçtiği sıfatlar, ünlemler ve geçiş ifadeleri ("ne yazık ki", "oysa", "asıl mesele") yazarın duruşunu hemen gösterir!',
        'Örtülü (Satır Arası) Anlam: Cümlede doğrudan söylenmediği hâlde "artık, bile, yine, sadece, hâlâ" gibi sözcüklerden çıkarılan gizli anlamlardır. Örn: "Bu yıl da yarışmada birinci oldu." -> Önceki yıl(lar)da da birinci olduğu çıkarılır!'
      ],
      keyTerms: [
        {
          term: 'Derin Anlam',
          definition: 'Metnin sözcüklerinin ötesinde, satır aralarındaki ipuçlarıyla kavranan ana mesaj, yazarın amacı ve örtülü iletilerdir.'
        },
        {
          term: 'Üst Düzey Çıkarım',
          definition: 'Metnin bütünündeki kanıtları sentezleyerek yazarın temel görüşüne, tutumuna veya metin dışı sonuçlara ulaşma becerisidir.'
        },
        {
          term: 'Ana Düşünce',
          definition: 'Yazarın okura benimsetmek istediği, metnin bütününü şemsiye gibi kapsayan en genel yargı cümlesidir.'
        },
        {
          term: 'Örtülü Anlam',
          definition: 'Bir cümlede açıkça söylenmeyen ancak kullanılan ipucu sözcüklerle kesin olarak anlaşılabilen ek bilgidir.'
        }
      ],
      examTips: [
        'Ek-1 Ortak Yazılıda T.O.7.8 sorusu en yüksek puanlı sorulardandır! Cevabını mutlaka "Bu metinden ... sonucuna ulaşılır çünkü metinde ..." şeklinde METİNDEN KANIT göstererek yaz!',
        'Ana düşünce ile KONUYU karıştırma: "Kitap okumanın faydaları" = KONU (isim tamlaması). "Düzenli kitap okumak insanın empati ve düşünme gücünü geliştirir." = ANA DÜŞÜNCE (tam cümle!).',
        'Paragrafın özellikle ilk cümlesi ve "kısacası, sonuç olarak, oysaki, asıl önemli olan" gibi geçiş ifadelerinden sonraki son cümleler derin anlamın hazine sandığıdır!'
      ],
      workedExamples: [
        {
          question:
            'Metin: "Eskiden mahallemizde akşamüstü sokak lambaları yandığında çocukların kahkahaları pencerelerden taşardı. Bugün aynı sokak sessiz; lambalar yine yanıyor ama perdelerin ardında yalnızca mavi ekranların soğuk parıltısı var."\nBu metinden çıkarılabilecek derin anlamı ve yazarın tutumunu açıklayınız.',
          solution:
            '• Derin Anlam (Çıkarım): Teknoloji ve ekran bağımlılığı çocukları sokak oyunlarından ve yüz yüze komşuluk ilişkilerinden koparmış, mahalle kültüründeki sıcaklığı azaltmıştır.\n• Yazarın Tutumu: Geçmişteki samimi mahalle yaşamına özlem duyan, günümüzdeki dijital yalnızlığı ise hüzün ve eleştiriyle karşılayan bir tutum sergilemektedir ("mavi ekranların soğuk parıltısı" ifadesi kanıttır).',
          tip: 'Yazarın kullandığı duygu yüklü sözcükleri ("kahkaha" vs "soğuk parıltı") kanıt olarak alıntılamak puanını maksimize eder!'
        },
        {
          question:
            'Metin: "Bir sanatçı, yıllarca süren çalışmalarının ardından ilk sergisini açtığında izleyiciler \'Ne kadar yeteneklisiniz!\' dedi. Sanatçı gülümseyerek \'Keşke çöpe attığım binlerce çizimi de görebilseydiniz.\' diye yanıtladı."\nSanatçının bu sözüyle vermek istediği üst düzey mesaj (ana düşünce) nedir?',
          solution:
            'Büyük başarılar yalnızca doğuştan gelen yetenekle değil; görünmeyen uzun emek, sabır, defalarca deneme ve hatalardan vazgeçmeme süreciyle kazanılır.',
          tip: 'Öyküleyici veya anekdot metinlerde karakterin son sözü neredeyse her zaman ana düşünceyi taşır!'
        }
      ],
      flashcards: [
        {
          id: 'tr-fc-05',
          front: 'Yüzey anlam ile derin anlam arasındaki temel fark nedir?',
          back: 'Yüzey anlam metinde açıkça yazan bilgilerdir; derin anlam ise satır aralarından kanıtlarla yapılan çıkarım ve ana iletidir.',
          tag: 'T.O.7.8'
        },
        {
          id: 'tr-fc-06',
          front: 'Ana düşünce yazarken neden tek sözcük veya tamlama değil tam cümle kurmalıyız?',
          back: 'Çünkü kısa tamlama "konu"yu verir; ana düşünce ise yazarın savunduğu yargıyı bildiren tam bir cümle olmak zorundadır!',
          tag: 'Ana Düşünce'
        },
        {
          id: 'tr-fc-07',
          front: '"Artık akşamları daha düzenli çalışıyorum." cümlesindeki örtülü anlam nedir?',
          back: 'Konuşan kişinin daha önce akşamları düzenli çalışmadığı (veya eskisine göre alışkanlığını değiştirdiği) anlamı gizlidir.',
          tag: 'Örtülü Anlam'
        },
        {
          id: 'tr-fc-08',
          front: 'Üst düzey çıkarım sorusundan tam puan almanın altın kuralı nedir?',
          back: 'Ulaştığın çıkarımı açıkça yazmak + metinden en az bir somut ipucunu/cümleyi gerekçe olarak göstermek!',
          tag: 'Yazılı Tüyosu'
        }
      ]
    },
    {
      id: 'tr-anahtar-kelimeler',
      unitNumber: 3,
      unitTitle: 'Ek-1 • Okuma Becerisi (T.O.7.15)',
      title: 'Bilgilendirici Metinde Anahtar Kelimeleri Belirleme',
      emoji: '🔑',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'T.O.7.15. Bilgilendirici metinde anahtar kelimelerini belirlemeye yönelik çözümleme yapabilme.',
      summaryPoints: [
        'Anahtar Kelime Nedir? Bir bilgilendirici metnin konusunu, ana düşüncesini ve temel kavramlarını tek bakışta özetleyen en önemli sözcük veya kısa kavram gruplarıdır. Metni internette aratsaydın arama kutusuna yazacağın kelimeler anahtar kelimedir!',
        'Anahtar Kelime Seçmenin 4 Altın Ölçütü: 1) Metinde doğrudan veya eş/yakın anlamlarıyla sık tekrar eder. 2) Başlık, ilk cümle ve sonuç cümlesinde öne çıkar. 3) Çıkarıldığında metnin konusu anlaşılmaz hâle gelir. 4) Metnin ayrıntısını değil BÜTÜNÜNÜ temsil eder!',
        'Neler Anahtar Kelime OLAMAZ? "ve, ile, ama, için, bu, şu, çok, bir, olarak, yapmak" gibi bağlaçlar, edatlar, zamirler veya yalnızca tek bir küçük örnekte geçip metnin geneline yayılmayan ayrıntılar anahtar kelime değildir!',
        'İki Sözcüklü Kavramlar Olabilir: "Hayat boyu öğrenme", "küresel ısınma", "geri dönüşüm", "yenilenebilir enerji" gibi tamlamalar bölünmeden tek bir anahtar kavram olarak yazılabilir.',
        'MEB Maarif Modeli 2. Aşama — Gerekçelendirme: T.O.7.15 sorularında sadece 3 anahtar kelime yazmak yetmez; seçtiğin kelimenin metnin ana düşüncesiyle nasıl bir bağ kurduğunu kısaca gerekçelendirmen de istenir!'
      ],
      keyTerms: [
        {
          term: 'Anahtar Kelime',
          definition: 'Bir metnin ana fikrini ve temel bilgi omurgasını temsil eden, metne erişim ve özetleme sağlayan çekirdek kavramdır.'
        },
        {
          term: 'Bilgilendirici Metin',
          definition: 'Okura bir konu hakkında doğru bilgi vermek, açıklamak veya öğretmek amacıyla nesnel ağırlıklı yazılan metin türüdür.'
        },
        {
          term: 'Kavram Ağı',
          definition: 'Metindeki anahtar kelimelerin konu ve ana düşünce etrafında birbirleriyle kurduğu anlam ilişkisidir.'
        },
        {
          term: 'Ayrıntı vs Çekirdek Kavram',
          definition: 'Ayrıntı yalnızca tek bir örneği süsler; çekirdek (anahtar) kavram ise tüm paragrafın üzerine kurulduğu ana taştır.'
        }
      ],
      examTips: [
        'MEB ÖDSGM Örnek Sorusu Formatı (T.O.7.15): Genellikle "A) Metnin 3 anahtar kelimesini yazınız. B) Seçtiğiniz kelimelerden birinin ana düşünceyle ilişkisini açıklayınız." şeklinde iki parçalı gelir!',
        'Kendi kendine "Arama Motoru Testi" yap: Bu metni Google\'da bulmak isteseydin hangi 3 kelimeyi yazardın? İşte en isabetli anahtar kelimeler onlar!',
        'Sadece metinde bir kez geçen özel örnek adını (örneğin bir çiftçinin adını) değil, o örneğin temsil ettiği genel kavramı ("sürdürülebilir tarım", "su tasarrufu") seç!'
      ],
      workedExamples: [
        {
          question:
            'Metin: "Uyku, beynin gün boyu topladığı bilgileri düzenlediği en verimli yenilenme sürecidir. Özellikle büyüme çağındaki gençlerde yetersiz uyku, dikkat dağınıklığına ve öğrenme güçlüğüne yol açar. Düzenli uyku alışkanlığı ise hafızayı güçlendirir, bağışıklık sistemini destekler ve okul başarısını artırır."\n1) Bu metin için 3 anahtar kelime belirleyiniz.\n2) Seçtiğiniz bir kelimenin ana düşünceyle ilişkisini açıklayınız.',
          solution:
            '1) Anahtar Kelimeler: "Düzenli uyku", "hafıza / öğrenme", "sağlık (yenilenme)" (veya "okul başarısı").\n2) Gerekçe: Metnin ana düşüncesi düzenli uykunun zihinsel ve bedensel gelişim için vazgeçilmez olduğudur. "Düzenli uyku" kavramı metnin başından sonuna tüm faydaların ve uyarıların merkezinde yer aldığı için ana fikrin temel taşıyıcısıdır.',
          tip: 'Anahtar kelimelerin birbirinin birebir aynısı olmamasına, metnin farklı temel ayaklarını (ör. uyku + öğrenme + sağlık) kapsamasına dikkat et!'
        },
        {
          question:
            'Bir metin güneş ve rüzgâr enerjisinin fosil yakıtlara göre doğaya daha az zarar verdiğini anlatmaktadır. Öğrenci anahtar kelimeleri "ve, çok, güneş, rüzgâr, 1998" olarak seçmiştir. Hangi seçimler yanlıştır, neden?',
          solution:
            '• "ve" (bağlaç), "çok" (genel miktar sözcüğü) ve "1998" (tekil tarih ayrıntısı) anahtar kelime OLAMAZ.\n• Doğru anahtar kelimeler metnin özünü yansıtan "yenilenebilir enerji", "güneş/rüzgâr enerjisi", "çevre koruma" olmalıdır.',
          tip: 'Bağlaç, edat, sıradan fiil ve tekil detayları hemen ele!'
        }
      ],
      flashcards: [
        {
          id: 'tr-fc-09',
          front: 'Anahtar kelimeyi 5 saniyede bulduran "Arama Motoru Testi" nedir?',
          back: '"Bu metni internette arayıp bulmak isteseydim arama kutusuna hangi 3 kavramı yazardım?" sorusunun cevabı!',
          tag: 'T.O.7.15'
        },
        {
          id: 'tr-fc-10',
          front: '"Ama, çünkü, çok, bu, yapmak" gibi sözcükler neden anahtar kelime seçilemez?',
          back: 'Çünkü bunlar metnin özel konusunu ve temel bilgisini taşımayan genel bağlaç, zamir veya yardımcı sözcüklerdir.',
          tag: 'Anahtar Kelime'
        },
        {
          id: 'tr-fc-11',
          front: 'İki veya üç sözcükten oluşan bir kavram (örn. "hayat boyu öğrenme") tek bir anahtar kelime olabilir mi?',
          back: 'EVET! Anlamca bütünleşmiş tamlama ve kavram grupları bölünmeden tek anahtar kavram olarak yazılır.',
          tag: 'T.O.7.15'
        },
        {
          id: 'tr-fc-12',
          front: 'T.O.7.15 açık uçlu sorusunda anahtar kelimeleri yazdıktan sonra genelde ikinci olarak ne istenir?',
          back: 'Seçilen anahtar kelimenin metnin ANA DÜŞÜNCESİYLE ilişkisini gerekçelendirerek açıklamak!',
          tag: 'Yazılı Tüyosu'
        }
      ]
    },
    {
      id: 'tr-dusunceyi-gelistirme',
      unitNumber: 4,
      unitTitle: 'Ek-1 • Okuma Becerisi (T.O.7.18)',
      title: 'Bilgilendirici Metinde Düşünceyi Geliştirme Yolları',
      emoji: '🛠️',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'T.O.7.18. Bilgilendirici metinde düşünceyi geliştirme yollarını (tanımlama, örneklendirme, karşılaştırma, tanık gösterme, sayısal verilerden yararlanma, benzetme) belirlemeye yönelik çözümleme yapabilme.',
      summaryPoints: [
        '1) Tanımlama: Bir kavramın ne olduğunu açıklayan cümlelerdir. "Bu nedir? Kimdir?" sorusuna cevap verir ve çoğunlukla "...-dır/-dir" veya "...denir" ile biter. Örn: "Empati, insanın kendini karşısındakinin yerine koyabilmesidir."',
        '2) Örneklendirme: Anlatılan soyut düşünceyi somut ve anlaşılır kılmak için bilinen örnekler vermektir ("örneğin, mesela, söz gelimi, gibi"). Örn: "Türkiye\'nin pek çok endemik bitkisi vardır: Ters lale, kazdağı göknarı ve sığla ağacı bunlardandır."',
        '3) Karşılaştırma: İki varlık, durum veya kavramı benzerlik ya da farklılık yönünden kıyaslamaktır. İpucu kelimeler: "daha, en, kadar, göre, ise, oysa, kıyasla". Örn: "Basılı kitaplar dijital ekranlara göre gözü daha az yorar."',
        '4) Tanık Gösterme (Alıntılama): Yazarın kendi görüşünü inandırıcı kılmak için alanında tanınmış bir kişinin HEM ADINA HEM DE SÖZÜNE (çoğunlukla tırnak içinde) yer vermesidir! Örn: "Atatürk\'ün \'Hayatta en hakiki mürşit ilimdir.\' sözü bilimin değerini özetler."',
        '5) Sayısal Verilerden Yararlanma: İstatistik, yüzde, araştırma sonucu, ölçüm ve rakamlarla düşünceyi kanıtlamaktır. Örn: "Araştırmaya göre geri dönüştürülen 1 ton kâğıt, yaklaşık 17 ağacın kesilmesini önler."',
        '6) Benzetme: Bilgilendirici metinde karmaşık bir kavramı daha iyi bilinen bir şeye benzeterek zihinde canlandırmaktır ("gibi, adeta, sanki"). Örn: "Beynimiz, sürekli yeni dosyalar kaydeden dev bir kütüphane gibidir."'
      ],
      keyTerms: [
        {
          term: 'Tanımlama',
          definition: 'Bir kavramın temel özelliklerini belirterek "Nedir?" sorusuna yanıt veren açıklamadır (nesnel veya öznel olabilir).'
        },
        {
          term: 'Tanık Gösterme',
          definition: 'Düşünceyi desteklemek için güvenilir/ünlü bir kişinin adıyla birlikte o kişiye ait sözün aktarılmasıdır.'
        },
        {
          term: 'Karşılaştırma',
          definition: 'Birden fazla kavramın ortak veya farklı yönlerinin "en, daha, kadar, ise" gibi ipuçlarıyla kıyaslanmasıdır.'
        },
        {
          term: 'Sayısal Verilerden Yararlanma',
          definition: 'Anlatılanları nesnel ve kanıtlanabilir kılmak için istatistik, yüzde veya ölçüm değerleri kullanmaktır.'
        },
        {
          term: 'Örneklendirme',
          definition: 'Savunulan düşünceyi görünür ve somut hâle getirmek için ilgili örnekler sıralamaktır.'
        }
      ],
      examTips: [
        'EN MEŞHUR SINAV TUZAĞI — Tanık Gösterme vs Örneklendirme: Metinde sadece "Yunus Emre, Mevlana ve Hacı Bektaş Anadolu\'yu aydınlatmıştır." diyorsa (SÖZLERİ YOKSA) bu TANIK GÖSTERME DEĞİL, ÖRNEKLENDİRMEDİR! Tanık gösterme için KİŞİ + SÖZ şart!',
        'Sayısal Veri Tuzağı: Her rakam sayısal veri değildir! "1923 yılında Cumhuriyet ilan edildi." tarih bilgisidir; sayısal veri ise araştırma, yüzde, istatistik veya ölçüm kanıtı sunar ("%72 artış", "17 ağaç").',
        'Kodlama "TÖK-TSB": Tanımlama, Örneklendirme, Karşılaştırma, Tanık Gösterme, Sayısal Veri, Benzetme! Paragrafı okurken bu 6\'lı listeyi hızla tara!'
      ],
      workedExamples: [
        {
          question:
            'Metin: "Biyomimikri, doğadaki canlıların tasarım sırlarını örnek alarak teknolojik çözümler üretme bilimidir. Örneğin Japonya\'daki yüksek hızlı trenlerin burun tasarımı, suya sıçrama yapmadan dalan yalıçapkını kuşunun gagası örnek alınarak yapılmıştır. Bu tasarım sayesinde trenlerin elektrik tüketimi %15 azalmış, hızı ise eskisine göre %10 artmıştır."\nBu metinde kullanılan düşünceyi geliştirme yollarından ÜÇ tanesini metinden kanıt göstererek yazınız.',
          solution:
            '1) Tanımlama: "Biyomimikri, doğadaki canlıların... üretme bilimidir." ("Biyomimikri nedir?" sorusuna cevap veriyor).\n2) Örneklendirme: "Örneğin Japonya\'daki yüksek hızlı trenlerin..." (somut örnek verilmiş).\n3) Sayısal Verilerden Yararlanma: "%15 azalmış, %10 artmıştır." (ölçüm ve istatistik kullanılmış).\n(Ek olarak "eskisine göre" ifadesiyle Karşılaştırma da mevcuttur!)',
          tip: 'Açık uçlu sınavda tekniğin adını yazıp metinden o cümleyi kanıt olarak göstermek tam puanın anahtarıdır!'
        },
        {
          question:
            'Aşağıdaki iki cümle arasındaki düşünceyi geliştirme yolu farkını açıklayınız:\nA) "Dilimizi koruyan yazarlar arasında Nurullah Ataç ve Oktay Akbal öne çıkar."\nB) "Dilimizi korumalıyız; çünkü Oktay Akbal\'ın da dediği gibi \'Dil, bir ulusun hafızasıdır.\'"',
          solution:
            '• A cümlesinde yazarların yalnızca isimleri sayıldığı için ÖRNEKLENDİRME vardır.\n• B cümlesinde ise Oktay Akbal\'ın hem adı hem de sözü doğrudan aktarıldığı için TANIK GÖSTERME vardır.',
          tip: 'Kişi adı + Sözü = Tanık Gösterme! Sadece kişi adı = Örneklendirme!'
        }
      ],
      flashcards: [
        {
          id: 'tr-fc-13',
          front: '6 temel düşünceyi geliştirme yolunun "TÖK-TSB" kodlaması nedir?',
          back: 'Tanımlama, Örneklendirme, Karşılaştırma, Tanık Gösterme, Sayısal Verilerden Yararlanma, Benzetme.',
          tag: 'T.O.7.18'
        },
        {
          id: 'tr-fc-14',
          front: 'Bir metinde ünlü bir yazarın sadece adı geçip sözü geçmiyorsa bu tanık gösterme midir?',
          back: 'HAYIR! Sözü yoksa ÖRNEKLENDİRMEDİR. Tanık gösterme için mutlaka Kişi + Sözü birlikte olmalıdır.',
          tag: 'Sınav Tuzağı'
        },
        {
          id: 'tr-fc-15',
          front: 'Karşılaştırma cümlelerini ele veren 5 sihirli sözcük hangisidir?',
          back: 'En, daha, kadar, göre, ise (ayrıca "oysa, kıyasla, benzer şekilde").',
          tag: 'Karşılaştırma'
        },
        {
          id: 'tr-fc-16',
          front: 'Bir cümlenin "Tanımlama" olduğunu nasıl kanıtlarsın?',
          back: 'Cümleye "Bu nedir?" veya "Bu kimdir?" sorusunu sorduğunda doğrudan yanıt veriyorsa (genellikle "...-dır/-dir / ...denir") tanımlamadır!',
          tag: 'Tanımlama'
        }
      ]
    },
    {
      id: 'tr-soz-sanatlari',
      unitNumber: 5,
      unitTitle: 'Ek-1 • Okuma Becerisi (T.O.7.19)',
      title: 'Metindeki Söz Sanatları ve Anlatıma Katkısı',
      emoji: '🎨',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'T.O.7.19. Metindeki söz sanatlarını (benzetme, kişileştirme, konuşturma, abartma, tezat) belirlemeye yönelik çözümleme yapabilme.',
      summaryPoints: [
        '1) Benzetme (Teşbih): Anlatımı güçlendirmek için aralarında ilgi bulunan iki varlıktan zayıf olanı güçlü olana benzetmektir. 4 unsuru vardır: Benzeyen, Kendisine Benzetilen, Benzetme Yönü, Benzetme Edatı ("gibi, kadar"). Örn: "Pamuk gibi yumuşak bulutlar."',
        '2) Kişileştirme (Teşhis): İnsana ait duygu, düşünce veya davranışları (ağlamak, gülümsemek, fısıldamak, küsmek) insan dışındaki varlıklara aktarmaktır. Örn: "Sonbahar rüzgârı hüzünle şarkı söylüyordu."',
        '3) Konuşturma (İntak): İnsan dışındaki bir varlığın (hayvan, bitki, cansız nesne) doğrudan konuşturulmasıdır. Örn: "Yaşlı çınar, \'Gölgemde dinlenin çocuklar!\' diye seslendi." UNUTMA: Her konuşturmada kişileştirme vardır ama her kişileştirmede konuşturma yoktur!',
        '4) Abartma (Mübalağa): Bir durumu, duyguyu veya olayı gerçekte olamayacak kadar büyük ya da küçük göstermektir. Örn: "Bir of çeksem karşıki dağlar yıkılır." / "Dünyalar kadar ödevim var."',
        '5) Karşıtlık (Tezat): Anlamca birbirine zıt kavramları, kelimeleri veya çelişen durumları aynı dizede/cümlede bir arada kullanmaktır. Örn: "Ağlarım hatıra geldikçe gülüştüklerimiz." / "Karlar etrafı beyaz bir karanlığa gömdü."'
      ],
      keyTerms: [
        {
          term: 'Benzetme (Teşbih)',
          definition: 'Zayıf bir özelliğe sahip varlığın, o özelliği güçlü biçimde taşıyan başka bir varlığa benzetilmesidir.'
        },
        {
          term: 'Kişileştirme (Teşhis)',
          definition: 'İnsan dışındaki varlıklara insana özgü özellik ve duygular yüklenmesidir.'
        },
        {
          term: 'Konuşturma (İntak)',
          definition: 'İnsan dışındaki varlıkların kendi ağızlarından söz söyletilerek konuşturulmasıdır.'
        },
        {
          term: 'Abartma (Mübalağa)',
          definition: 'Etkiyi artırmak için bir niteliği veya olayı olduğundan çok fazla ya da çok az göstermektir.'
        },
        {
          term: 'Karşıtlık (Tezat)',
          definition: 'Zıt anlamlı sözcük veya durumların bir arada kullanılarak anlatımda güçlü bir vurgu oluşturulmasıdır.'
        }
      ],
      examTips: [
        'T.O.7.19 sorularında sadece sanatın adını yazmak yetmez! Hangi varlıklar arasında/nasıl yapıldığını ve metne ne kattığını ("anlatımı canlandırmış, duyguyu güçlendirmiştir") mutlaka açıkla!',
        'Kişileştirme vs Konuşturma Tuzağı: "Dalgalar öfkeyle kayalara bağırıyordu." -> Sadece KİŞİLEŞTİRME (ne söylediği yazmıyor!). "Dalgalar \'Yolumuzdan çekilin!\' diye haykırdı." -> KONUŞTURMA!',
        'Karşıtlık (Tezat) sadece zıt anlamlı iki kelime değil, zıt iki durum da olabilir ("Var olan yokluğun ömrünü sürmek" veya "beyaz karanlık").'
      ],
      workedExamples: [
        {
          question:
            'Dize: "Sabahtan uğradım ben bir fidana / Dedim mahmur musun, söyledi yok yok!"\nBu dizelerde hangi söz sanatı öne çıkmaktadır? Nasıl yapıldığını açıklayınız.',
          solution:
            'KONUŞTURMA (İntak) sanatı kullanılmıştır. İnsan dışındaki bir varlık olan "fidan", şairin sorusuna "yok yok" diyerek doğrudan konuşturulmuştur (aynı zamanda kişileştirme de içerir).',
          tip: 'İnsan dışındaki varlığın kurduğu bir söz varsa ilk cevap her zaman KONUŞTURMA olur!'
        },
        {
          question:
            'Cümle: "Özlemin dağlar kadar büyüdü içimde; hem güler yüzün gelir aklıma hem gözyaşlarım diner mi bilmem."\nBu cümledeki İKİ söz sanatını belirleyip açıklayınız.',
          solution:
            '1) Abartma (Mübalağa) ve Benzetme: Özlemin "dağlar kadar büyümesi" hem benzetme ("kadar") hem de olamayacak ölçüde abartma içerir.\n2) Karşıtlık (Tezat): "Güler yüz" (sevinç) ile "gözyaşı" (üzüntü) zıt duygu ve durumları bir arada verilerek özlem duygusu derinleştirilmiştir.',
          tip: 'Bir cümlede birden fazla söz sanatı bulunabilir; sorunun "bir" mi "iki" mi istediğine dikkat et!'
        }
      ],
      flashcards: [
        {
          id: 'tr-fc-17',
          front: 'Benzetmenin 4 ögesi nelerdir? ("Aslan gibi cesur asker")',
          back: 'Benzeyen (asker), Kendisine Benzetilen (aslan), Benzetme Yönü (cesur), Benzetme Edatı (gibi).',
          tag: 'T.O.7.19'
        },
        {
          id: 'tr-fc-18',
          front: '"Kuşlar sabahleyin şarkı söylüyordu." dizesinde konuşturma var mıdır?',
          back: 'HAYIR, yalnızca KİŞİLEŞTİRME vardır! Konuşturma olması için kuşların ne söylediği söz/cümle olarak aktarılmalıdır.',
          tag: 'Sınav Tuzağı'
        },
        {
          id: 'tr-fc-19',
          front: '"Bir damla suda boğulacak kadar telaşlıydı." cümlesinde hangi söz sanatı vardır?',
          back: 'ABARTMA (Mübalağa)! Telaş duygusu gerçeküstü biçimde büyütülmüştür.',
          tag: 'Abartma'
        },
        {
          id: 'tr-fc-20',
          front: '"Karanlık gecede umudun bembeyaz ışığı doğdu." cümlesindeki söz sanatı hangisidir?',
          back: 'KARŞITLIK (Tezat)! "Karanlık" ve "bembeyaz ışık" zıt kavramları bir arada kullanılmıştır.',
          tag: 'Karşıtlık'
        }
      ]
    },
    {
      id: 'tr-ikna-teknikleri',
      unitNumber: 6,
      unitTitle: 'Ek-1 • Okuma Becerisi (T.O.7.20)',
      title: 'Metinde Kullanılan İkna Etme Teknikleri',
      emoji: '🎯',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'T.O.7.20. Metinde kullanılan ikna etme tekniklerini belirlemeye yönelik çözümleme yapabilme.',
      summaryPoints: [
        'İkna Etme Nedir? Yazarın veya konuşmacının bir fikri, davranışı ya da ürünü okura benimsetmek için kullandığı bilinçli iletişim yöntemleridir. MEB Maarif Modeli bu teknikleri hem tanımamızı hem de reklamlara/metinlere eleştirel bakmamızı ister!',
        '1) Kıtlık (Azlık) Tekniği: Fırsatın sınırlı sürede veya sınırlı sayıda olduğunu vurgulayarak "kaçırma korkusu" uyandırır. Örn: "Atölyemizde yalnızca son 4 kişilik kontenjan kaldı, hemen kayıt olun!"',
        '2) Karşılıkta Bulunma Tekniği: Önce ücretsiz bir hediye, iyilik veya hizmet sunup ardından karşı taraftan bir talepte bulunarak borçluluk hissi yaratır. Örn: "Sizin için ücretsiz ders rehberi hazırladık; şimdi sizden de sayfamızı üç arkadaşınıza önermenizi rica ediyoruz."',
        '3) Sevgi / Hoşlanma (Sempati) Tekniği: Samimi övgü, sıcak dil veya hedef kitlenin sevdiği/hayran olduğu rol modelleri kullanarak olumlu duyguyla ikna etmektir. Örn: "Senin gibi duyarlı ve bilinçli bir gence doğayı korumak çok yakışır!"',
        '4) Karşıtlık (Zıtlık) Tekniği: İki zıt seçeneği (ör. sağlıksız/sağlıklı, pahalı/uygun, yorgun/enerjik) yan yana koyarak istenen tercihi çok daha çekici gösterir. Örn: "Kahvaltı yapmadan derse girenler çabuk yorulurken düzenli kahvaltı yapanlar gün boyu zinde kalır."',
        '5) Diğer Temel İkna Teknikleri (Otorite, Toplumsal Kanıt, Tutarlılık, Uzlaşma): OTORİTE (uzman/doktor/bilim insanı görüşü), TOPLUMSAL KANIT ("Milyonlarca kişinin tercihi!"), TUTARLILIK (geçmiş söz ve değerlerle uyumlu davranmaya çağırma: "Çevre dostuyum demiştin, o hâlde fidan dikimine katıl!"), UZLAŞMA (orta yol bularak ortak paydada buluşturma).'
      ],
      keyTerms: [
        {
          term: 'Kıtlık (Azlık) Tekniği',
          definition: 'Bir ürün, kontenjan veya zamanın sınırlı olduğunu vurgulayarak aciliyet ve kaçırma korkusuyla ikna etme yöntemidir.'
        },
        {
          term: 'Karşılıkta Bulunma',
          definition: 'Önce ücretsiz bir iyilik/hediye verip ardından karşı taraftan bir destek veya eylem talep etme tekniğidir.'
        },
        {
          term: 'Otoriteye Başvurma',
          definition: 'Alanında uzman, yetkili veya saygın kişi/kurumların onayına dayanarak güven ve inandırıcılık oluşturmaktır.'
        },
        {
          term: 'Toplumsal Kanıt',
          definition: '"Çoğunluk bunu tercih ediyor, herkes bunu yapıyor" algısıyla okuru aynı davranışa yönlendirmektir.'
        },
        {
          term: 'Tutarlılık & Karşıtlık',
          definition: 'Tutarlılık kişinin kendi geçmiş sözlerine/ilkelerine seslenir; Karşıtlık ise iki zıt durumu kıyaslayarak birini öne çıkarır.'
        }
      ],
      examTips: [
        'MEB 2026–2027 Ek-1 YILDIZ KONUSU (T.O.7.20)! En çok sorulan 4 teknik: KITLIK ("son 3 ürün/sadece bugün"), KARŞILIKTA BULUNMA ("ücretsiz sunduk, sizden ricamız..."), OTORİTE ("uzman hekimler öneriyor"), TOPLUMSAL KANIT ("1 milyon kişi bunu seçti")!',
        'Soru çözerken metindeki ipucunu yakala: "Son şans / sınırlı" -> Kıtlık! "Hediye / ücretsiz verdik, şimdi sen..." -> Karşılıkta Bulunma! "Övgü / senin gibi akıllı" -> Sevgi/Hoşlanma! "Daha önce söz vermiştin" -> Tutarlılık!',
        'Açık uçlu sınavda tekniğin adını yazdıktan sonra "Metinde ... ifadesiyle bu teknik kullanılmıştır" diye cümleyi kanıt göster!'
      ],
      workedExamples: [
        {
          question:
            'Metin: "Sevgili öğrenciler, sizin için günlerce emek verip tamamen ücretsiz bir deneme kitapçığı hazırladık. Hiçbir ücret almadan paylaştığımız bu kitapçıktan yararlandıktan sonra sizden tek ricamız, okul kütüphanemize birer kitap bağışlamanızdır."\nBu metinde kullanılan temel ikna etme tekniği hangisidir? Gerekçesiyle açıklayınız.',
          solution:
            'KARŞILIKTA BULUNMA (İyiliğe Karşılık Verme) tekniği kullanılmıştır.\nGerekçe: Önce öğrencilere karşılıksız/ücretsiz bir deneme kitapçığı sunularak iyilik yapılmış, hemen ardından kütüphaneye kitap bağışlamaları istenerek karşılık verme duygusu harekete geçirilmiştir.',
          tip: '"Önce ücretsiz/hediye iyilik -> hemen ardından istek/rica" kalıbı %100 Karşılıkta Bulunma tekniğidir!'
        },
        {
          question:
            'Aşağıdaki iki reklam/duyuru cümlesinde kullanılan ikna tekniklerini ayrı ayrı belirleyiniz:\n1) "Türkiye\'de 2 milyondan fazla öğrencinin tercih ettiği bu uygulama, uzman pedagogların tam onayını aldı!"\n2) "Yaz bilim kampı için sadece 5 kişilik boş yer kaldı; bu fırsatı kaçırmadan bugün kaydol!"',
          solution:
            '1) "2 milyondan fazla öğrencinin tercih ettiği" -> TOPLUMSAL KANIT; "uzman pedagogların tam onayı" -> OTORİTE tekniği.\n2) "Sadece 5 kişilik boş yer kaldı / bugün kaydol" -> KITLIK (AZLIK) tekniği (hem sayı hem zaman sınırlaması yapılmış!).',
          tip: 'Tek bir cümlede birden fazla ikna tekniği bir arada kullanılabilir; her ipucunu ayrı ayrı değerlendir!'
        }
      ],
      flashcards: [
        {
          id: 'tr-fc-21',
          front: '"Kampanya yalnızca bu akşam saat 22.00\'ye kadar geçerli, son 4 bilet!" hangi ikna tekniğidir?',
          back: 'KITLIK (Azlık) Tekniği! Süre ve sayı sınırlamasıyla kaçırma korkusu oluşturulmuştur.',
          tag: 'T.O.7.20'
        },
        {
          id: 'tr-fc-22',
          front: 'Önce ücretsiz bir rehber veya hediye verip sonra okurdan bir şey istemek hangi tekniktir?',
          back: 'KARŞILIKTA BULUNMA Tekniği!',
          tag: 'İkna Teknikleri'
        },
        {
          id: 'tr-fc-23',
          front: '"10 diş hekiminden 9\'u bu diş fırçasını öneriyor." cümlesinde hangi ikna tekniği vardır?',
          back: 'OTORİTE (Uzman Görüşü) Tekniği! (Ayrıca çoğunluk vurgusuyla Toplumsal Kanıtı da destekler.)',
          tag: 'Otorite'
        },
        {
          id: 'tr-fc-24',
          front: '"Geçen hafta spora düzenli başlayacağına söz vermiştin, o hâlde bugün antrenmana gelmelisin." hangi tekniktir?',
          back: 'TUTARLILIK Tekniği! Kişinin daha önceki sözü ve değeri hatırlatılarak tutarlı davranması isteniyor.',
          tag: 'Tutarlılık'
        },
        {
          id: 'tr-fc-25',
          front: '"Düzenli kitap okumazsan kelime dağarcığın dar kalır; her gün 20 sayfa okursan düşüncelerini çok akıcı anlatırsın." hangi tekniktir?',
          back: 'KARŞITLIK (Zıtlık) Tekniği! Olumsuz ve olumlu iki zıt sonuç yan yana konarak doğru davranış cazip kılınmıştır.',
          tag: 'Karşıtlık'
        }
      ]
    },
    {
      id: 'tr-yazma-sureci',
      unitNumber: 7,
      unitTitle: 'Ek-1 • Yazma Becerisi (T.Y.7.1)',
      title: 'Yazma Sürecini Yönetme: Amaç, Hedef Kitle, Selam & Hitap',
      emoji: '✍️',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'T.Y.7.1. Yazma sürecini yönetebilme (amaç, bağlam, hedef kitle, dijital dâhil yazma ortamı/aracı; yazılı etkileşimde uygun selam, hitap ve sonlandırma ifadeleri).',
      summaryPoints: [
        'Yazma Sürecinin 4 Aşaması: 1) PLANLAMA (Amaç, konu, hedef kitle, ortam/araç ve ana düşünceyi belirleme). 2) TASLAK OLUŞTURMA (Giriş–Gelişme–Sonuç akışıyla fikirleri kâğıda/ekrana dökme). 3) GÖZDEN GEÇİRME VE DÜZENLEME (Mantık akışı, hedef kitleye uygun dil, gereksiz tekrarları ayıklama, imla kontrolü). 4) PAYLAŞMA (Seçilen ortamda okura sunma).',
        'Hedef Kitle ve Bağlam Neden Önemlidir? Okul müdürüne yazılan dilekçe/e-posta ile yakın arkadaşına yazılan mesajın dili ASLA aynı olamaz! Hedef kitlenin yaşı, statüsü ve resmiyet derecesi kullandığımız sözcükleri, hitapları ve üslubumuzu belirler.',
        'Yazılı Etkileşimde Selam, Hitap ve Sonlandırma Kalıpları: RESMÎ (Müdür, Kurum, Öğretmen): "Sayın Müdürüm," / "Değerli Öğretmenim," ... "Gereğini bilgilerinize arz ederim.", "Saygılarımla,". YARI RESMÎ (Yazar, Kulüp Sorumlusu): "Merhaba Elif Hanım," ... "İyi çalışmalar dilerim.". SAMİMİ (Arkadaş, Aile): "Sevgili Mert," / "Selam Can!" ... "Görüşmek üzere,", "Sevgilerle,".',
        'Dijital Yazma Ortamları ve İletişim Etiği: E-posta, okul forumu veya mesajlaşma uygulamalarında yazarken açık bir "Konu" başlığı yazmak, TAMAMI BÜYÜK HARFLE YAZMAKTAN (bağırma izlenimi verir!) kaçınmak, kısaltmaları resmî yazılarda kullanmamak ("slm, nbr" ✗) ve nazik kapanış yapmak şarttır.',
        'Taslak Geliştirme Becerisi: Kısa, kopuk ve tekrarlı bir ilk taslağı geçiş ifadeleri ("ancak, bu nedenle, örneğin"), somut örnekler ve mantıksal sırayla güçlendirmek T.Y.7.1\'in temel göstergesidir!'
      ],
      keyTerms: [
        {
          term: 'Hedef Kitle',
          definition: 'Yazılan metnin ulaşması planlanan, yaşına ve konumuna göre dil ile üslubun uyarlandığı okur grubudur.'
        },
        {
          term: 'Yazma Amacı',
          definition: 'Metnin neden kaleme alındığıdır (bilgilendirmek, ikna etmek, ricada bulunmak, deneyim paylaşmak vb.).'
        },
        {
          term: 'Hitap ve Kapanış Kalıpları',
          definition: 'Yazılı etkileşimi (e-posta, mektup, dilekçe, mesaj) hedef kitleye uygun nezaketle başlatan ve sonlandıran ifadelerdir.'
        },
        {
          term: 'Taslak Oluşturma & Düzenleme',
          definition: 'Fikirlerin ilk kez yazıya dökülmesi (taslak) ve ardından anlam akışı, içerik ve üslup açısından iyileştirilmesidir.'
        },
        {
          term: 'Dijital Yazma Etiği',
          definition: 'E-posta ve dijital mesajlaşmalarda saygılı dil, doğru hitap, açık konu başlığı ve anlaşılır anlatım kurallarına uymaktır.'
        }
      ],
      examTips: [
        'Ek-1 Yazılısında T.Y.7.1 Soru 7 (15 Puan!) olarak iki biçimde gelebilir: 1) Belirli bir hedef kitleye (okul müdürü, belediye, yazar, arkadaş) uygun selam–hitap–kapanışla e-posta/mektup/plan yazma; 2) Verilen kusurlu bir taslağı düzenleyip geliştirme!',
        'Resmî bir e-posta veya mektupta mutlaka şu 4 parçayı eksiksiz yaz: 1) Uygun Hitap ("Sayın Müdürüm,"), 2) Yazma Amacı & Nazik İstek, 3) Kısa Gerekçe/Öneri, 4) Uygun Kapanış + Ad-Soyad ("Saygılarımla, ...").',
        'Öğretmene veya müdüre yazarken "Selam hocam", "Bence hemen alın", "İyi günler kanka" gibi günlük/kaba ifadelerden kesinlikle kaçın!'
      ],
      workedExamples: [
        {
          question:
            'Okulunuzdaki "Doğa ve Bilim Kulübü" adına, okul bahçesine geri dönüşüm kutuları konulması için okul müdürünüze bir e-posta yazacaksınız. Yazma planınızı (amaç, hedef kitle, ortam) ve uygun selam–hitap–kapanış ifadeleriyle kısa e-postanızı oluşturunuz.',
          solution:
            '• Yazma Planı -> Amaç: Geri dönüşüm kutusu talebinde bulunmak ve ikna etmek | Hedef Kitle: Okul Müdürü (Resmî) | Ortam/Araç: Kurumsal E-posta.\n• Konu: Okul Bahçesi İçin Geri Dönüşüm Kutusu Talebi\n• E-posta: "Sayın Müdürüm,\nDoğa ve Bilim Kulübü öğrencileri olarak okulumuzda çevre bilincini artırmak ve kâğıt-plastik atıkları kaynağında ayrıştırmak istiyoruz. Bu amaçla okul bahçemizin belirli noktalarına geri dönüşüm kutuları yerleştirilmesi konusunda desteklerinizi rica ediyoruz. Kulüp olarak öğrencilerimize bilgilendirme afişleri hazırlamaya da hazırız.\nDeğerli katkılarınız için şimdiden teşekkür eder, saygılarımı sunarım.\n7-A Sınıfı / Doğa ve Bilim Kulübü Sözcüsü"',
          tip: 'Resmî e-postada "Konu + Sayın Müdürüm + Amaç/Gerekçe + Saygılarımla + İmza" beşlisi tam puan garantiler!'
        },
        {
          question:
            'Bir öğrenci arkadaşına kitap okumanın yararlarını anlatmak için şu ilk taslağı yazmış: "Kitap okuyalım, kitap çok iyi. Ben kitap okuyorum. Kitap okuyunca akıllı oluruz."\nBu taslağı yazma süreci ilkelerine (selam/hitap, akış, örnek ekleme, kapanış) göre geliştirerek yeniden yazınız.',
          solution:
            '"Sevgili Kerem,\nGeçen gün sorduğun okuma alışkanlığı hakkında düşüncelerimi paylaşmak istedim. Düzenli kitap okumak yalnızca yeni kelimeler öğrenmemizi değil, farklı insanların dünyasını anlayarak empati kurmamızı da sağlar. Örneğin geçen hafta bitirdiğim bilim kurgu romanı sayesinde hayal gücümün ne kadar canlandığını fark ettim. Sen de her akşam yatmadan önce on beş dakika okuyarak başlayabilirsin.\nGörüşmek üzere, sevgilerle!"',
          tip: 'Taslak düzeltmede: 1) Hitap/kapanış ekle, 2) Tekrarları sil ("kitap, kitap, kitap"), 3) Geçiş ifadesi ve somut örnek ekle!'
        }
      ],
      flashcards: [
        {
          id: 'tr-fc-26',
          front: 'Yazma sürecini yönetmenin 4 temel aşaması sırasıyla nelerdir?',
          back: '1) Planlama (amaç, hedef kitle, ortam) -> 2) Taslak Oluşturma -> 3) Gözden Geçirme ve Düzenleme -> 4) Paylaşma.',
          tag: 'T.Y.7.1'
        },
        {
          id: 'tr-fc-27',
          front: 'Okul müdürüne yazılan resmî bir e-posta hangi hitap ve kapanış ifadeleriyle başlar ve biter?',
          back: 'Başlangıç: "Sayın Müdürüm," | Kapanış: "Saygılarımla," veya "Bilgilerinize arz ederim."',
          tag: 'Selam & Hitap'
        },
        {
          id: 'tr-fc-28',
          front: 'Dijital yazışmalarda TAMAMI BÜYÜK HARFLE yazmak neden yanlış kabul edilir?',
          back: 'Dijital iletişim etiğinde tamamen büyük harf kullanmak "bağırmak / öfkelenmek" anlamı taşır ve nezakete aykırıdır.',
          tag: 'Dijital Etik'
        },
        {
          id: 'tr-fc-29',
          front: 'Yazmaya başlamadan önce "Hedef Kitle"yi belirlemek metnimizde neyi değiştirir?',
          back: 'Kullanacağımız selam-hitap kalıplarını, dilin resmiyet derecesini, sözcük seçimini ve vereceğimiz örnekleri belirler!',
          tag: 'Hedef Kitle'
        }
      ]
    },
    {
      id: 'tr-konusma-24-konu',
      unitNumber: 8,
      unitTitle: 'Konuşma & Araştırma Sınavı Rehberi',
      title: '24 İlginç Araştırma & Konuşma Sınavı Konusu',
      emoji: '🎤',
      examWeight: 'Yüksek',
      mebKazanimi:
        'Konuşma ve Araştırma Sınavı Rehberi: Okulun belirlediği 24 ilginç araştırma konusunda doğru, akıcı, giriş–gelişme–sonuç bütünlüklü 2 dakikalık sunum hazırlayabilme.',
      summaryPoints: [
        'Doğa, Coğrafya & İnsan Bilimi (Konu 1–6): (1) Dünyanın en sessiz yeri: Microsoft Yankısız Odası (-20,6 dBA) & Orfield Laboratuvarı — duvarlardaki yutucu kamalar yüzünden kendi kalp atışını duyarsın! (2) Hiç güneş batmayan yerler: Norveç/İzlanda/Kuzey Kutbu\'nda 23°27\' eksen eğikliği nedeniyle yazın yaşanan "Gece Yarısı Güneşi". (3) Dünyanın en büyük çölü: Çöl = çok az yağış alan yer! En büyük soğuk çöl ANTARKTİKA (~14 milyon km²), en büyük sıcak çöl SAHRA (~9,2 milyon km²). (4) Dünyada ~7.000\'den fazla (yaklaşık 7.100) yaşayan dil vardır! (5) Neden rüya görürüz: REM uykusunda beyin anıları işler, duyguları düzenler ve hafızayı pekiştirir. (6) Parmak izleri neden farklı: Genetik ana şablonu kurar ama anne karnındaki mikro çevre koşulları tek yumurta ikizlerinde bile izleri benzersiz kılar!',
        'Tarih, Ticaret & Kütüphaneler (Konu 7–11): (7 & 9) Çin Seddi neden ve nasıl yapıldı: Kuzeyden gelen göçebe akınlarına (özellikle Hun akınları) karşı savunma, gözetleme kuleleriyle duman haberleşmesi ve İpek Yolu sınır/gümrük kontrolü için yüzyıllar boyu inşa edildi (~21.000 km). (8) En eski yerleşik şehirler: Eriha (Jericho, ~MÖ 9000), kesintisiz yerleşim Şam ve Anadolu\'nun Neolitik incisi Çatalhöyük (Konya, ~MÖ 7400). (10) İpek Yolu\'nun önemi: Çin\'den Avrupa\'ya yalnızca ipek ve baharat değil, kâğıt, pusula, matbaa ve kültürler arası bilim köprüsü kurdu! (11) En eski kütüphane: Bilinen en eski kraliyet kütüphanesi Asurbanipal\'in Ninova Kütüphanesi (kil tabletler), antik çağın dev kütüphanesi İskenderiye, bugün hâlâ açık en eski kütüphane ise Fas\'taki El-Karaviyyin (859)!',
        'Osmanlı, Zaman, Yazı & Kahve (Konu 12–15): (12) Osmanlı\'nın ilginç meslekleri: Saka (temiz su taşıyan), Muvakkit (güneş/mekanik saatle vakit hesaplayan), Şerbetçi (ibrikle şerbet dağıtan), Arayıcı esnafı (külden değerli eşya arayan), Kâğıtçı/Mühreci, Hamam natırı. (13) İlk saatler: Önce Güneş saati (gölge), gece için Su saati (klepsidra), Kum saati ve Mum saati icat edildi. (14) İlk yazıyı kim buldu: Sümerler (yaklaşık MÖ 3200, Mezopotamya) ürün kayıtları için kil tabletlerde çivi yazısını icat etti ve Tarih Çağları başladı! (15) Türk kahvesinin tarihi: 16. yy\'da Yemen Valisi Özdemir Paşa İstanbul\'a getirdi; cezvede telvesiyle pişirme yöntemi bize özgüdür ve 2013\'te UNESCO Somut Olmayan Kültürel Miras listesine girdi!',
        'Dünya Kültürleri & Gizemli Anıtlar (Konu 16–18): (16) Dünyanın en ilginç yemekleri: İzlanda\'da fermente köpek balığı (Hákarl), Japonya\'da özel lisanslı aşçıların hazırladığı balon balığı (Fugu), İsveç\'te keskin kokulu fermente ringa (Surströmming), Meksika\'da karınca yumurtası (Escamoles). (17) Nazca Çizgileri (Peru): Çölün koyu çakılları sıyrılarak çizilmiş, yalnızca havadan tam görülebilen dev sinek kuşu, maymun ve örümcek jeoglifleri (MÖ 500–MS 500). (18) Stonehenge Taşları (İngiltere): Yaklaşık 4.500–5.000 yıl önce dev taş bloklarla kurulmuş, yaz-kış gündönümü güneş hareketleriyle hizalı gizemli anıt!',
        'Bilim, Eğitim & İlginç Yasalar (Konu 19–21): (19) Yanlışlıkla bulunan icatlar: Penisilin (1928, Alexander Fleming\'in küflenen kabı!), Mikrodalga fırın (1945, Percy Spencer\'ın cebinde eriyen çikolata!), X-ışını (1895, Wilhelm Röntgen), Cırt cırt/Velcro (1941, dulavrat otu tohumları!). (20) Farklı ülkelerde eğitim sistemleri: Finlandiya (az ödev, oyun temelli ve eşitlikçi eğitim), Japonya (sınıf temizliği ve sorumluluk kültürü), Güney Kore (yüksek teknoloji ve yoğun sınav temposu). (21) Dünyanın ilginç yasaları: Singapur\'da temizlik için tıbbi amaç dışı sakız satışı yasak; Venedik San Marco Meydanı\'nda güvercin beslemek yasak; İsviçre\'de sosyal hayvan olduğu için tek başına kobay faresi (guinea pig) beslemek yasak!',
        'Takvimler, Diller & Türkçemiz (Konu 22–24): (22) Takvimler nasıl ortaya çıktı: Tarım için ekim-hasat ve Nil taşkın zamanlarını bilme ihtiyacıyla Sümerler Ay Yılı, Mısırlılar 365 günlük Güneş Yılı takvimini yaptı; 1582\'de bugünkü Miladi Takvim düzenlendi. (23) İnsanlar neden farklı diller konuşuyor: Göçlerle dağ, deniz ve çöllerle ayrılan toplulukların ses ve kelimeleri yüzyıllar içinde coğrafyaya ve kültüre göre farklılaşıp yeni dillere dönüştü. (24) Türkçenin dünya dilleri arasındaki yeri: Sondan eklemeli (Ural–Altay / Türk dilleri) yapısıyla 8. yy Orhun Yazıtları\'ndan bugüne yaşayan, lehçeleriyle 200 milyondan fazla kişinin konuştuğu dünyanın en köklü ve zengin dillerinden biridir!'
      ],
      keyTerms: [
        {
          term: 'Yankısız Oda (Anechoic Chamber)',
          definition: 'Ses dalgalarının neredeyse tamamını emen özel yutucu duvarlı odadır; dünyanın en sessiz mekânlarıdır (Konu 1).'
        },
        {
          term: 'Gece Yarısı Güneşi',
          definition: 'Dünya\'nın eksen eğikliği yüzünden yaz aylarında Kutup Dairesi içindeki ülkelerde güneşin 24 saat batmaması olayıdır (Konu 2).'
        },
        {
          term: 'REM Uykusu',
          definition: 'Hızlı göz hareketlerinin görüldüğü, beynin anıları düzenlediği ve en canlı rüyaların görüldüğü uyku evresidir (Konu 5).'
        },
        {
          term: 'Jeoglif (Nazca Çizgileri)',
          definition: 'Yeryüzündeki taş veya toprağın şekillendirilmesiyle oluşturulan, genellikle havadan seçilebilen dev yer çizimleridir (Konu 17).'
        },
        {
          term: 'Sondan Eklemeli Dil',
          definition: 'Kök değişmeden kelimenin sonuna yapım ve çekim ekleri getirilerek yeni anlamlar türetilen dil yapısıdır — Türkçe bunun en güzel örneğidir (Konu 24).'
        }
      ],
      examTips: [
        'Konuşma Sınavında 100 Puan Formülü (3 Adım): 1) İLGİ ÇEKİCİ GİRİŞ (Soru sor: "Sizce dünyanın en büyük çölü sıcak kumlarla mı kaplıdır? Hayır, buzlarla kaplı Antarktika!"). 2) 3 SOMUT BİLGİ (Neden, Nerede, İlginç detay). 3) AKILDA KALICI KAPANIŞ (Özet cümle + "Beni dinlediğiniz için teşekkür ederim.").',
        'Kâğıttan satır satır OKUMA! Küçük bir karta sadece 4–5 anahtar kelime yaz, sınıfla göz teması kur, ses tonunu canlı tut ve el-kol hareketlerini doğal kullan!',
        'Süre Yönetimi: Konuşmanı evde kronometreyle 1,5–2 dakikada bitirecek şekilde iki kez prova et; ne çok hızlı ne de duraksayarak konuş!'
      ],
      workedExamples: [
        {
          question:
            'Konu 19 ("Yanlışlıkla Bulunan İcatlar") için 1,5 dakikalık konuşma sınavı taslağı nasıl kurulur?',
          solution:
            '• Giriş (Dikkat Çek): "Merhaba arkadaşlar! Hiç küçük bir kazanın milyonlarca insanın hayatını kurtarabileceğini düşündünüz mü? Bugün size yanlışlıkla bulunan üç şaşırtıcı icattan söz edeceğim."\n• Gelişme (3 Somut Örnek): "İlk olarak 1928\'de Alexander Fleming laboratuvarda bir bakteri kabını açık unuttu; oluşan küfün bakterileri yok ettiğini görünce antibiyotik çağını başlatan PENİSİLİNİ keşfetti. İkinci örnek 1945\'te radar deneyi yapan Percy Spencer\'ın cebindeki çikolatanın erimesiyle bulunan MİKRODALGA fırındır. Üçüncüsü ise 1941\'de köpeğinin tüylerine yapışan dulavrat otu tohumlarını inceleyen George de Mestral\'in icat ettiği CIRT CIRT (Velcro)!"\n• Kapanış: "Gördüğümüz gibi hatalar bazen dikkatli bir gözle birleşince büyük keşiflere dönüşür. Beni dinlediğiniz için teşekkür ederim!"',
          tip: 'Üç güçlü örnek + merak uyandıran açılış sorusu konuşma sınavında seni bir adım öne taşır!'
        },
        {
          question:
            'Konu 3 ("Dünyanın En Büyük Çölü") ve Konu 14 ("İlk Yazıyı Kim Buldu") için birer vurucu açılış cümlesi ve temel bilgi özeti yazınız.',
          solution:
            '• Konu 3: "Çöl deyince aklınıza sarı kumlar mı geliyor? Oysa bilimde çöl, çok az yağış alan yer demektir! Bu yüzden dünyanın en büyük çölü buzlarla kaplı ANTARKTİKA (~14 milyon km²), en büyük sıcak çölü ise SAHRA\'dır (~9,2 milyon km²)."\n• Konu 14: "İnsanlık tarihini değiştiren ilk yazıyı yaklaşık MÖ 3200\'de Mezopotamya\'da SÜMERLER buldu! Tapınaklardaki tahıl ve ticaret kayıtlarını unutmamak için kil tabletler üzerine çivi yazısını kazıyarak Tarih Çağları\'nı başlattılar."',
          tip: 'Şaşırtıcı bir doğru-yanlış kıyaslamasıyla başlamak dinleyicilerin dikkatini anında toplar!'
        }
      ],
      flashcards: [
        {
          id: 'tr-fc-30',
          front: 'Konu 3: Dünyanın en büyük çölü (soğuk) ve en büyük sıcak çölü hangileridir?',
          back: 'En büyük çöl: ANTARKTİKA (~14 milyon km², soğuk çöl). En büyük sıcak çöl: SAHRA Çölü (~9,2 milyon km²)!',
          tag: 'Konuşma #3'
        },
        {
          id: 'tr-fc-31',
          front: 'Konu 1 & 2: Dünyanın en sessiz yeri neresidir ve neden Kutup\'ta güneş yazın batmaz?',
          back: 'En sessiz yer: Microsoft Yankısız Odası / Orfield Laboratuvarı. Gece Yarısı Güneşi sebebi: Dünya\'nın 23°27\' eksen eğikliği!',
          tag: 'Konuşma #1-2'
        },
        {
          id: 'tr-fc-32',
          front: 'Konu 14 & 11: İlk yazıyı kim buldu? Bilinen en eski kütüphaneler hangileridir?',
          back: 'İlk yazı: Sümerler (çivi yazısı, ~MÖ 3200). En eski kütüphaneler: Ninova (Asurbanipal), İskenderiye ve hâlâ açık en eski El-Karaviyyin (859)!',
          tag: 'Konuşma #11-14'
        },
        {
          id: 'tr-fc-33',
          front: 'Konu 12: Osmanlı\'da "Saka" ve "Muvakkit" meslekleri ne iş yapardı?',
          back: 'Saka: Mahallelere temiz içme suyu taşıyan görevli. Muvakkit: Güneş/mekanik saatlerle namaz ve gün vakitlerini hesaplayan uzman!',
          tag: 'Konuşma #12'
        },
        {
          id: 'tr-fc-34',
          front: 'Konu 19: Yanlışlıkla bulunan 4 ünlü icadı say!',
          back: 'Penisilin (Fleming), Mikrodalga fırın (eriyen çikolata!), X-ışını (Röntgen) ve Cırt cırt / Velcro (dulavrat otu tohumu!).',
          tag: 'Konuşma #19'
        },
        {
          id: 'tr-fc-35',
          front: 'Konu 17 & 18: Nazca Çizgileri ve Stonehenge hangi ülkelerdedir?',
          back: 'Nazca Çizgileri: PERU (çölde dev hayvan/geometrik jeoglifler). Stonehenge: İNGİLTERE (gündönümüyle hizalı dev taş anıt).',
          tag: 'Konuşma #17-18'
        }
      ]
    },
    {
      id: 'tr-fiiller-kip-yapi',
      unitNumber: 9,
      unitTitle: 'Kapsam Dışı • Dil Bilgisi (Ek-1\'de Yok)',
      title: 'Fiillerde Anlam, Kip, Kişi, Anlam Kayması ve Yapı',
      emoji: '⚡',
      examWeight: 'Orta',
      mebKazanimi:
        'Fiillerin anlam özelliklerini (iş, durum, oluş), kip ve kişi eklerini, anlam kaymasını ve yapı özelliklerini metin bağlamında ayırt eder.',
      locked: true,
      lockedReason: 'Ek-1 1. Dönem 2. Ortak Yazılı tablosunda yok',
      summaryPoints: [
        'Fiilde Anlam için "ONU" Testi: Nesne alabilenler İŞ (KILIŞ), alamayanlar DURUM, irade dışı zamanla kendiliğinden olanlar OLUŞ fiilidir.',
        'Haber Kipleri (5 tane — zaman bildirir): Görülen geçmiş (-dı), Öğrenilen geçmiş (-mış), Şimdiki (-yor), Gelecek (-acak), Geniş (-r).',
        'Dilek Kipleri (4 tane — zaman bildirmez): Gereklilik (-malı), Şart (-sa), İstek (-a/-e), Emir (eksiz).',
        'Fiilde Yapı: Basit, Türemiş ve Birleşik (Kurallı, Yardımcı Eylemli, Anlamca Kaynaşmış) fiiller olarak ayrılır.'
      ],
      keyTerms: [
        { term: 'İş (Kılış) Fiili', definition: 'Nesne alabilen ("onu" testi geçerli) fiillerdir.' },
        { term: 'Oluş Fiili', definition: 'Öznenin iradesi dışında zamanla kendiliğinden gerçekleşen değişimi bildirir.' },
        { term: 'Anlam Kayması', definition: 'Bir kip ekinin kendi anlamı dışında başka bir kip yerine kullanılmasıdır.' }
      ],
      examTips: [
        'Bu konu okulun Ek-1 1. Dönem 2. Ortak Yazılı tablosunda yer almadığı için erişime kapatılmıştır.',
        'Bir sonraki yazılı veya LGS hazırlığında tekrar açılabilir.'
      ],
      workedExamples: [
        {
          question: '"Yarın sabah Ankara\'ya gidiyoruz." cümlesindeki anlam kaymasını belirtiniz.',
          solution: 'Şimdiki zaman kipi (-yor), gelecek zaman (-acak) yerine kullanılmıştır.'
        },
        {
          question: '"Yapamadı" fiilinin yapısını belirleyiniz.',
          solution: 'Olumlusu "yapabildi" olduğu için kurallı birleşik fiildir.'
        }
      ],
      flashcards: [
        { id: 'tr-fc-lock-01', front: 'Dilek kipleri zaman anlamı taşır mı?', back: 'Hayır, yalnızca haber kipleri zaman anlamı taşır.', tag: 'Kilitli' },
        { id: 'tr-fc-lock-02', front: '"Sararmak" hangi anlam özelliğinde fiildir?', back: 'Oluş fiilidir.', tag: 'Kilitli' },
        { id: 'tr-fc-lock-03', front: '"Okuyamadı" fiili yapıca nedir?', back: 'Kurallı birleşik fiildir (yeterlilik olumsuzu).', tag: 'Kilitli' },
        { id: 'tr-fc-lock-04', front: 'Emir kipinin 1. kişi çekimi var mıdır?', back: 'Hayır, yoktur.', tag: 'Kilitli' }
      ]
    },
    {
      id: 'tr-ek-fiil',
      unitNumber: 10,
      unitTitle: 'Kapsam Dışı • Dil Bilgisi (Ek-1\'de Yok)',
      title: 'Ek Fiil (Ek Eylem): İki Süper Görev!',
      emoji: '🦸',
      examWeight: 'Orta',
      mebKazanimi:
        'Ek fiilin isim soylu sözcükleri yüklem yapma ve basit zamanlı fiilleri birleşik zamanlı yapma işlevlerini ayırt eder.',
      locked: true,
      lockedReason: 'Ek-1 1. Dönem 2. Ortak Yazılı tablosunda yok',
      summaryPoints: [
        '1. Görev: İsim ve isim soylu sözcükleri cümlede yüklem yapar (idi, imiş, -dir).',
        '2. Görev: Basit zamanlı fiillere gelerek onları birleşik zamanlı (hikâye, rivayet, şart) yapar.',
        'İsim cümlelerinde ek fiilin olumsuzu "değil" ile yapılır.',
        'Bildirme eki "-dir" fiillere gelince birleşik zaman yapmaz.'
      ],
      keyTerms: [
        { term: 'Ek Fiil (i-)', definition: 'İsimleri yüklem yapan veya basit zamanlı fiilleri birleşik zamanlı hâle getiren eylemdir.' },
        { term: 'Hikâye Birleşik Zamanı', definition: 'Kip + idi (-dı/-di) ile kurulur.' },
        { term: 'Rivayet Birleşik Zamanı', definition: 'Kip + imiş (-mış/-miş) ile kurulur.' }
      ],
      examTips: [
        'Bu konu okulun Ek-1 1. Dönem 2. Ortak Yazılı tablosunda yer almadığı için erişime kapatılmıştır.',
        'İlerideki sınavlarda tekrar edilmek üzere saklanmıştır.'
      ],
      workedExamples: [
        {
          question: '"Hava çok soğuktu." cümlesinde ek fiilin görevi nedir?',
          solution: 'İsim soylu "soğuk" sözcüğünü yüklem yapmıştır.'
        },
        {
          question: '"Kitap okuyordu." fiilinde ek fiilin görevi nedir?',
          solution: 'Basit zamanlı fiili şimdiki zamanın hikâyesi (birleşik zamanlı) yapmıştır.'
        }
      ],
      flashcards: [
        { id: 'tr-fc-lock-05', front: 'Ek fiilin iki görevi nedir?', back: '1) İsimleri yüklem yapmak. 2) Basit zamanlı fiilleri birleşik zamanlı yapmak.', tag: 'Kilitli' },
        { id: 'tr-fc-lock-06', front: 'İsimde ek fiilin olumsuzu hangi sözcükle yapılır?', back: '"Değil" sözcüğüyle.', tag: 'Kilitli' },
        { id: 'tr-fc-lock-07', front: '"Bitmiştir" fiili birleşik zamanlı mıdır?', back: 'Hayır, "-tir" bildirme eki birleşik zaman yapmaz.', tag: 'Kilitli' },
        { id: 'tr-fc-lock-08', front: '"Gelecekmiş" hangi birleşik zamandır?', back: 'Gelecek zamanın rivayeti.', tag: 'Kilitli' }
      ]
    },
    {
      id: 'tr-zarflar',
      unitNumber: 11,
      unitTitle: 'Kapsam Dışı • Dil Bilgisi (Ek-1\'de Yok)',
      title: 'Zarflar: Fiilin En Yakın Arkadaşları!',
      emoji: '🧭',
      examWeight: 'Orta',
      mebKazanimi:
        'Fiilleri, sıfatları ve başka zarfları durum, zaman, miktar, yer-yön ve soru bakımından belirten zarfları ayırt eder.',
      locked: true,
      lockedReason: 'Ek-1 1. Dönem 2. Ortak Yazılı tablosunda yok',
      summaryPoints: [
        'Durum zarfı fiile "Nasıl?" sorusuna cevap verir.',
        'Zaman zarfı fiile "Ne zaman?" sorusuna cevap verir.',
        'Miktar zarfı fiil, sıfat veya zarfa "Ne kadar?" sorusuna cevap verir.',
        'Yer-yön zarfları (içeri, dışarı, aşağı, yukarı, ileri, geri, öte, beri) çekim eki almadan kullanılmalıdır.'
      ],
      keyTerms: [
        { term: 'Durum Zarfı', definition: 'Fiilin nasıl yapıldığını belirtir.' },
        { term: 'Yer-Yön Zarfı', definition: 'Ek almadan fiilin yönünü belirtir.' },
        { term: 'Miktar Zarfı', definition: 'Ölçü ve derece bildirir.' }
      ],
      examTips: [
        'Bu konu okulun Ek-1 1. Dönem 2. Ortak Yazılı tablosunda yer almadığı için erişime kapatılmıştır.',
        '2. dönem konularında yeniden değerlendirilebilir.'
      ],
      workedExamples: [
        {
          question: '"İçeri girdi" ile "İçeriye girdi" farkı nedir?',
          solution: '"İçeri" ek almadığı için yer-yön zarfı, "içeriye" ek aldığı için isimdir.'
        },
        {
          question: '"Çok hızlı koştu." cümlesindeki zarfları bulunuz.',
          solution: '"hızlı" durum zarfı, "çok" miktar zarfıdır.'
        }
      ],
      flashcards: [
        { id: 'tr-fc-lock-09', front: 'Yer-yön zarfı çekim eki alırsa ne olur?', back: 'İsim olur.', tag: 'Kilitli' },
        { id: 'tr-fc-lock-10', front: '"En güzel şarkı" ifadesinde "en" nedir?', back: 'Miktar (üstünlük) zarfıdır.', tag: 'Kilitli' },
        { id: 'tr-fc-lock-11', front: '"Dün geldi" cümlesinde "dün" hangi zarftır?', back: 'Zaman zarfıdır.', tag: 'Kilitli' },
        { id: 'tr-fc-lock-12', front: '"Sessizce okudu" cümlesinde "sessizce" nedir?', back: 'Durum zarfıdır.', tag: 'Kilitli' }
      ]
    },
    {
      id: 'tr-yazim-noktalama',
      unitNumber: 12,
      unitTitle: 'Kapsam Dışı • Yazım & Noktalama (Ek-1\'de Yok)',
      title: 'Yazım Kuralları ve Noktalama İşaretleri',
      emoji: '📝',
      examWeight: 'Orta',
      mebKazanimi:
        'T.Y.7.21: Yazdıklarında ve verilen metinlerde TDK yazım kuralları ile noktalama işaretlerini doğru biçimde uygular.',
      locked: true,
      lockedReason: 'Ek-1 1. Dönem 2. Ortak Yazılı tablosunda yok',
      summaryPoints: [
        'Bağlaç olan "de/da" ayrı, bulunma hâl eki "-de/-da" bitişik yazılır.',
        'Bağlaç olan "ki" ayrı yazılır (SOMBAHÇEM istisnaları hariç).',
        'Kurum ve kuruluş adlarına gelen ekler kesme işaretiyle ayrılmaz.',
        'Üleştirme sayıları rakamla değil yazıyla yazılır ("ikişer").'
      ],
      keyTerms: [
        { term: 'SOMBAHÇEM', definition: 'Bitişik yazılan kalıplaşmış "ki" bağlaçları kodlaması.' },
        { term: 'Noktalı Virgül (;)', definition: 'Virgülle ayrılmış tür ve takımları ayırır.' },
        { term: 'İki Nokta (:)', definition: 'Örnek ve açıklama öncesi kullanılır.' }
      ],
      examTips: [
        'Bu konu okulun Ek-1 1. Dönem 2. Ortak Yazılı tablosunda ayrı soru başlığı olarak yer almadığı için erişime kapatılmıştır.',
        'Yine de açık uçlu cevaplarını temiz imlayla yazmayı unutma!'
      ],
      workedExamples: [
        {
          question: '"Türk Dil Kurumu\'na" yazımı doğru mudur?',
          solution: 'Yanlıştır; kurum adlarına gelen ekler kesme işaretiyle ayrılmaz ("Türk Dil Kurumuna").'
        },
        {
          question: '"3\'er" yazımı doğru mudur?',
          solution: 'Yanlıştır; üleştirme sayıları yazıyla "üçer" şeklinde yazılır.'
        }
      ],
      flashcards: [
        { id: 'tr-fc-lock-13', front: 'Kurum adlarına gelen ekler kesmeyle ayrılır mı?', back: 'Hayır, ayrılmaz.', tag: 'Kilitli' },
        { id: 'tr-fc-lock-14', front: 'Üleştirme sayıları nasıl yazılır?', back: 'Her zaman yazıyla (ikişer, beşer).', tag: 'Kilitli' },
        { id: 'tr-fc-lock-15', front: 'Soru edatı "mi" nasıl yazılır?', back: 'Önceki sözcükten ayrı, sonraki eklerle bitişik.', tag: 'Kilitli' },
        { id: 'tr-fc-lock-16', front: 'SOMBAHÇEM neyin kodlamasıdır?', back: 'Kalıplaşarak bitişik yazılan "ki" bağlaçlarının.', tag: 'Kilitli' }
      ]
    }
  ],
  practiceQuestions: [
    // T.O.7.4 — Bağlamdan Söz Varlığı Tahmini (3 soru)
    {
      id: 'tr-pq-01',
      topicId: 'tr-soz-varligi-tahmin',
      type: 'mcq',
      difficulty: 'kolay',
      prompt:
        'Okuma Parçası: "Yeni okula başladığında ilk haftalar oldukça çekingen davranan Ece, bilim kulübüne katılınca kabuğundan çıktı ve kısa sürede sınıfın en girişken öğrencisi oldu."\nBu parçada geçen "kabuğundan çıkmak" söz grubunun bağlama göre anlamı aşağıdakilerden hangisidir?',
      options: [
        'Eski evinden taşınıp yeni bir şehre yerleşmek',
        'Çekingenliğini yenip çevresiyle iletişim kurarak kendini göstermek',
        'Kulüp arkadaşlarıyla anlaşmazlık yaşayıp gruptan ayrılmak',
        'Ders çalışmayı bırakıp yalnızca deneylerle ilgilenmek'
      ],
      correctIndex: 1,
      hint: 'Cümlenin ilk yarısındaki "çekingen davranan" ile ikinci yarısındaki "en girişken öğrencisi oldu" ipuçlarını birleştir.',
      explanation:
        'Bağlamdan (T.O.7.4) anlaşılacağı üzere Ece başlangıçta çekingendir; kulübe katılınca bu içine kapanıklığı aşarak kendini ortaya koymuştur.'
    },
    {
      id: 'tr-pq-02',
      topicId: 'tr-soz-varligi-tahmin',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Okuma Parçası: "Kentin göbeğindeki tarihî çarşı, yıllar içinde yenilenen dükkânlarına rağmen özgün dokusunu hiç kaybetmemişti; taş kemerleri ve ahşap kepenkleriyle hâlâ başka bir yüzyıldan kalma gibiydi."\nBu parçadaki "özgün" sözcüğünün bağlamdan çıkarılabilecek en doğru anlamı hangisidir?',
      options: [
        'Diğer yerlerden taklit edilerek kopyalanmış olan',
        'Çok pahalı ve yalnızca zenginlerin alışveriş yaptığı',
        'Yalnızca kendine has nitelikler taşıyan, taklit olmayan, orijinal',
        'Kullanılamayacak kadar eski ve yıkılmak üzere olan'
      ],
      correctIndex: 2,
      hint: '"Yenilenen dükkânlarına rağmen ... kaybetmemişti" ve "başka bir yüzyıldan kalma" ifadelerine odaklan.',
      explanation:
        'Çarşının yenilenmelere rağmen kendi tarihî kimliğini ve orijinalliğini koruması, "özgün" sözcüğünün "kendine has, benzersiz, taklit olmayan" anlamında kullanıldığını gösterir.'
    },
    {
      id: 'tr-pq-03',
      topicId: 'tr-soz-varligi-tahmin',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt:
        'Bir sözcüğün tek başına sözlükteki anlamından ziyade, içinde bulunduğu cümle ve paragraf bütününden kazandığı özel anlamı belirleyen söz gelişine ____ denir.',
      acceptedAnswers: ['bağlam', 'bağlam anlamı', 'söz gelişi'],
      blankPlaceholder: 'Kavramın adını yaz...',
      hint: 'T.O.7.4 kazanımında "____dan hareketle bilmediği sözcüklerin anlamını tahmin eder" diye geçer!',
      explanation:
        'Sözcüklerin metin içindeki çevre cümlelerle oluşturduğu anlam bütününe BAĞLAM (söz gelişi) denir.'
    },

    // T.O.7.8 — Metnin Derin Anlamı & Üst Düzey Çıkarım (3 soru)
    {
      id: 'tr-pq-04',
      topicId: 'tr-derin-anlam-cikarim',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Okuma Parçası: "Büyük keşiflerin çoğunun ardında ilk denemede elde edilen zaferler değil, defalarca boşa çıkan deneyler vardır. Hata yapmaktan korkan kişi yalnızca yanlışlardan değil, o yanlışların öğreteceği yeni yollardan da vazgeçmiş olur."\nBu parçadan çıkarılabilecek ANA DÜŞÜNCE (T.O.7.8) aşağıdakilerden hangisidir?',
      options: [
        'Bilim insanları deney yaparken hiçbir zaman hata yapmamalıdır.',
        'Hatalar başarısızlık değil, yeni öğrenmelere ve büyük başarılara açılan basamaklardır.',
        'İlk denemede başarısız olunan işlerden zaman kaybetmeden vazgeçmek gerekir.',
        'Sadece laboratuvarda çalışan insanlar önemli keşifler yapabilir.'
      ],
      correctIndex: 1,
      hint: 'Yazarın "hata yapmaktan korkmak" hakkında okura verdiği temel mesaja odaklan.',
      explanation:
        'Metin, yanlışların ve boşa çıkan denemelerin aslında yeni yollar öğrettiğini; bu yüzden hatalardan korkmadan denemeyi sürdürmenin başarıya götürdüğünü vurgulamaktadır.'
    },
    {
      id: 'tr-pq-05',
      topicId: 'tr-derin-anlam-cikarim',
      type: 'mcq',
      difficulty: 'zor',
      prompt:
        'Okuma Parçası: "Yıllardır aynı sokakta yaşayan komşular artık merdivenlerde karşılaşınca başlarını telefon ekranından kaldırmadan hızla geçiyor. Eskiden bir fincan kahve kokusunun birleştirdiği kapılar şimdi yalnızca kargo ziliyle açılıyor."\nBu parçaya göre yazarın günümüz komşuluk ilişkilerine yönelik tutumu ve derin çıkarımı hangisidir?',
      options: [
        'Teknolojinin komşular arasındaki iletişimi geçmişe göre çok daha sıcak hâle getirdiğini savunmaktadır.',
        'İnsanların yoğun iş temposu yüzünden artık hiç kahve içemediğini belirtmektedir.',
        'Dijitalleşme ve bireyselleşmeyle birlikte eski samimi komşuluk bağlarının zayıflamasını üzüntü ve eleştiriyle dile getirmektedir.',
        'Kargo hizmetlerinin hızlanmasından duyduğu memnuniyeti anlatmaktadır.'
      ],
      correctIndex: 2,
      hint: '"Eskiden bir fincan kahve kokusunun birleştirdiği..." ile "şimdi yalnızca kargo ziliyle..." karşıtlığına bak!',
      explanation:
        'Yazar, telefon ekranları ve kargo zili imgesi üzerinden yüz yüze komşuluk sıcaklığının kaybolmasını eleştirel ve özlem dolu bir tutumla aktarmaktadır.'
    },
    {
      id: 'tr-pq-06',
      topicId: 'tr-derin-anlam-cikarim',
      type: 'true_false',
      difficulty: 'kolay',
      prompt:
        '"Okul takımımız bu yıl da il birincisi oldu." cümlesinden, takımın önceki yıl(lar)da da il birincisi olduğu örtülü anlamı çıkarılabilir.',
      correctBool: true,
      hint: 'Cümledeki "da" bağlacının kattığı gizli ipucuna dikkat et!',
      explanation:
        'DOĞRU! "Bu yıl da" ifadesindeki "da" bağlacı, aynı başarının geçmiş yıllarda da yaşandığını satır arasından kesin biçimde sezdirir.'
    },

    // T.O.7.15 — Bilgilendirici Metinde Anahtar Kelimeler (3 soru)
    {
      id: 'tr-pq-07',
      topicId: 'tr-anahtar-kelimeler',
      type: 'mcq',
      difficulty: 'kolay',
      prompt:
        'Metin: "Topraksız tarım, bitkilerin toprak yerine besin bakımından zengin su çözeltilerinde yetiştirilmesidir. Bu yöntem geleneksel tarıma göre %90\'a kadar daha az su tüketir ve şehir içindeki dikey seralarda yıl boyu taze ürün elde edilmesini sağlar."\nBu bilgilendirici metni en iyi temsil eden 3 anahtar kelime grubu hangisidir?',
      options: [
        've, çok, yıl boyu',
        'topraksız tarım, su tasarrufu, dikey sera',
        'geleneksel, zengin, elde etmek',
        'şehir, taze, bu yöntem'
      ],
      correctIndex: 1,
      hint: 'Metni arama motorunda bulmak isteseydin hangi 3 temel kavramı yazardın?',
      explanation:
        '"Topraksız tarım", "su tasarrufu" ve "dikey sera" metnin hem konusunu hem de temel bilgisini eksiksiz özetleyen anahtar kavramlardır.'
    },
    {
      id: 'tr-pq-08',
      topicId: 'tr-anahtar-kelimeler',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Bir bilgilendirici metnin anahtar kelimelerini belirlerken aşağıdaki ölçütlerden hangisi YANLIŞ bir yaklaşımdır?',
      options: [
        'Metnin başlığına, ilk ve son cümlelerine dikkat etmek',
        'Metin boyunca sık tekrarlanan veya ana düşünceyi taşıyan kavramları seçmek',
        'Metinde en çok geçen "ve, ile, ama, için" gibi bağlaç ve edatları anahtar kelime listesine almak',
        'Seçilen anahtar kelimelerin metnin genel konusunu kapsayıp kapsamadığını kontrol etmek'
      ],
      correctIndex: 2,
      hint: 'Anahtar kelimeler metnin konusunu taşıyan anlamlı kavramlar olmalıdır!',
      explanation:
        '"Ve, ile, ama, için" gibi bağlaç ve edatlar her metinde sık geçse de metnin konusunu temsil etmez; asla anahtar kelime seçilemez.'
    },
    {
      id: 'tr-pq-09',
      topicId: 'tr-anahtar-kelimeler',
      type: 'true_false',
      difficulty: 'kolay',
      prompt:
        '"Hayat boyu öğrenme" veya "geri dönüşüm" gibi birden fazla sözcükten oluşan kavram grupları, anlam bütünlüğü bozulmadan tek bir anahtar kelime (kavram) olarak seçilebilir.',
      correctBool: true,
      hint: 'Bir kavram tamlaması tek bir temel düşünceyi karşılayabilir mi?',
      explanation:
        'DOĞRU! "Küresel ısınma", "yenilenebilir enerji", "hayat boyu öğrenme" gibi tamlamalar bölünmeden tek bir anahtar kavram olarak belirlenir.'
    },

    // T.O.7.18 — Düşünceyi Geliştirme Yolları (3 soru)
    {
      id: 'tr-pq-10',
      topicId: 'tr-dusunceyi-gelistirme',
      type: 'mcq',
      difficulty: 'zor',
      prompt:
        'Aşağıdaki cümlelerin hangisinde TANIK GÖSTERME (Alıntılama) yoluna başvurulmuştur?',
      options: [
        'Türk edebiyatında öykü türünde Ömer Seyfettin, Sait Faik Abasıyanık ve Memduh Şevket Esendal önemli eserler vermiştir.',
        'Bilime değer veren toplumlar ilerler; nitekim Mustafa Kemal Atatürk\'ün "Hayatta en hakiki mürşit ilimdir." sözü bu gerçeği açıkça ortaya koyar.',
        'Araştırmalara göre günde en az 30 dakika yürümek kalp sağlığını %35 oranında olumlu etkilemektedir.',
        'Kütüphane, insanlığın binlerce yıllık bilgi birikimini koruyan ve geleceğe aktaran kültür merkezidir.'
      ],
      correctIndex: 1,
      hint: 'TUZAK UYARISI: Sadece ünlü isimleri saymak örneklendirmedir; tanık göstermede KİŞİ + SÖZ birlikte bulunmalıdır!',
      explanation:
        'B seçeneğinde Atatürk\'ün hem adı hem de sözü doğrudan aktarıldığı için TANIK GÖSTERME vardır. A örneklendirme, C sayısal veri, D tanımlamadır.'
    },
    {
      id: 'tr-pq-11',
      topicId: 'tr-dusunceyi-gelistirme',
      type: 'matching',
      difficulty: 'orta',
      prompt: 'Aşağıdaki bilgilendirici cümleleri içerdikleri düşünceyi geliştirme yollarıyla doğru eşleştiriniz.',
      pairs: [
        { left: 'Biyomimikri, doğadaki canlıların tasarım özelliklerini örnek alarak teknolojik çözümler üretme bilimidir.', right: 'Tanımlama' },
        { left: 'Elektrikli trenler benzinli otomobillere göre çok daha az karbon salımı yapar.', right: 'Karşılaştırma' },
        { left: '2025 verilerine göre güneş enerjisi kullanımı son beş yılda %48 artmıştır.', right: 'Sayısal Verilerden Yararlanma' },
        { left: 'Anadolu\'nun zengin mutfağında tarhana, mantı, baklava gibi pek çok lezzet bulunur.', right: 'Örneklendirme' }
      ],
      hint: '"Daha az" karşılaştırma, "%48" sayısal veri, "tarhana, mantı..." örneklendirmedir!',
      explanation:
        'Tanımlama kavramı açıklar, karşılaştırma iki aracı kıyaslar, sayısal veri istatistik sunar, örneklendirme ise somut örnekler sıralar.'
    },
    {
      id: 'tr-pq-12',
      topicId: 'tr-dusunceyi-gelistirme',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt:
        '"Anadolu, tarih boyunca pek çok uygarlığa ev sahipliği yapmış açık hava müzesi gibidir." cümlesinde karmaşık bir düşünceyi somutlaştırmak için ____ yolundan yararlanılmıştır.',
      acceptedAnswers: ['benzetme', 'benzetme yolu', 'teşbih'],
      blankPlaceholder: 'Düşünceyi geliştirme yolunu yaz...',
      hint: 'Cümledeki "gibidir" edatı hangi düşünceyi geliştirme yolunun en belirgin ipucudur?',
      explanation:
        'Anadolu\'nun "açık hava müzesi"ne benzetilmesi, düşünceyi geliştirme yollarından BENZETME örneğidir.'
    },

    // T.O.7.19 — Söz Sanatları (3 soru)
    {
      id: 'tr-pq-13',
      topicId: 'tr-soz-sanatlari',
      type: 'mcq',
      difficulty: 'kolay',
      prompt:
        'Okuma Parçası: "Sabah güneşi pencereden süzülürken bahçedeki yaşlı çınar dallarını salladı ve \'Bugün çocuklar yine gölgemde kitap okuyacak!\' diye mırıldandı."\nBu parçada öne çıkan söz sanatı aşağıdakilerden hangisidir?',
      options: [
        'Abartma (Mübalağa)',
        'Konuşturma (İntak)',
        'Karşıtlık (Tezat)',
        'Benzetme (Teşbih)'
      ],
      correctIndex: 1,
      hint: 'Yaşlı çınar ağacının ağzından doğrudan tırnak içinde bir konuşma cümlesi aktarılmış!',
      explanation:
        'İnsan dışındaki bir varlık olan çınar ağacı doğrudan konuşturulduğu için KONUŞTURMA (İntak) sanatı kullanılmıştır.'
    },
    {
      id: 'tr-pq-14',
      topicId: 'tr-soz-sanatlari',
      type: 'matching',
      difficulty: 'orta',
      prompt: 'Aşağıdaki dize ve cümleleri içerdikleri temel söz sanatlarıyla eşleştiriniz.',
      pairs: [
        { left: 'Bir of çeksem karşıki dağlar yıkılır.', right: 'Abartma (Mübalağa)' },
        { left: 'Ağlarım hatıra geldikçe gülüştüklerimiz.', right: 'Karşıtlık (Tezat)' },
        { left: 'Gece boyu rüzgâr pencerelere hüzünle fısıldadı.', right: 'Kişileştirme (Teşhis)' },
        { left: 'Gözleri yıldız gibi parlıyordu.', right: 'Benzetme (Teşbih)' }
      ],
      hint: '"Ağlamak–gülüşmek" zıtlık, "dağlar yıkılır" gerçeküstü abartı, "yıldız gibi" benzetmedir!',
      explanation:
        'Her cümle kendi temel söz sanatının klasik ve net bir örneğidir.'
    },
    {
      id: 'tr-pq-15',
      topicId: 'tr-soz-sanatlari',
      type: 'fill_blank',
      difficulty: 'kolay',
      prompt:
        'İnsana ait duygu ve davranışların insan dışındaki varlıklara aktarılmasına ____ (teşhis) sanatı denir.',
      acceptedAnswers: ['kişileştirme', 'kişileştirme sanatı', 'teşhis'],
      blankPlaceholder: 'Söz sanatının Türkçe adını yaz...',
      hint: 'Parantez içindeki "teşhis" sözcüğünün Türkçesini hatırla!',
      explanation:
        'Teşhis sanatının Türkçesi KİŞİLEŞTİRME sanatıdır (cansız varlıklara veya hayvanlara/bitkilere insan özellikleri vermek).'
    },

    // T.O.7.20 — İkna Etme Teknikleri (3 soru)
    {
      id: 'tr-pq-16',
      topicId: 'tr-ikna-teknikleri',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Bir gönüllü grubunun duyurusu şöyledir: "Değerli okurlar, sizler için günlerce çalışıp tamamen ücretsiz bir dijital güvenlik el kitabı hazırladık. Hiçbir ücret almadan paylaştığımız bu rehberden faydalandıktan sonra sizden tek ricamız, bilinçli internet kampanyamıza imza vererek destek olmanızdır."\nBu metinde yazarın kullandığı temel İKNA ETME TEKNİĞİ hangisidir?',
      options: [
        'Kıtlık (Azlık) tekniği',
        'Otoriteye başvurma tekniği',
        'Karşılıkta bulunma tekniği',
        'Karşıtlık (Zıtlık) tekniği'
      ],
      correctIndex: 2,
      hint: 'Önce ücretsiz bir iyilik/hizmet sunulmuş, hemen ardından okurdan bir destek istenmiş!',
      explanation:
        'Önce ücretsiz bir değer/iyilik sunup ardından talepte bulunarak karşılık verme duygusunu tetikleyen yöntem KARŞILIKTA BULUNMA tekniğidir.'
    },
    {
      id: 'tr-pq-17',
      topicId: 'tr-ikna-teknikleri',
      type: 'matching',
      difficulty: 'zor',
      prompt: 'Aşağıdaki ikna cümlelerini kullandıkları MEB Maarif Modeli ikna teknikleriyle eşleştiriniz.',
      pairs: [
        { left: 'Robotik atölyesinde son 3 kontenjan kaldı, bu gece kayıtlar kapanıyor!', right: 'Kıtlık (Azlık) Tekniği' },
        { left: 'Alanında uzman çocuk doktorları bu uyku düzenini öneriyor.', right: 'Otorite Tekniği' },
        { left: 'Ülkemizde 3 milyondan fazla okur bu dergiyi takip ediyor!', right: 'Toplumsal Kanıt Tekniği' },
        { left: 'Daha önce doğayı koruyacağına söz vermiştin, o hâlde fidan dikimine gelmelisin.', right: 'Tutarlılık Tekniği' }
      ],
      hint: '"Son 3" -> Kıtlık, "Uzman doktor" -> Otorite, "3 milyon kişi" -> Toplumsal Kanıt, "Söz vermiştin" -> Tutarlılık!',
      explanation:
        'Her örnek, MEB 7. sınıf Türkçe Maarif Modeli\'nde geçen ikna tekniklerinin ayırt edici ipuçlarını taşımaktadır.'
    },
    {
      id: 'tr-pq-18',
      topicId: 'tr-ikna-teknikleri',
      type: 'true_false',
      difficulty: 'orta',
      prompt:
        '"Sabah kahvaltı yapmazsan derste yorgun düşersin; dengeli kahvaltı yaparsan gün boyu enerjik ve odaklanmış olursun." cümlesinde iki zıt durum kıyaslanarak Karşıtlık (Zıtlık) ikna tekniği kullanılmıştır.',
      correctBool: true,
      hint: 'Kahvaltı yapmamanın olumsuz sonucu ile yapmanın olumlu sonucu yan yana mı konmuş?',
      explanation:
        'DOĞRU! Olumsuz ve olumlu iki zıt durumu karşı karşıya getirerek doğru tercihi cazip kılan yöntem KARŞITLIK (Zıtlık) ikna tekniğidir.'
    },

    // T.Y.7.1 — Yazma Sürecini Yönetme (3 soru)
    {
      id: 'tr-pq-19',
      topicId: 'tr-yazma-sureci',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Okul kütüphanesine yeni bilim dergileri alınması için okul müdürüne e-posta yazmak isteyen bir 7. sınıf öğrencisinin aşağıdaki ifadelerinden hangisi hedef kitleye ve yazılı etkileşim kurallarına (T.Y.7.1) EN UYGUNDUR?',
      options: [
        'Selam Müdür Bey, kütüphaneye acil yeni dergi lazım, hemen alır mısınız? Görüşürüz!',
        'Sayın Müdürüm, öğrencilerimizin bilimsel merakını desteklemek amacıyla kütüphanemize güncel bilim dergileri kazandırılması konusunda desteklerinizi arz ederim. Saygılarımla.',
        'MERHABA MÜDÜRÜM!! BİZİM SINIF DERGİ İSTİYOR LÜTFEN HEMEN ALIN!!',
        'Hocam nbr, bilim dergisi olsa fena olmazdı bence, tşk.'
      ],
      correctIndex: 1,
      hint: 'Hedef kitle bir kurum yöneticisi (resmî); uygun hitap, nazik üslup ve saygılı kapanışı seç!',
      explanation:
        'Resmî yazılı etkileşimde "Sayın Müdürüm" hitabı, açık amaç/gerekçe ve "Saygılarımla" kapanışı kullanılır. Tamamı büyük harf veya argo/kısaltmalar resmî yazışmaya aykırıdır.'
    },
    {
      id: 'tr-pq-20',
      topicId: 'tr-yazma-sureci',
      type: 'matching',
      difficulty: 'orta',
      prompt: 'Yazma sürecinin 4 aşamasını ilgili görevlerle doğru şekilde eşleştiriniz.',
      pairs: [
        { left: 'Planlama', right: 'Yazma amacını, hedef kitleyi, ortamı ve ana fikri belirlemek' },
        { left: 'Taslak Oluşturma', right: 'Belirlenen plana göre düşünceleri giriş–gelişme–sonuç akışıyla ilk kez yazmak' },
        { left: 'Gözden Geçirme ve Düzenleme', right: 'Metindeki anlam kopukluklarını, tekrarları ve üslup hatalarını düzeltip geliştirmek' },
        { left: 'Paylaşma', right: 'Son hâline getirilen yazıyı seçilen basılı veya dijital ortamda okura sunmak' }
      ],
      hint: 'Yazmaya başlamadan önce plan yapılır, sonra taslak yazılır, ardından düzenlenip paylaşılır!',
      explanation:
        'T.Y.7.1 yazma süreci yönetimi planlama -> taslak -> gözden geçirme/düzenleme -> paylaşma sırasıyla yürütülür.'
    },
    {
      id: 'tr-pq-21',
      topicId: 'tr-yazma-sureci',
      type: 'true_false',
      difficulty: 'kolay',
      prompt:
        'Dijital yazışmalarda (e-posta, forum, mesaj) cümlelerin tamamını BÜYÜK HARFLE yazmak nezaket göstergesidir ve resmî yazılarda önerilir.',
      correctBool: false,
      hint: 'İnternet ve e-posta yazışmalarında tamamen büyük harf okurda nasıl bir his uyandırır?',
      explanation:
        'YANLIŞ! Dijital yazma etiğinde tamamı büyük harfle yazmak "bağırmak / öfkelenmek" izlenimi verir ve resmî-nezaketli iletişime aykırıdır.'
    },

    // 24 Konuşma / Araştırma Sınavı Konusu (3 soru)
    {
      id: 'tr-pq-22',
      topicId: 'tr-konusma-24-konu',
      type: 'mcq',
      difficulty: 'kolay',
      prompt:
        '24 Konuşma Sınavı Konusundan "Dünyanın En Büyük Çölü" (Konu 3) hakkında sunum yapan bir öğrencinin aşağıdaki bilgilerden hangisini söylemesi bilimsel olarak DOĞRUDUR?',
      options: [
        'Çöller yalnızca çok sıcak ve kumlu bölgelerden oluşur, soğuk çöl yoktur.',
        'Dünyanın en büyük çölü çok az yağış alan soğuk çöl Antarktika, en büyük sıcak çölü ise Sahra\'dır.',
        'Dünyanın en büyük çölü Avrupa kıtasının ortasındadır.',
        'Antarktika her gün yoğun yağmur aldığı için çöl sayılmaz.'
      ],
      correctIndex: 1,
      hint: 'Bilimde bir yerin çöl sayılmasının ana ölçütü sıcaklık değil, çok düşük yağış miktarıdır!',
      explanation:
        'Çöl, çok az yağış alan bölge demektir. Bu nedenle yaklaşık 14 milyon km² alanıyla Antarktika dünyanın en büyük (soğuk) çölü, Sahra ise en büyük sıcak çölüdür.'
    },
    {
      id: 'tr-pq-23',
      topicId: 'tr-konusma-24-konu',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        '24 Konuşma Sınavı Konularından (Konu 12, 14, 17, 19) hangisinin eşleştirmesi YANLIŞ verilmiştir?',
      options: [
        'İlk yazıyı bulan uygarlık -> Sümerler (çivi yazısı, ~MÖ 3200)',
        'Osmanlı\'da namaz ve gün vakitlerini hesaplayan meslek -> Muvakkit',
        'Yanlışlıkla bulunan icatlar -> Penisilin, mikrodalga fırın, cırt cırt (Velcro)',
        'Nazca Çizgileri\'nin bulunduğu ülke -> İngiltere'
      ],
      correctIndex: 3,
      hint: 'İngiltere\'deki dev taş anıt Stonehenge idi; peki Nazca Çizgileri hangi Güney Amerika ülkesindeydi?',
      explanation:
        'D seçeneği YANLIŞTIR! Nazca Çizgileri PERU\'daki Nazca Çölü\'ndedir; İngiltere\'de bulunan gizemli tarihî yapı ise Stonehenge Taşlarıdır.'
    },
    {
      id: 'tr-pq-24',
      topicId: 'tr-konusma-24-konu',
      type: 'true_false',
      difficulty: 'orta',
      prompt:
        'Konu 6 ("Parmak İzleri Neden Farklıdır?") ve Konu 2 ("Hiç Güneş Batmayan Yerler") bilgilerine göre; tek yumurta ikizlerinin parmak izleri bile anne karnındaki mikro çevre farkları nedeniyle birbirinden farklıdır, Gece Yarısı Güneşi ise Dünya\'nın eksen eğikliğinden kaynaklanır.',
      correctBool: true,
      hint: 'İki bilimsel bilgiyi de ayrı ayrı kontrol et: İkizlerin parmak izi + eksen eğikliği!',
      explanation:
        'DOĞRU! Parmak izi kıvrımları genetikle başlar ama anne karnındaki dokunma ve sıvı basıncı farklarıyla herkeste benzersiz olur; Kutup Dairesi\'nde yazın güneşin batmaması da Dünya\'nın 23°27\' eksen eğikliğinin sonucudur.'
    }
  ],
  examScenarios: [
    {
      id: 'tr-meb-senaryo-1',
      title: 'MEB Ek-1 Ortak Yazılı — Prova 1 (7 Soru • 100 Puan)',
      subtitle: 'Okulun Resmi Ek-1 Tablosuna Birebir Uyumlu 7 Açık Uçlu Soru',
      durationMinutes: 40,
      difficulty: 'Standart MEB',
      scenarioNote:
        'Okulun 7. Sınıf Türkçe 1. Dönem 2. Ortak Yazılı Sınav Konu Soru Dağılım Tablosu (Ek-1) ile birebir örtüşen 7 soru: T.O.7.4 (14p), T.O.7.8 (15p), T.O.7.15 (14p), T.O.7.18 (14p), T.O.7.19 (14p), T.O.7.20 (14p), T.Y.7.1 (15p) = Tam 100 Puan!',
      questions: [
        {
          id: 'tr-s1-q1',
          number: 1,
          points: 14,
          kazanim: 'T.O.7.4 – Metinde geçen, anlamını bilmediği söz varlığı unsurlarının anlamını bağlamdan hareketle tahmin edebilme',
          format: 'open_ended',
          prompt:
            'OKUMA METNİ (1. ve 2. soruları bu metne göre cevaplayınız):\n"Anadolu\'nun küçük bir kasabasında yaşayan saat ustası Kemal Amca, kırk yıldır aynı küçük dükkânda bozuk saatlere yeniden can veriyordu. Herkes akıllı saatlere geçerken o, ince bir sabırla çarkları temizliyor, her müşterisinin zamanına kıymet veriyordu. Bir gün dükkâna gelen bir genç, \'Bu kadar uğraşa değer mi, yenisini almak daha kolay değil mi?\' diye sordu. Kemal Amca gülümseyerek şöyle dedi: \'Evlat, çabuk tüketilen her şey insanın emeğe duyduğu saygıyı da aşındırır; onarmak yalnızca eşyayı değil, sabrımızı da diri tutar.\'"\n\nSORU 1: Metinde geçen "yeniden can vermek" ve "aşındırmak" ifadelerinin anlamlarını metnin bağlamından hareketle kendi cümlelerinizle açıklayınız.',
          modelAnswer:
            '• Yeniden can vermek: Bozulmuş, çalışmayan saatleri özenle tamir ederek tekrar işler ve kullanılır hâle getirmek.\n• Aşındırmak: Bir değerin (burada emeğe duyulan saygının) zamanla zayıflamasına, azalmasına ve yıpranmasına yol açmak.',
          rubricItems: [
            { label: '"Yeniden can vermek" ifadesini metnin bağlamına uygun (onararak çalışır hâle getirmek) açıkladı', points: 7 },
            { label: '"Aşındırmak" sözcüğünün mecaz/bağlam anlamını (saygıyı azaltmak, zayıflatmak) doğru açıkladı', points: 7 }
          ],
          hint: '"Yeniden can vermek" bozuk saatler için, "aşındırmak" ise emeğe duyulan saygı için kullanılmış!'
        },
        {
          id: 'tr-s1-q2',
          number: 2,
          points: 15,
          kazanim: 'T.O.7.8 – Metnin derin anlamını belirlemeye yönelik üst düzey çıkarımlar yapabilme',
          format: 'open_ended',
          prompt:
            'Yukarıdaki metinde Kemal Amca\'nın son cümlesinden ("çabuk tüketilen her şey insanın emeğe duyduğu saygıyı da aşındırır; onarmak yalnızca eşyayı değil, sabrımızı da diri tutar") hareketle:\n1) Metnin ANA DÜŞÜNCESİNİ tam bir cümleyle yazınız.\n2) Yazarın günümüzdeki hızlı tüketim alışkanlığına yönelik tutumunu metinden kanıtla açıklayınız.',
          modelAnswer:
            '1) Ana Düşünce: Bozulan şeyleri hemen atıp yenisini almak yerine emek verip onarmak, insanın hem emeğe saygısını hem de sabır değerini korumasını sağlar.\n2) Yazarın Tutumu: Yazar hızlı tüketim alışkanlığını eleştirmekte, emeği ve sabrı savunmaktadır ("çabuk tüketilen her şey emeğe saygıyı aşındırır" ifadesi ve Kemal Amca\'nın "ince sabrı" bunun kanıtıdır).',
          rubricItems: [
            { label: 'Emek, onarım ve sabrın değerini vurgulayan kapsayıcı ana düşünce cümlesi yazdı', points: 9 },
            { label: 'Yazarın hızlı tüketime karşı eleştirel tutumunu metinden ipucuyla açıkladı', points: 6 }
          ],
          hint: 'Ana düşünceyi tek kelime değil tam cümle olarak yaz; yazarın eleştirdiği davranışı metinden örnekle kanıtla.'
        },
        {
          id: 'tr-s1-q3',
          number: 3,
          points: 14,
          kazanim: 'T.O.7.15 – Bilgilendirici metinde anahtar kelimelerini belirlemeye yönelik çözümleme yapabilme',
          format: 'open_ended',
          prompt:
            'BİLGİLENDİRİCİ METİN:\n"Geri dönüşüm, kullanılmış kâğıt, cam, metal ve plastik gibi atıkların çeşitli işlemlerden geçirilerek yeniden üretime kazandırılmasıdır. Doğal kaynakların sınırlı olduğu dünyamızda atıkları kaynağında ayrıştırmak, hem enerji tasarrufu sağlar hem de çevre kirliliğini büyük ölçüde azaltır. Döngüsel ekonomi anlayışında hiçbir atık çöp olarak görülmez; her malzeme yeni bir ürünün ham maddesine dönüşür."\n\n1) Bu metnin özünü en iyi yansıtan ÜÇ anahtar kelime/kavram yazınız.\n2) Seçtiğiniz anahtar kelimelerden birinin metnin ana düşüncesiyle ilişkisini gerekçelendirerek açıklayınız.',
          modelAnswer:
            '1) Anahtar Kelimeler: "Geri dönüşüm", "atık ayrıştırma (doğal kaynaklar)", "döngüsel ekonomi" (veya "enerji tasarrufu / çevre kirliliği").\n2) Gerekçelendirme (Örnek): Metnin ana düşüncesi atıkların çöpe gitmeden yeniden değerlendirilmesiyle doğanın ve kaynakların korunabileceğidir. "Geri dönüşüm" kavramı metnin başından sonuna tüm örnekleri ve çözümleri birleştirdiği için ana düşüncenin temel taşıyıcısıdır.',
          rubricItems: [
            { label: 'Metnin bütününü temsil eden 3 isabetli anahtar kelime/kavram belirledi (3 × 2 puan)', points: 6 },
            { label: 'Seçtiği anahtar kelimenin metnin ana düşüncesiyle bağlantısını tutarlı gerekçeyle açıkladı', points: 8 }
          ],
          hint: 'Bağlaç veya genel kelimeler yerine metnin omurgasını oluşturan 3 temel kavram seç ve ana fikirle bağını yaz!'
        },
        {
          id: 'tr-s1-q4',
          number: 4,
          points: 14,
          kazanim: 'T.O.7.18 – Bilgilendirici metinde düşünceyi geliştirme yollarını belirlemeye yönelik çözümleme yapabilme',
          format: 'open_ended',
          prompt:
            'BİLGİLENDİRİCİ METİN:\n"Ses kirliliği, insan sağlığını ve yaşam konforunu olumsuz etkileyen istenmeyen ve yüksek şiddetli seslerdir. Dünya Sağlık Örgütü verilerine göre 85 desibelin üzerindeki gürültüye uzun süre maruz kalmak işitme kaybına yol açabilir. Trafik gürültüsü, inşaat makineleri ve yüksek sesli hoparlörler şehirlerdeki en yaygın ses kirliliği kaynaklarıdır."\n\nBu metinde kullanılan düşünceyi geliştirme yollarından İKİ tanesini belirleyiniz ve her birini metinden ilgili cümleyi kanıt göstererek açıklayınız.',
          modelAnswer:
            'Metinde 3 düşünceyi geliştirme yolu vardır (herhangi ikisinin kanıtıyla doğru açıklanması tam puandır):\n1) Tanımlama: "Ses kirliliği, insan sağlığını... yüksek şiddetli seslerdir." ("Ses kirliliği nedir?" sorusuna cevap veriyor.)\n2) Sayısal Verilerden Yararlanma: "85 desibelin üzerindeki gürültü..." (bilimsel ölçüm verisiyle desteklenmiş.)\n3) Örneklendirme: "Trafik gürültüsü, inşaat makineleri ve yüksek sesli hoparlörler..." (ses kirliliği kaynaklarına somut örnekler verilmiş.)',
          rubricItems: [
            { label: 'Birinci düşünceyi geliştirme yolunu doğru belirledi ve metinden kanıt cümlesini gösterdi', points: 7 },
            { label: 'İkinci düşünceyi geliştirme yolunu doğru belirledi ve metinden kanıt cümlesini gösterdi', points: 7 }
          ],
          hint: '"Nedir?" sorusunun cevabı, "85 desibel" ölçümü ve "trafik, inşaat, hoparlör" sıralaması sana 3 ipucu veriyor!'
        },
        {
          id: 'tr-s1-q5',
          number: 5,
          points: 14,
          kazanim: 'T.O.7.19 – Metindeki söz sanatlarını belirlemeye yönelik çözümleme yapabilme',
          format: 'open_ended',
          prompt:
            'PARÇA:\n"Gece yarısı gökyüzünde gümüş bir tepsi gibi parlayan dolunay, sessiz ormana bakıp \'Artık uyku vakti!\' diye fısıldadı."\n\nBu parçada kullanılan İKİ söz sanatını belirleyiniz; her birinin hangi varlıklar üzerinden nasıl yapıldığını ve anlatıma katkısını kısaca açıklayınız.',
          modelAnswer:
            '1) Benzetme (Teşbih): Dolunay, parlaklığı ve yuvarlaklığı yönünden "gümüş bir tepsi"ye benzetilmiştir ("gibi" edatıyla). Anlatımı görsel olarak somutlaştırmıştır.\n2) Konuşturma (İntak) [ve Kişileştirme]: İnsan dışındaki bir varlık olan dolunay doğrudan "Artık uyku vakti!" diye konuşturulmuş (ve fısıldayarak kişileştirilmiştir). Anlatıma masalsı bir canlılık ve sıcaklık katmıştır.',
          rubricItems: [
            { label: 'Benzetme (dolunay -> gümüş tepsi) sanatını doğru belirleyip anlatıma katkısını açıkladı', points: 7 },
            { label: 'Konuşturma (veya kişileştirme) sanatını dolunayın sözünden hareketle açıkladı', points: 7 }
          ],
          hint: '"Gibi" sözcüğüne ve dolunayın tırnak içindeki sözüne dikkat et!'
        },
        {
          id: 'tr-s1-q6',
          number: 6,
          points: 14,
          kazanim: 'T.O.7.20 – Metinde kullanılan ikna etme tekniklerini belirlemeye yönelik çözümleme yapabilme',
          format: 'open_ended',
          prompt:
            'Aşağıdaki iki farklı duyuru metninde kullanılan İKNA ETME TEKNİKLERİNİ belirleyip gerekçeleriyle yazınız:\nA) "Okulumuzun Astronomi Gözlem Gecesi için teleskop kapasitesi nedeniyle yalnızca SON 6 KİŞİLİK yer kalmıştır! Bu eşsiz geceyi kaçırmamak için kayıtlar bugün 17.00\'de kapanmadan adınızı yazdırın."\nB) "Sevgili arkadaşlar, sizler için tamamen ücretsiz bir kitap ayracı ve okuma listesi hazırlayıp sınıflarınıza dağıttık. Bu küçük armağanımızı beğendiyseniz sizden de ricamız, hafta sonu düzenleyeceğimiz kütüphane temizliğine bir saatliğine katılmanızdır."',
          modelAnswer:
            '• A Metni — Kıtlık (Azlık) Tekniği: "Yalnızca son 6 kişilik yer" (sayı sınırı) ve "bugün 17.00\'de kapanmadan" (süre sınırı) ifadeleriyle fırsatı kaçırma korkusu oluşturularak acele karar verilmesi amaçlanmıştır.\n• B Metni — Karşılıkta Bulunma Tekniği: Önce ücretsiz kitap ayracı ve okuma listesi (hediye/iyilik) sunulmuş, hemen ardından kütüphane temizliğine katılım istenerek karşılık verme duygusu harekete geçirilmiştir.',
          rubricItems: [
            { label: 'A metninde Kıtlık (Azlık) tekniğini doğru belirleyip sayı/süre sınırı gerekçesini yazdı', points: 7 },
            { label: 'B metninde Karşılıkta Bulunma tekniğini doğru belirleyip ücretsiz hediye + talep bağını açıkladı', points: 7 }
          ],
          hint: 'A metninde sınırlı sayı/süre vurgusu, B metninde ise önce hediye sonra rica kalıbı var!'
        },
        {
          id: 'tr-s1-q7',
          number: 7,
          points: 15,
          kazanim: 'T.Y.7.1 – Yazma sürecini yönetebilme (amaç, hedef kitle, yazma ortamı ve uygun selam–hitap–kapanış ifadeleri)',
          format: 'open_ended',
          prompt:
            'Okulunuzda 7. sınıflar arası bir "Kitap Takas Günü" düzenlemek istiyorsunuz. Bu etkinliğe izin almak için OKUL MÜDÜRÜNÜZE resmî bir e-posta yazacaksınız.\n1) Yazma amacınızı, hedef kitlenizi ve yazma ortamınızı kısaca belirtiniz.\n2) Hedef kitleye uygun bir KONU BAŞLIĞI, SELAM/HİTAP ifadesi, 3–4 cümlelik düzenli bir gövde ve uygun KAPANIŞ ifadesiyle e-postanızı yazınız.',
          modelAnswer:
            '1) Yazma Planı -> Amaç: Kitap Takas Günü için izin ve destek almak | Hedef Kitle: Okul Müdürü (Resmî) | Ortam: E-posta.\n2) Konu: 7. Sınıflar Kitap Takas Günü Etkinliği İzin Talebi\n"Sayın Müdürüm,\n7. sınıf öğrencileri olarak okuma kültürünü yaygınlaştırmak ve kitap paylaşımını teşvik etmek amacıyla okulumuzun çok amaçlı salonunda bir \'Kitap Takas Günü\' düzenlemek istiyoruz. Etkinlik boyunca Türkçe öğretmenlerimizin rehberliğinde düzeni ve temizliği sağlayacağız. Bu etkinliğin gerçekleştirilmesi konusunda izin ve desteklerinizi arz ederim.\nSaygılarımla,\n[Ad Soyad – 7/A Sınıfı]"',
          rubricItems: [
            { label: 'Yazma amacı, hedef kitle ve yazma ortamını doğru planlayıp yazdı', points: 5 },
            { label: 'Resmî hedef kitleye uygun konu başlığı, hitap ("Sayın Müdürüm,") ve kapanış ("Saygılarımla,") kullandı', points: 5 },
            { label: 'Anlaşılır, nazik ve mantıklı akışta 3–4 cümlelik içerik oluşturdu', points: 5 }
          ],
          hint: 'Okul müdürü resmî hedef kitledir: "Sayın Müdürüm," ile başla, amacını nazikçe anlat, "Saygılarımla," ile bitir!'
        }
      ]
    },
    {
      id: 'tr-meb-senaryo-2',
      title: 'MEB Ek-1 Ortak Yazılı — Prova 2 (7 Soru • 100 Puan)',
      subtitle: 'Farklı Metinlerle Zorlayıcı Ek-1 Yazılı Provası',
      durationMinutes: 40,
      difficulty: 'Zorlayıcı Prova',
      scenarioNote:
        'Aynı 7 Ek-1 kazanımını (T.O.7.4, T.O.7.8, T.O.7.15, T.O.7.18, T.O.7.19, T.O.7.20, T.Y.7.1) yepyeni metinler, eleştirel ikna analizi ve taslak düzenleme göreviyle ölçen 100 puanlık 2. prova!',
      questions: [
        {
          id: 'tr-s2-q1',
          number: 1,
          points: 14,
          kazanim: 'T.O.7.4 – Metinde geçen, anlamını bilmediği söz varlığı unsurlarının anlamını bağlamdan hareketle tahmin edebilme',
          format: 'open_ended',
          prompt:
            'OKUMA METNİ (1. ve 2. soruları bu metne göre cevaplayınız):\n"Sürekli bildirim sesleriyle bölünen modern yaşamda insan zihni bir an bile soluklanamıyor. Oysa büyük buluşlar ve özgün fikirler çoğunlukla gürültünün değil, zihnin kendi sesiyle baş başa kaldığı dingin anların meyvesidir. Gün içinde ekrandan uzaklaşıp pencereden gökyüzünü izlemek, sanıldığı gibi zaman kaybı değil; düşüncelerin demlenmesi için gerekli bir duraktır."\n\nSORU 1: Metinde geçen "dingin" ve "düşüncelerin demlenmesi" ifadelerinin anlamlarını bağlamdan hareketle açıklayınız.',
          modelAnswer:
            '• Dingin: Gürültüden, karmaşadan ve aceleden uzak; sakin, huzurlu ve durgun.\n• Düşüncelerin demlenmesi: Zihindeki fikirlerin aceleye getirilmeden, sakin bir bekleme sürecinde olgunlaşıp berraklaşması.',
          rubricItems: [
            { label: '"Dingin" sözcüğünü "gürültünün zıddı / sakin, huzurlu" anlamında bağlamdan doğru tahmin etti', points: 7 },
            { label: '"Düşüncelerin demlenmesi" mecaz grubunu "fikirlerin sakinlikte olgunlaşması" şeklinde doğru açıkladı', points: 7 }
          ],
          hint: '"Gürültünün değil, ... dingin anların" zıtlık ipucu ile çayın demlenmesi benzetmesini düşün!'
        },
        {
          id: 'tr-s2-q2',
          number: 2,
          points: 15,
          kazanim: 'T.O.7.8 – Metnin derin anlamını belirlemeye yönelik üst düzey çıkarımlar yapabilme',
          format: 'open_ended',
          prompt:
            'Yukarıdaki metinden hareketle:\n1) Yazarın "ekrandan uzaklaşıp gökyüzünü izlemek zaman kaybı değildir" sözüyle vermek istediği ANA DÜŞÜNCEYİ (derin anlamı) tam bir cümleyle yazınız.\n2) Metne göre yazar, bildirimlerle dolu dijital alışkanlıkların yaratıcı düşünceyi nasıl etkilediğini savunmaktadır?',
          modelAnswer:
            '1) Ana Düşünce: Yaratıcı ve özgün düşünceler üretebilmek için zihnin dijital uyaranlardan uzaklaşıp sakinlik içinde dinlenmeye ihtiyacı vardır.\n2) Yazar, sürekli bildirim seslerinin zihni böldüğünü, soluklanmasını engellediğini ve fikirlerin olgunlaşması için gereken sakinliği yok ederek yaratıcı düşünceyi zayıflattığını savunmaktadır.',
          rubricItems: [
            { label: 'Zihinsel sakinliğin özgün düşünme için şart olduğunu anlatan ana düşünce cümlesi yazdı', points: 8 },
            { label: 'Bildirimlerin zihni bölerek yaratıcı düşünceyi olumsuz etkilediğini metne dayandırarak açıkladı', points: 7 }
          ],
          hint: 'Yazarın "sürekli bildirim sesleri" ile "büyük buluşlar/özgün fikirler" arasında kurduğu tezada odaklan.'
        },
        {
          id: 'tr-s2-q3',
          number: 3,
          points: 14,
          kazanim: 'T.O.7.15 – Bilgilendirici metinde anahtar kelimelerini belirlemeye yönelik çözümleme yapabilme',
          format: 'open_ended',
          prompt:
            'BİLGİLENDİRİCİ METİN:\n"Bal arıları, doğadaki bitkilerin çoğalmasını sağlayan tozlaşma sürecinin en çalışkan aktörleridir. Bir arı yeni bir çiçek tarlası bulduğunda kovana döner ve \'sallanma dansı\' adı verilen özel hareketlerle arkadaşlarına çiçeklerin yönünü ve uzaklığını bildirir. Arı nüfusunun azalması, yalnızca bal üretimini değil, dünya genelindeki meyve ve sebze çeşitliliğini de doğrudan tehdit eder."\n\n1) Bu metin için ÜÇ anahtar kelime/kavram belirleyiniz.\n2) Seçtiğiniz kelimelerden birinin metnin ana düşüncesiyle ilişkisini gerekçelendirerek açıklayınız.',
          modelAnswer:
            '1) Anahtar Kelimeler: "Bal arıları", "tozlaşma", "gıda/bitki çeşitliliği (ekosistem)" (veya "sallanma dansı / arı iletişimi").\n2) Gerekçe: Metnin ana düşüncesi arıların tozlaşma yoluyla doğadaki besin zinciri ve tarımsal çeşitlilik için hayati önem taşıdığıdır. "Tozlaşma" anahtar kelimesi arıların yalnızca bal değil tüm bitkisel üretim için neden vazgeçilmez olduğunu açıkladığı için ana fikrin kalbinde yer alır.',
          rubricItems: [
            { label: 'Metnin omurgasını temsil eden 3 doğru anahtar kelime/kavram yazdı (3 × 2 puan)', points: 6 },
            { label: 'Seçtiği anahtar kelimenin metnin ana düşüncesiyle bağını mantıklı gerekçeyle açıkladı', points: 8 }
          ],
          hint: 'Arıların yaptığı temel doğa görevi ("tozlaşma") ve bunun tarıma etkisini anahtar kavram olarak seç!'
        },
        {
          id: 'tr-s2-q4',
          number: 4,
          points: 14,
          kazanim: 'T.O.7.18 – Bilgilendirici metinde düşünceyi geliştirme yollarını belirlemeye yönelik çözümleme yapabilme',
          format: 'open_ended',
          prompt:
            'BİLGİLENDİRİCİ METİN:\n"İnsanların hem bedensel hem zihinsel sağlığı için yürüyüş, pek çok ağır spora göre her yaşta daha güvenli ve kolay uygulanabilir bir egzersizdir. Ünlü hekim Hipokrat\'ın yüzyıllar önce söylediği \'Yürümek insanın en iyi ilacıdır.\' sözü, modern tıbbın bulgularıyla bugün de doğrulanmaktadır."\n\nBu metinde kullanılan İKİ düşünceyi geliştirme yolunu tespit ediniz ve metinden kanıt göstererek açıklayınız.',
          modelAnswer:
            '1) Karşılaştırma: "Yürüyüş, pek çok ağır spora göre her yaşta daha güvenli ve kolay..." cümlesinde yürüyüş ile ağır sporlar güvenlik ve kolaylık açısından kıyaslanmıştır ("göre, daha").\n2) Tanık Gösterme (Alıntılama): Hipokrat\'ın hem adına hem de "Yürümek insanın en iyi ilacıdır." sözüne yer verilerek yürüyüşün faydası güvenilir bir otoriteyle kanıtlanmıştır.',
          rubricItems: [
            { label: 'Karşılaştırma yolunu "ağır spora göre daha güvenli..." kanıtıyla doğru açıkladı', points: 7 },
            { label: 'Tanık gösterme yolunu Hipokrat\'ın adı + sözü kanıtıyla doğru açıkladı', points: 7 }
          ],
          hint: '"Göre / daha" sözcükleri ile tırnak içindeki ünlü hekim sözünü hemen yakala!'
        },
        {
          id: 'tr-s2-q5',
          number: 5,
          points: 14,
          kazanim: 'T.O.7.19 – Metindeki söz sanatlarını belirlemeye yönelik çözümleme yapabilme',
          format: 'open_ended',
          prompt:
            'DİZELER:\n"Bir damla gözyaşınla seller taşar gönlümden,\nKaranlık gecelerde doğar bembeyaz şafak."\n\nBu iki dizede kullanılan söz sanatlarını dize dize belirleyiniz ve şiirin duygu etkisine katkısını açıklayınız.',
          modelAnswer:
            '• 1. Dize — Abartma (Mübalağa): "Bir damla gözyaşıyla seller taşması" olamayacak ölçüde büyütülerek duygunun derinliği ve yoğunluğu vurgulanmıştır.\n• 2. Dize — Karşıtlık (Tezat): "Karanlık gece" ile "bembeyaz şafak" zıt kavramları bir arada kullanılarak umutsuzluktan umuda geçiş güçlü biçimde hissettirilmiştir.',
          rubricItems: [
            { label: '1. dizede Abartma (Mübalağa) sanatını ve duyguya katkısını doğru açıkladı', points: 7 },
            { label: '2. dizede Karşıtlık (Tezat) sanatını ve "karanlık–bembeyaz" zıtlığının etkisini doğru açıkladı', points: 7 }
          ],
          hint: '1. dizede bir damlanın sele dönüşmesine, 2. dizede karanlık ile bembeyaz zıtlığına dikkat et!'
        },
        {
          id: 'tr-s2-q6',
          number: 6,
          points: 14,
          kazanim: 'T.O.7.20 – Metinde kullanılan ikna etme tekniklerini belirlemeye yönelik çözümleme yapabilme',
          format: 'open_ended',
          prompt:
            'REKLAM METNİ:\n"Türkiye\'de 4 milyon ailenin her sabah güvendiği AltınTahıl Kahvaltı Gevreği, uzman beslenme bilimcilerinin önerisiyle artık raflarda! Sağlıksız atıştırmalıklarla güne yorgun başlamak yerine AltınTahıl ile zinde bir gün seçin!"\n\n1) Bu reklam metninde kullanılan İKNA ETME TEKNİKLERİNDEN İKİSİNİ metinden kanıtla belirleyiniz.\n2) Bilinçli bir okur/tüketici olarak bu reklama karşı sorabileceğiniz BİR eleştirel soru yazınız.',
          modelAnswer:
            '1) İkna Teknikleri (aşağıdakilerden herhangi ikisi kanıtıyla tam puandır):\n   • Toplumsal Kanıt: "4 milyon ailenin her sabah güvendiği..." (çoğunluğun tercihi vurgulanmış).\n   • Otorite Tekniği: "Uzman beslenme bilimcilerinin önerisiyle..." (uzman görüşüne başvurulmuş).\n   • Karşıtlık Tekniği: "Sağlıksız atıştırmalıklarla yorgun başlamak yerine... zinde bir gün seçin!" (zıt iki sonuç kıyaslanmış).\n2) Eleştirel Soru Örneği: "Bu ürünün şeker ve katkı maddesi oranı nedir, hangi bağımsız uzmanlar bu öneriyi yapmıştır?"',
          rubricItems: [
            { label: 'Metinden en az iki ikna tekniğini (Toplumsal Kanıt / Otorite / Karşıtlık) kanıtlarıyla doğru belirledi', points: 9 },
            { label: 'Reklamın iddialarını sorgulayan bilinçli bir eleştirel soru yazdı', points: 5 }
          ],
          hint: '"4 milyon aile", "uzman bilimciler" ve "yorgun yerine zinde" ifadelerinin her biri ayrı bir ikna tekniği!'
        },
        {
          id: 'tr-s2-q7',
          number: 7,
          points: 15,
          kazanim: 'T.Y.7.1 – Yazma sürecini yönetebilme (taslağı hedef kitleye ve akışa göre gözden geçirip düzenleme)',
          format: 'open_ended',
          prompt:
            'Bir öğrenci, yakın arkadaşı Defne\'ye yeni başladığı yüzme sporunu tavsiye etmek için şu kusurlu ilk taslağı yazmış:\n"Yüzme çok güzel. Yüzme sağlıklı. Ben yüzüyorum. Sen de yüz."\n\nBu ilk taslağı T.Y.7.1 yazma süreci kurallarına göre:\n• Hedef kitleye (yakın arkadaşa) uygun samimi bir selam/hitap ve kapanış ifadesi ekleyerek,\n• Gereksiz sözcük tekrarlarını giderip geçiş ifadeleri ve somut bir fayda/örnek ekleyerek\n4–5 cümlelik akıcı bir mesaj hâlinde yeniden yazınız.',
          modelAnswer:
            'Örnek Düzenlenmiş Metin:\n"Sevgili Defne,\nGeçen gün bahsettiğin yeni spor arayışı için sana son bir aydır düzenli gittiğim yüzmeyi gönülden tavsiye etmek istedim. Yüzme yalnızca tüm kasları çalıştırıp bedeni güçlendirmekle kalmıyor, aynı zamanda ders yorgunluğunu ve stresi de hızla azaltıyor. Örneğin antrenmandan çıktığım akşamlar kendimi çok daha enerjik hissediyor ve daha rahat uyuyorum. İstersen bu cumartesi deneme dersine birlikte katılabiliriz!\nGörüşmek üzere, sevgilerle."',
          rubricItems: [
            { label: 'Yakın arkadaş hedef kitlesine uygun samimi hitap ve kapanış ifadesi ekledi', points: 5 },
            { label: '"Yüzme/yüzüyorum" tekrarlarını giderip geçiş ifadeleriyle akıcı 4–5 cümle kurdu', points: 5 },
            { label: 'En az bir somut fayda veya kişisel örnek ekleyerek taslağı zenginleştirdi', points: 5 }
          ],
          hint: 'Samimi hitap ("Sevgili Defne,") + tekrarları silme + "aynı zamanda, örneğin" gibi geçiş ifadeleri + sıcak kapanış!'
        }
      ]
    }
  ]
};

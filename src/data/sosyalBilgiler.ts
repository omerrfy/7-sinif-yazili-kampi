import type { SubjectData } from '../types/curriculum';

export const sosyalBilgilerData: SubjectData = {
  id: 'sosyal',
  name: 'Sosyal Bilgiler',
  shortName: 'Sosyal',
  emoji: '🌍',
  tagline: 'İletişimden küresel dünyaya, Osmanlı\'dan yeniliklere tam hazırlık!',
  accentColor: '#f59e0b',
  gradient: 'from-amber-500 to-orange-600',
  examScopeNote:
    '2026–2027 MEB Türkiye Yüzyılı Maarif Modeli 1. Dönem 2. Yazılı (Senaryo 1–7) kapsamı: 1. Öğrenme Alanı Birlikte Yaşamak (SB.7.1.1–7.1.3), 2. Öğrenme Alanı Evimiz Dünya (SB.7.2.1–7.2.2 — tüm senaryolarda garanti 2 soru!) ve 3. Öğrenme Alanı Ortak Mirasımız / Osmanlı Devleti\'nin Cihan Devleti Olma Politikaları ve Yenilikleri (SB.7.3.1–7.3.2 — tüm senaryolarda garanti 3–4 soru!).',
  topics: [
    {
      id: 'sos-iletisim-haklar',
      unitNumber: 1,
      unitTitle: '1. Öğrenme Alanı: Birlikte Yaşamak',
      title: 'Etkili İletişim, Kitle İletişimi ve Haklarımız',
      emoji: '💬',
      examWeight: 'Orta',
      mebKazanimi:
        'SB.7.1.1: Dâhil olduğu gruplarda ve sosyal hayatta etkili iletişimin önemini sorgulayabilme.',
      summaryPoints: [
        'İletişim, duygu, düşünce ve bilgilerin sözlü, sözsüz (jest, mimik, göz teması, beden dili) veya yazılı yollarla paylaşılmasıdır. Etkili iletişimin 3 altın anahtarı: Empati (kendini karşındakinin yerine koymak), Etkin Dinleme ve "Ben Dili" kullanmaktır.',
        'Ben Dili vs Sen Dili: "Sen Dili" suçlayıcıdır ve savunmaya iter ("Hiç ders çalışmıyorsun, çok sorumsuzsun!"). "Ben Dili" ise davranışın sende uyandırdığı duyguyu anlatır ve çözüm üretir ("Sınava çalışmadığını görünce endişeleniyorum.").',
        'İletişim Engelleri (Konuşan ve Dinleyen Kaynaklı): Emir vermek, tehdit etmek, yargılamak, alay etmek, ön yargılı davranmak, söz kesmek ve göz teması kurmamak iletişimi koparır.',
        'Kitle İletişim Araçları ve Dijital Sorumluluk: Televizyon, gazete, radyo ve internet/sosyal medya bilgiye hızlı ulaşım sağlar; ancak yanlış bilgi (dezenformasyon) ve aşırı ekran süresi aile içi yüz yüze iletişimi zayıflatabilir.',
        'İletişim Hak ve Özgürlüklerimiz: Anayasa\'ya göre haberleşme özgürlüğü, özel hayatın gizliliği ve konut dokunulmazlığı güvence altındadır. Hakkımızda gerçeğe aykırı bir haber çıkarsa yayın kuruluşundan TEKZİP (Düzeltme ve Cevap) hakkımızı isteyebiliriz! Ayrıca RTÜK\'ün "Akıllı İşaretler" sistemi çocukları zararlı içeriklerden korur.'
      ],
      keyTerms: [
        {
          term: 'Empati',
          definition: 'Bir kişinin kendisini karşısındaki insanın yerine koyarak onun duygu ve düşüncelerini doğru anlamaya çalışmasıdır.'
        },
        {
          term: 'Ben Dili',
          definition: 'Karşı tarafı suçlamadan, yaşanan olayın kendi üzerimizdeki etkisini ve duygusunu ifade eden yapıcı iletişim biçimidir.'
        },
        {
          term: 'Tekzip (Düzeltme ve Cevap)',
          definition: 'Basın-yayın organlarında veya internette bir kişi hakkında çıkan yanlış, asılsız haberlerin düzeltilmesini isteme yasal hakkıdır.'
        },
        {
          term: 'RTÜK ve Akıllı İşaretler',
          definition: 'Radyo ve Televizyon Üst Kurulu tarafından programların yaş grubuna ve içeriğine uygunluğunu göstermek için kullanılan uyarı sembolleridir.'
        },
        {
          term: 'Özel Hayatın Gizliliği',
          definition: 'Bireylerin izni olmadan kişisel bilgilerinin, görüntülerinin veya yaşam alanlarının paylaşılamaması hakkıdır.'
        }
      ],
      examTips: [
        'Yazılıda Hoca Bunu Sorar! Bir "Sen Dili" cümlesi verilip "Bunu Ben Diline çeviriniz" denebilir. Hemen sonunu "...üzülüyorum / endişeleniyorum / kırılıyorum" şeklinde duyguyla bitir!',
        'Kitle iletişim özgürlüğü SINIRSIZ değildir! Başkasının özel hayatının gizliliğini veya kişilik haklarını ihlal ettiği yerde biter.',
        'Tekzip hakkı (düzeltme ve cevap) yazılı sınavların klasik açık uçlu favorisidir; adını ve ne işe yaradığını mutlaka bil!'
      ],
      workedExamples: [
        {
          question: 'Aşağıdaki "Sen Dili" cümlesini etkili iletişime uygun bir "Ben Dili" cümlesine dönüştürünüz:\n"Sürekli sözümü kesiyorsun, hiç saygılı değilsin!"',
          solution:
            'Ben Dili: "Konuşurken sözüm kesildiğinde düşüncelerimi toparlayamıyorum ve kendimi değersiz hissediyorum." (Karşı tarafı etiketlemeden davranışa ve kendi duygumuza odaklandık!)',
          tip: 'Formül: [Olay/Davranış] + [Bende Oluşan Etki] + [Benim Duygum] = Kusursuz Ben Dili!'
        },
        {
          question: 'Bir internet haber sitesinde bir sporcu hakkında tamamen asılsız ve onur kırıcı bir haber yayımlanmıştır. Bu sporcu yasal olarak hangi haklarını kullanabilir?',
          solution:
            '1) İlgili yayın kuruluşuna başvurarak TEKZİP (düzeltme ve cevap) yayımlanmasını isteyebilir.\n2) Kişilik haklarına saldırı olduğu için mahkemeye başvurarak içeriğin kaldırılmasını / erişime engellenmesini ve tazminat talep edebilir.',
          tip: 'İletişim özgürlüğü ile özel hayat/kişilik hakları çatıştığında hukuki yol "tekzip + erişim engeli"dir.'
        }
      ],
      flashcards: [
        {
          id: 'sos-fc-01',
          front: 'Ben Dili ile Sen Dili arasındaki en büyük fark nedir?',
          back: 'Sen Dili kişiyi suçlar ve yargılar; Ben Dili ise davranışa ve konuşanın kendi duygusuna odaklanarak çözüm üretir.',
          tag: 'SB.7.1.1'
        },
        {
          id: 'sos-fc-02',
          front: 'Hakkımızda yanlış haber çıkarsa başvurduğumuz düzeltme ve cevap hakkının adı nedir?',
          back: 'TEKZİP hakkı!',
          tag: 'İletişim Hakları'
        },
        {
          id: 'sos-fc-03',
          front: 'Televizyon yayınlarını denetleyen ve Akıllı İşaretler sistemini uygulayan kurum hangisidir?',
          back: 'RTÜK (Radyo ve Televizyon Üst Kurulu).',
          tag: 'Medya Okuryazarlığı'
        },
        {
          id: 'sos-fc-04',
          front: 'Sözsüz iletişime 3 örnek ver!',
          back: 'Göz teması kurmak, yüz ifadeleri (mimikler), el-kol hareketleri (jestler) ve beden duruşu.',
          tag: 'Etkili İletişim'
        }
      ]
    },
    {
      id: 'sos-firsat-esitligi-milli-birlik',
      unitNumber: 1,
      unitTitle: '1. Öğrenme Alanı: Birlikte Yaşamak',
      title: 'Özel Gereksinimli Bireyler İçin Fırsat Eşitliği ve Millî Birlik',
      emoji: '🤝',
      examWeight: 'Yüksek',
      mebKazanimi:
        'SB.7.1.2 & SB.7.1.3: Özel gereksinimli bireyler için fırsat eşitliğini sürdürmeye yönelik fikir üretir; Türk toplumunun millî meseleler karşısındaki tutum ve davranışlarına ilişkin çıkarım yapar.',
      summaryPoints: [
        'Fırsat Eşitliği ve Hak Temelli Yaklaşım: Özel gereksinimli bireylerin eğitim, ulaşım, sağlık, spor ve sosyal hayata herkesle eşit koşullarda katılması bir "lütuf" ya da "acıma" meselesi değil, temel bir İNSAN HAKKIDIR.',
        'Erişilebilirlik Çözümleri: Görme engelliler için sarı hissedilebilir yürüme yüzeyleri, Braille (kabartma) alfabesi, sesli kitaplar ve sesli trafik ışıkları; işitme engelliler için işaret dili tercümanlığı ve altyazılı yayınlar; bedensel engelliler için rampa, asansör ve alçak tabanlı otobüsler fırsat eşitliğini sağlar.',
        'Toplumsal Duyarlılık: Engelli park yerlerini ve kaldırım rampalarını işgal etmemek, kapsayıcı (kaynaştırma) eğitimi desteklemek ve günlük hayatta eşitlikçi bir dil kullanmak hepimizin vatandaşlık görevidir.',
        'Millî Meseleler Karşısında Türk Toplumu (SB.7.1.3): Türk milleti tarih boyunca vatanın bağımsızlığı, bayrak, birlik ve doğal afetler gibi millî meselelerde tüm farklılıkları bir kenara bırakıp tek yürek olmayı bilmiştir.',
        'Tarihten Günümüze Kenetlenme Örnekleri: Çanakkale Savaşı ve Millî Mücadele\'de kadın-erkek, genç-yaşlı herkesin cepheye koşması; 15 Temmuz\'da demokrasi ve millî iradeye sahip çıkılması; 6 Şubat 2023 depremlerinde tüm Türkiye\'nin imece ve yardım seferberliği başlatması Türk toplumunun dayanışma refleksinin en güçlü kanıtlarıdır.'
      ],
      keyTerms: [
        {
          term: 'Fırsat Eşitliği',
          definition: 'Bireylerin fiziksel, duyusal veya sosyal farklılıklarına bakılmaksızın eğitim, istihdam ve toplumsal yaşamda aynı imkânlara erişebilmesidir.'
        },
        {
          term: 'Erişilebilirlik',
          definition: 'Binaların, yolların, ulaşım araçlarının ve dijital ortamların özel gereksinimli bireyler tarafından bağımsız ve güvenli biçimde kullanılabilmesidir.'
        },
        {
          term: 'Braille Alfabesi',
          definition: 'Görme engelli bireylerin parmak uçlarıyla dokunarak okuyup yazabilmesi için geliştirilmiş kabartma nokta sistemidir.'
        },
        {
          term: 'Millî Birlik ve Beraberlik',
          definition: 'Ortak tarih, kültür ve değerler etrafında kenetlenerek ülkenin bağımsızlığını, huzurunu ve bütünlüğünü birlikte koruma bilincidir.'
        }
      ],
      examTips: [
        'MEB Senaryo 2, 3, 4, 5 ve 6\'da SB.7.1.2 (Fırsat Eşitliği) ve SB.7.1.3 (Millî Meseleler) doğrudan açık uçlu fikir üretme sorusu olarak gelir!',
        'Fırsat eşitliği sorularında somut ve uygulanabilir öneriler yaz: "Okulda rampa ve asansör yapmak, kütüphaneye sesli kitap eklemek, işaret dili kulübü açmak" gibi!',
        'Millî meseleler sorusunda "dayanışma, yardımlaşma, fedakârlık, vatanseverlik, birlik-beraberlik" anahtar kelimelerini mutlaka kullan.'
      ],
      workedExamples: [
        {
          question: 'Okulunuzda görme ve bedensel engelli arkadaşlarınızın okul yaşamına eşit biçimde katılabilmesi için iki somut erişilebilirlik önerisi geliştiriniz.',
          solution:
            '1) Bedensel engelli öğrenciler için okul girişine ve katlara uygun eğimli rampalar ile asansör yapılmalı, koridorlar engelsiz düzenlenmelidir.\n2) Görme engelli öğrenciler için okul koridorlarına hissedilebilir yürüme yüzeyleri döşenmeli, ders materyalleri Braille alfabesi ve sesli kitap formatında sunulmalıdır.',
          tip: 'Soru "fikir üretiniz" diyorsa genel cümle kurmak yerine mutlaka 2 somut örnek ver!'
        },
        {
          question: 'Büyük doğal afetler veya ülke güvenliğini ilgilendiren millî meseleler karşısında Türk toplumunun sergilediği ortak tutum ve davranışlara iki örnek veriniz.',
          solution:
            '1) Deprem, sel ve orman yangını gibi afetlerde hiçbir ayrım yapmadan ülke çapında yardım kampanyaları, kan bağışı ve gönüllü arama-kurtarma seferberliği başlatılması.\n2) Millî Mücadele ve 15 Temmuz gibi bağımsızlığı ve demokrasiyi tehdit eden dönemlerde milletçe kenetlenerek vatanına sahip çıkılması.',
          tip: 'Hem tarihten (Millî Mücadele) hem günümüzden (afet dayanışması) örnek vermek tam puan garantiler!'
        }
      ],
      flashcards: [
        {
          id: 'sos-fc-05',
          front: 'Özel gereksinimli bireylere yönelik yaklaşım "yardım/acıma" mı yoksa "hak temelli" mi olmalıdır?',
          back: 'HAK TEMELLİ! Eğitim, ulaşım ve sosyal yaşama eşit katılım her bireyin temel anayasal hakkıdır.',
          tag: 'SB.7.1.2'
        },
        {
          id: 'sos-fc-06',
          front: 'Görme engelli bireylerin kaldırımlarda yönünü bulmasını sağlayan kabartmalı sarı şeritlere ne ad verilir?',
          back: 'Hissedilebilir yürüme yüzeyi (kılavuz iz).',
          tag: 'Erişilebilirlik'
        },
        {
          id: 'sos-fc-07',
          front: 'İşitme engelli bireyler için kamusal alanda fırsat eşitliği sağlayan 2 uygulama söyle!',
          back: 'İşaret dili tercümanlığı, televizyon/video içeriklerinde altyazı ve görsel uyarı sistemleri.',
          tag: 'Fırsat Eşitliği'
        },
        {
          id: 'sos-fc-08',
          front: 'Türk toplumunun millî meselelerde gösterdiği temel değerler nelerdir?',
          back: 'Millî birlik ve beraberlik, dayanışma, yardımlaşma, fedakârlık ve vatanseverlik.',
          tag: 'SB.7.1.3'
        }
      ]
    },
    {
      id: 'sos-kuresellesme-turkiye',
      unitNumber: 2,
      unitTitle: '2. Öğrenme Alanı: Evimiz Dünya',
      title: 'Küreselleşme ve Küresel Sorunlarda Türkiye\'nin Rolü',
      emoji: '🌐',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'SB.7.2.1 & SB.7.2.2: Küreselleşmenin insan ve toplum hayatına etkilerini yorumlar; bölgesel ve küresel sorunların çözümünde ülkemizin rolünü özetler.',
      summaryPoints: [
        'MEB YAZILI GARANTİSİ: SB.7.2.2 (Bölgesel ve Küresel Sorunlarda Türkiye\'nin Rolü), MEB\'in yayımladığı 7 senaryonun TAMAMINDA istisnasız 2 SORU olarak yer almaktadır!',
        'Küreselleşme Nedir? Ulaşım, ticaret ve iletişim teknolojilerinin gelişmesiyle dünyanın adeta "küçük bir köy" hâline gelerek ülkelerin ekonomik, kültürel ve sosyal açıdan birbirine yaklaşmasıdır.',
        'Küreselleşmenin İki Yüzü: OLUMLU etkileri -> Bilgiye saniyeler içinde erişim, bilimsel iş birliği, ticaretin kolaylaşması, farklı kültürleri tanıma. OLUMSUZ etkileri -> Kültürel yozlaşma ve tekdüzeleşme, yabancı sözcüklerin dili aşındırması, aşırı tüketim, yerel esnafın zorlanması ve çevre kirliliğinin küreselleşmesi.',
        'Bölgesel ve Küresel Sorunlar: Küresel iklim değişikliği ve kuraklık, doğal afetler, açlık ve gıda krizi, zorunlu göç/sığınmacı sorunu, bölgesel çatışmalar ve terör tek bir ülkenin değil tüm insanlığın ortak sorunudur.',
        'Türkiye\'nin İnsani Yardım ve Diplomasi Gücü: Türkiye; AFAD (afet ve acil durum arama-kurtarma), Türk Kızılay (insani yardım, barınma, gıda), TİKA (Türk İşbirliği ve Koordinasyon Ajansı — kalkınma, eğitim, sağlık, su kuyuları ve kültürel miras restorasyonu) ile dünyanın dört bir yanına el uzatır.',
        'Türkiye\'nin Çevre ve Barış Hamleleri: Paris İklim Anlaşması\'na taraf olması, BM tarafından küresel girişime dönüştürülen "Sıfır Atık Projesi", bölgesel çatışmalarda diplomatik arabuluculuk (Karadeniz Tahıl Koridoru gibi gıda krizini hafifleten girişimler) ve uluslararası barış gücü görevleri Türkiye\'nin küresel saygınlığını artırır.'
      ],
      keyTerms: [
        {
          term: 'Küreselleşme',
          definition: 'Ekonomik, teknolojik, sosyal ve kültürel etkileşimin ülke sınırlarını aşarak dünya geneline yayılması sürecidir.'
        },
        {
          term: 'Kültürel Yozlaşma',
          definition: 'Küreselleşmenin etkisiyle yerel geleneklerin, dilin ve öz kültürel değerlerin zayıflayarak tek tip popüler kültüre benzemesidir.'
        },
        {
          term: 'TİKA',
          definition: 'Türk İşbirliği ve Koordinasyon Ajansı; dost ve kardeş ülkelerde kalkınma, okul, hastane, su kuyusu ve tarihi eser restorasyonu projeleri yürütür.'
        },
        {
          term: 'AFAD & Türk Kızılay',
          definition: 'AFAD afet yönetimi ve arama-kurtarmada; Türk Kızılay ise savaş, yoksulluk ve afet bölgelerinde gıda, çadır ve sağlık yardımında öncü Türk kuruluşlarıdır.'
        },
        {
          term: 'Sıfır Atık Projesi',
          definition: 'İsrafı önlemek, atıkları kaynağında ayrıştırıp geri dönüştürmek amacıyla Türkiye\'de başlatılan ve Birleşmiş Milletler tarafından küresel ölçeğe taşınan çevre hareketidir.'
        }
      ],
      examTips: [
        'YAZILIDA %100 ÇIKACAK! Türkiye\'nin küresel sorunlarda rol oynayan 3 kurumunu tek nefeste ezberle -> "T-A-K": TİKA (kalkınma & restorasyon), AFAD (afet & kurtarma), Kızılay (insani yardım)!',
        'Küreselleşme sorusunda hem OLUMLU hem OLUMSUZ etkiyi dengeli yaz. Özellikle "kültürel yozlaşmaya karşı yerel kültürümüzü ve Türkçemizi korumalıyız" cümlesi çok puan kazandırır!',
        'Çevre/iklim sorusu gelirse mutlaka "Paris İklim Anlaşması" ve "Sıfır Atık Projesi" örneklerini yaz!'
      ],
      workedExamples: [
        {
          question: 'Küreselleşmenin günlük hayatımıza bir OLUMLU, bir de OLUMSUZ etkisini somut örneklerle yazınız.',
          solution:
            '• Olumlu Etki: İnternet sayesinde dünyanın öbür ucundaki bir müzeyi sanal olarak gezebilir, bilimsel kaynaklara ve haberlere saniyeler içinde ulaşabiliriz.\n• Olumsuz Etki: Küresel popüler kültür ve yabancı kelimelerin yaygınlaşmasıyla geleneksel çocuk oyunlarımız, yöresel mutfağımız ve Türkçemizin özgünlüğü zarar görebilir (kültürel yozlaşma).',
          tip: 'Soru "yorumlayınız" dediğinde hem olumlu hem olumsuz yönü birer cümleyle somutlaştır!'
        },
        {
          question: 'Türkiye\'nin bölgesel ve küresel sorunların çözümünde üstlendiği insani ve diplomatik rollere 3 somut örnek veriniz.',
          solution:
            '1) Doğal afet yaşanan ülkelere AFAD ve Türk Kızılay ekipleriyle arama-kurtarma, çadır ve gıda yardımı ulaştırması.\n2) TİKA aracılığıyla Afrika, Balkanlar ve Orta Asya\'da okul, sağlık ocağı ve temiz su projeleri yürütmesi.\n3) Bölgesel krizlerde barış görüşmelerine ev sahipliği yapması, tahıl koridoru gibi gıda krizini önleyen diplomatik arabuluculuk rolleri üstlenmesi ve Sıfır Atık Projesi\'yle çevreye öncülük etmesi.',
          tip: 'İnsani yardım + Çevre + Diplomasi üçlüsünden birer örnek verirsen öğretmen tam puanı tereddütsüz verir!'
        }
      ],
      flashcards: [
        {
          id: 'sos-fc-09',
          front: 'Yurt dışında kalkınma, okul, su kuyusu ve tarihi eser restorasyonu yapan Türk kurumu hangisidir?',
          back: 'TİKA (Türk İşbirliği ve Koordinasyon Ajansı).',
          tag: 'SB.7.2.2'
        },
        {
          id: 'sos-fc-10',
          front: 'Küreselleşmenin yerel kültürler üzerindeki en büyük olumsuz etkisi nedir?',
          back: 'Kültürel yozlaşma ve tekdüzeleşme (geleneklerin, yerel dillerin ve özgün değerlerin zayıflaması).',
          tag: 'SB.7.2.1'
        },
        {
          id: 'sos-fc-11',
          front: 'Türkiye\'nin öncülüğünde başlayıp BM tarafından küresel girişime dönüşen çevre projesi hangisidir?',
          back: 'Sıfır Atık Projesi!',
          tag: 'Çevre & İklim'
        },
        {
          id: 'sos-fc-12',
          front: 'Türkiye\'nin uluslararası insani yardım çalışmaları dış politikaya nasıl katkı sağlar?',
          back: 'Ülkemizin dünyada saygınlığını, dostluk köprülerini ve diplomatik gücünü (yumuşak güç) artırır; küresel barışa katkı sunar.',
          tag: 'SB.7.2.2'
        }
      ]
    },
    {
      id: 'sos-osmanli-cihan-devleti',
      unitNumber: 3,
      unitTitle: '3. Öğrenme Alanı: Ortak Mirasımız',
      title: 'Beylikten Cihan Devletine: Osmanlı Politikaları',
      emoji: '🏰',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'SB.7.3.1: Osmanlı Devleti\'nin cihan devleti hâline gelmesini sağlayan politikaları sorgulayabilme.',
      summaryPoints: [
        'MEB YAZILI GARANTİSİ: SB.7.3.1, MEB\'in TÜM 7 senaryosunda istisnasız 2 SORU olarak karşımıza çıkar! Osmanlı Beyliği 1299\'da Osman Bey tarafından Söğüt–Domaniç çevresinde kuruldu. Bizans sınırında uç beyliği olması, Bizans ve Balkanlar\'daki karışıklıklar, gaza-cihat anlayışı, Ahilerin (Şeyh Edebali) desteği ve yetenekli padişahlar sayesinde hızla büyüdü.',
        'İskân (Yerleştirme) Politikası: Rumeli\'de fethedilen topraklara Anadolu\'dan konargöçer (göçebe) Türkmen ailelerin yerleştirilmesidir. Amaç: Bölgenin Türkleşip İslamlaşmasını sağlamak, fetihleri kalıcı kılmak, göçebeleri yerleşik hayata geçirip tarımsal üretimi ve güvenliği artırmak!',
        'İstimalet (Hoşgörü ve Gönül Kazanma) Politikası: Fethedilen yerlerdeki gayrimüslim halka din, dil, inanç ve ticaret özgürlüğü tanınması, can ve mal güvenliğinin korunup adaletli vergi alınmasıdır. Balkan halkları baskıcı Bizans yerine adaletli Osmanlı yönetimini benimsedi!',
        'Tımar Sistemi (3 Süper Fayda!): Devlet, toprak gelirini memur ve askerlere hizmet karşılığı verirdi. 1) Tarımsal üretimde süreklilik sağlandı (boş bırakılamazdı). 2) Hazineden para çıkmadan büyük bir atlı ordu (Tımarlı Sipahi / Cebelü) yetiştirildi. 3) Taşrada güvenlik ve vergi toplama düzeni kuruldu.',
        'Devşirme Sistemi ve Divan-ı Hümayun: Balkanlar\'daki Hristiyan ailelerin yetenekli çocukları özenle seçilip Türk-İslam kültürüyle yetiştirilirdi; asker olanlar Yeniçeri Ocağı\'na, zeki olanlar devlet adamı olarak Enderun Mektebi\'ne giderdi. Devlet işleri ise Orhan Bey\'in kurduğu Divan-ı Hümayun\'da görüşülürdü (Fatih döneminde başkanlık Sadrazama geçti -> karar alma hızlandı).',
        'Cihan Devleti Dönüm Noktaları: 29 Mayıs 1453 İstanbul\'un Fethi (Fatih Sultan Mehmet) -> Orta Çağ kapandı, Yeni Çağ başladı; İpek Yolu Osmanlı\'ya geçti; surları yıkan toplar Avrupa\'da feodaliteyi zayıflattı; İstanbul\'dan İtalya\'ya giden bilim insanları Rönesans\'ı hızlandırdı. Yavuz Sultan Selim döneminde Baharat Yolu ve Halifelik Osmanlı\'ya geçti; Kanuni Sultan Süleyman döneminde 1538 Preveze Deniz Zaferi (Barbaros Hayrettin Paşa) ile Akdeniz Türk gölü hâline geldi!'
      ],
      keyTerms: [
        {
          term: 'İskân Politikası',
          definition: 'Rumeli\'de fethedilen yerlerde kalıcı olmak için Anadolu\'dan Türkmen ailelerin bu topraklara yerleştirilmesi politikasıdır.'
        },
        {
          term: 'İstimalet Politikası',
          definition: 'Osmanlı\'nın fethettiği bölgelerdeki gayrimüslim halka uyguladığı adalet, din-inanç özgürlüğü ve hoşgörü (gönül kazanma) siyasetidir.'
        },
        {
          term: 'Tımar Sistemi',
          definition: 'Devlet arazilerinin vergi gelirlerinin görevlilere verilmesi karşılığında tarım üretiminin, taşra güvenliğinin ve Tımarlı Sipahi ordusunun masrafsız sağlandığı sistemdir.'
        },
        {
          term: 'Devşirme Sistemi',
          definition: 'Balkanlar\'daki gayrimüslim ailelerin çocuklarının belirli kurallarla alınıp eğitilerek Yeniçeri (asker) veya Enderun\'da devlet adamı (bürokrat) olarak yetiştirilmesidir.'
        },
        {
          term: 'Divan-ı Hümayun',
          definition: 'Osmanlı\'da siyasi, askerî, mali ve hukuki devlet işlerinin görüşülüp karara bağlandığı en yüksek yönetim meclisidir (Sadrazam, Kazasker, Defterdar, Nişancı, Vezirler).'
        }
      ],
      examTips: [
        'Efsane Kodlama — Divan Üyeleri: SADRAZAM (Başbakan / Padişahın vekili), KAZASKER (Kadı & Müderris atar -> Adalet + Eğitim), DEFTERDAR (Para defterini tutar -> Maliye!), NİŞANCI (Padişah tuğrası çeker, toprak kayıtları -> Tapu & Yazışma!).',
        'İskân ile İstimalet\'i SAKIN karıştırma! "İSKÂN = İkamet / Yerleştirme (nüfus taşıma)", "İSTİMALET = İyilik / Hoşgörü (gönül kazanma)".',
        'İstanbul\'un Fethi\'nin Türk tarihi sonuçları ile DÜNYA tarihi sonuçlarını ayrı sorarlar: Feodalitenin zayıflaması, Rönesans\'ın tetiklenmesi ve Yeni Çağ\'ın başlaması DÜNYA tarihi sonuçlarıdır!'
      ],
      workedExamples: [
        {
          question: 'Osmanlı Devleti\'nin Balkanlar\'da yüzyıllarca kalıcı olmasında İskân ve İstimalet politikalarının etkisini açıklayınız.',
          solution:
            '• İskân Politikası ile Anadolu\'dan Türkmen aileler Rumeli\'ye yerleştirilerek bölgede kalıcı bir Türk-İslam nüfusu oluşturuldu, boş topraklar tarıma açıldı ve güvenlik güçlendi.\n• İstimalet (Hoşgörü) Politikası ile yerli gayrimüslim halkın dinine, diline ve kültürüne dokunulmadı; adaletli yönetim sayesinde halkın gönlü kazanılarak isyanlar önlendi.',
          tip: '"Kılıçla fethedilen toprak, iskân ve adalet (istimalet) ile vatan olur!" cümlesini aklında tut.'
        },
        {
          question: 'Tımar Sistemi\'nin Osmanlı Devleti\'ne ekonomi ve ordu alanlarında sağladığı faydaları birer cümleyle yazınız.',
          solution:
            '• Ekonomi (Tarım): Toprakların boş kalmasını önleyerek tarımsal üretimde süreklilik sağlamış ve vergilerin düzenli toplanmasını mümkün kılmıştır.\n• Ordu (Askerî): Devlet hazinesinden tek kuruş para çıkmadan "Tımarlı Sipahi" (Cebelü) adı verilen güçlü ve kalabalık bir atlı ordu yetiştirilmiştir.',
          tip: 'Tımar sorusunda "hazineden para çıkmadan asker + üretimde süreklilik + taşra güvenliği" üçlüsü anahtar kelimelerdir!'
        }
      ],
      flashcards: [
        {
          id: 'sos-fc-13',
          front: 'Divan-ı Hümayun\'da maliye (gelir-gider) işlerine bakan görevli kimdir?',
          back: 'DEFTERDAR! (Hesap defterini tutandan aklında kalsın!)',
          tag: 'Divan-ı Hümayun'
        },
        {
          id: 'sos-fc-14',
          front: 'Divan-ı Hümayun\'da eğitim (müderris) ve adalet (kadı) atamalarına kim bakar?',
          back: 'KAZASKER!',
          tag: 'Divan-ı Hümayun'
        },
        {
          id: 'sos-fc-15',
          front: 'İstimalet politikası ne demektir?',
          back: 'Osmanlı\'nın fethettiği bölgelerdeki gayrimüslim halka uyguladığı hoşgörü, inanç özgürlüğü ve gönül kazanma politikasıdır.',
          tag: 'SB.7.3.1'
        },
        {
          id: 'sos-fc-16',
          front: '1538 Preveze Deniz Zaferi kimin komutasındadır ve hangi deniz Türk gölü olmuştur?',
          back: 'Barbaros Hayrettin Paşa komutasındadır; AKDENİZ Türk gölü hâline gelmiştir!',
          tag: 'Yükselme Dönemi'
        }
      ]
    },
    {
      id: 'sos-avrupa-gelismeler',
      unitNumber: 3,
      unitTitle: '3. Öğrenme Alanı: Ortak Mirasımız',
      title: 'Avrupa\'da Değişim Rüzgârları ve Osmanlı\'ya Etkileri',
      emoji: '⛵',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'SB.7.3.2: Avrupa\'daki gelişmeler (Coğrafi Keşifler, Rönesans, Reform, Aydınlanma, Sanayi İnkılabı, Fransız İhtilali) ile değişen dünya dengelerinin Osmanlı\'ya etkilerini yorumlar.',
      summaryPoints: [
        'Coğrafi Keşifler (15–16. yy): Pusulanın geliştirilmesi ve açık deniz gemileriyle Ümit Burnu ile Amerika keşfedildi. OSMANLI\'YA ETKİSİ: Osmanlı\'nın elindeki İpek ve Baharat yolları önem kaybetti, Atlas Okyanusu limanları öne çıktı; Osmanlı gümrük gelirleri azaldı ve Avrupa\'dan gelen bol altın-gümüş Osmanlı\'da enflasyona (paranın değer kaybına) yol açtı!',
        'Rönesans (İtalya — "Yeniden Doğuş"): Bilim, sanat ve edebiyatta büyük atılım yaşandı; kilisenin baskıcı "skolastik düşüncesi" yıkılıp özgür ve bilimsel düşünce gelişti. Osmanlı bu dönemde gücünün zirvesinde olduğu için bilim-teknolojideki bu sıçramayı zamanında takip edemedi.',
        'Reform (Almanya — Martin Luther): Katolik Kilisesi\'nin din sömürüsüne (endüljans) karşı başlayan hareketle yeni mezhepler (Protestanlık) doğdu, eğitim laikleşti. OSMANLI\'YA ETKİSİ: Avrupa mezhep savaşlarıyla bölününce Osmanlı\'nın Avrupa\'daki fetihleri kolaylaştı; Osmanlı hoşgörülü olduğu için kendi içindeki Hristiyanlarda Reform hareketi görülmedi.',
        'Aydınlanma Çağı (17–18. yy): Akıl, deney ve gözlem ön plana çıktı; Newton, Galileo gibi bilim insanları modern bilimin temellerini atarak Sanayi İnkılabı\'na zemin hazırladı.',
        'Sanayi İnkılabı (18. yy, İngiltere — James Watt\'ın buhar makinesi): El tezgâhlarının yerini fabrikalar ve seri üretim aldı; ham madde ve pazar arayışı SÖMÜRGECİLİĞİ başlattı. OSMANLI\'YA ETKİSİ: Ucuz Avrupa fabrika malları Osmanlı pazarlarını doldurdu; küçük el sanatları (loncalar) çöktü ve Osmanlı hammadde satan, işlenmiş mal alan bir açık pazar hâline geldi!',
        'Fransız İhtilali (1789): Eşitlik, özgürlük, adalet, demokrasi ve MİLLİYETÇİLİK ("Her millete bir devlet") akımı yayıldı. OSMANLI\'YA ETKİSİ: Çok uluslu (imparatorluk) yapısındaki Osmanlı\'da Balkan azınlık isyanları başladı; devlet dağılmayı önlemek için Tanzimat, Islahat ve Meşrutiyet adımlarını attı.'
      ],
      keyTerms: [
        {
          term: 'Skolastik Düşünce',
          definition: 'Orta Çağ Avrupa\'sında kilisenin koyduğu kuralların sorgulanmadan doğru kabul edildiği, deney ve gözlemi reddeden dar düşünce sistemidir.'
        },
        {
          term: 'Sömürgecilik',
          definition: 'Sanayi İnkılabı sonrası güçlü devletlerin ham madde ve pazar bulmak için zayıf ülkelerin kaynaklarını ele geçirmesidir.'
        },
        {
          term: 'Lonca Teşkilatı',
          definition: 'Osmanlı\'da esnaf ve zanaatkârların üretim kalitesini, fiyatlarını ve çırak-usta eğitimini düzenleyen meslek örgütüdür; Sanayi İnkılabı ile zayıflamıştır.'
        },
        {
          term: 'Milliyetçilik Akımı',
          definition: '1789 Fransız İhtilali ile dünyaya yayılan ve her ulusun kendi bağımsız devletini kurma hakkını savunan fikir akımıdır.'
        },
        {
          term: 'Kapitülasyonlar',
          definition: 'Osmanlı\'nın başlangıçta ticareti canlandırmak için yabancı devletlere verdiği ticari-hukuki ayrıcalıklardır; zamanla Osmanlı ekonomisine ağır zarar vermiştir.'
        }
      ],
      examTips: [
        'Süper Kodlama — Avrupa\'nın 6 Aşaması: "Co-Rö-Re-Ay-Sa-Fra" -> Coğrafi Keşifler, Rönesans, Reform, Aydınlanma, Sanayi İnkılabı, Fransız İhtilali!',
        'Yazılıda Hoca En Çok İkisini Sorar: "Osmanlı ekonomisini en çok ne sarstı?" -> COĞRAFİ KEŞİFLER (ticaret yolları değişti) + SANAYİ İNKILABI (loncalar çöktü)! "Osmanlı\'nın siyasi bütünlüğünü (azınlık isyanları) en çok ne sarstı?" -> FRANSIZ İHTİLALİ (milliyetçilik)!',
        'Rönesans İTALYA\'da (sanat-bilim), Reform ALMANYA\'da (din), Sanayi İnkılabı İNGİLTERE\'de (ekonomi-fabrika), İhtilal FRANSA\'da (siyaset-milliyetçilik) başladı!'
      ],
      workedExamples: [
        {
          question: 'Sanayi İnkılabı\'nın Osmanlı ekonomisi üzerindeki olumsuz etkilerini açıklayınız.',
          solution:
            'Avrupa\'da buharlı makinelerle seri ve ucuz üretim başlamış, kapitülasyonların da etkisiyle bu ucuz mallar Osmanlı pazarlarına girmiştir. El emeğiyle üretim yapan Osmanlı loncaları bu rekabete dayanamayarak kapanmış, işsizlik artmış ve Osmanlı ham madde satan, mamul (işlenmiş) mal alan dışa bağımlı bir ekonomiye dönüşmüştür.',
          tip: 'Anahtar kelimeler: "ucuz fabrika malları", "loncaların çökmesi", "ham madde ve açık pazar"!'
        },
        {
          question: '1789 Fransız İhtilali\'nin çok uluslu Osmanlı Devleti\'ne hem olumsuz hem de demokratikleşme yönünden etkisini yazınız.',
          solution:
            '• Olumsuz (Siyasi) Etki: İhtilalin yaydığı milliyetçilik akımı, Osmanlı sınırları içindeki Balkan milletlerinin bağımsızlık için isyan etmesine ve toprak kayıplarına yol açmıştır.\n• Demokratikleşme Etkisi: Eşitlik, hukuk üstünlüğü ve anayasa fikirleri Osmanlı\'da Tanzimat Fermanı, Islahat Fermanı ve I. Meşrutiyet\'in (Kanun-ı Esasi) ilan edilmesinde etkili olmuştur.',
          tip: 'Fransız İhtilali\'ni sadece "isyan çıkardı" diye bırakma; "demokratikleşme adımlarını da hızlandırdı" eklemesi seni zirveye taşır!'
        }
      ],
      flashcards: [
        {
          id: 'sos-fc-17',
          front: 'Coğrafi Keşifler Osmanlı\'nın elindeki hangi iki büyük ticaret yolunun önemini azalttı?',
          back: 'İpek Yolu ve Baharat Yolu! Ticaret Akdeniz\'den Atlas Okyanusu\'na kaydı.',
          tag: 'Coğrafi Keşifler'
        },
        {
          id: 'sos-fc-18',
          front: 'Sanayi İnkılabı hangi ülkede, hangi icatla başladı ve hangi kavramı doğurdu?',
          back: 'İNGİLTERE\'de, James Watt\'ın buhar makinesiyle başladı; ham madde ve pazar yarışıyla SÖMÜRGECİLİK doğdu!',
          tag: 'Sanayi İnkılabı'
        },
        {
          id: 'sos-fc-19',
          front: '1789 Fransız İhtilali\'nin çok uluslu imparatorlukları parçalayan en güçlü fikri hangisidir?',
          back: 'MİLLİYETÇİLİK akımı ("Her millete bir devlet").',
          tag: 'Fransız İhtilali'
        },
        {
          id: 'sos-fc-20',
          front: 'Rönesans nerede başladı ve hangi düşünce yapısını yıktı?',
          back: 'İTALYA\'da başladı; kilisenin sorgulanamaz kabul edilen SKOLASTİK DÜŞÜNCESİNİ yıktı.',
          tag: 'Rönesans'
        }
      ]
    },
    {
      id: 'sos-osmanli-yenilikler',
      unitNumber: 3,
      unitTitle: '3. Öğrenme Alanı: Ortak Mirasımız',
      title: 'Değişen Dünya Karşısında Osmanlı Yenilikleri (Islahatlar)',
      emoji: '📜',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        'SB.7.3.2: Değişen dünya dengeleri karşısında Osmanlı Devleti\'nin uyguladığı yenilikleri neden ve sonuçlarıyla yorumlayabilme.',
      summaryPoints: [
        'Lale Devri (1718–1730 — III. Ahmet & Nevşehirli Damat İbrahim Paşa): Osmanlı ilk kez Batı\'nın teknik ve kültürel üstünlüğünü kabul etti. DİKKAT: Lale Devri\'nde ASKERÎ ISLAHAT YOKTUR! Yenilikler: İlk Türk matbaası (İbrahim Müteferrika & Sait Efendi, 1727 — ilk eser Vankulu Lügati), Avrupa\'ya ilk geçici elçilikler (Paris — Yirmisekiz Çelebi Mehmet), ilk itfaiye örgütü (Tulumbacılar Ocağı), çiçek aşısı ve Yalova kâğıt fabrikası. (Patrona Halil İsyanı ile bitti.)',
        'III. Selim Dönemi (Nizam-ı Cedit): İlk kez planlı ve köklü askerî yenilikler yapıldı. Batı tarzı "Nizam-ı Cedit" ordusu ve onu finanse eden "İrad-ı Cedit" hazinesi kuruldu; Avrupa\'ya ilk DAİMÎ (sürekli) elçilikler (Londra — Yusuf Agâh Efendi) açıldı; yerli malı kullanımı teşvik edildi.',
        'II. Mahmut Dönemi (Büyük Yenilikçi!): 1826\'da bozulan Yeniçeri Ocağı\'nı kaldırdı (Vak\'a-i Hayriye = Hayırlı Olay!) ve yerine "Asâkir-i Mansûre-i Muhammediye" ordusunu kurdu. Divan-ı Hümayun kaldırılıp Nazırlıklar (Bakanlıklar) oluşturuldu; muhtarlıklar, Posta Teşkilatı, ilk nüfus sayımı, ilk resmî gazete (Takvim-i Vekayi, 1831) kuruldu; İstanbul\'da ilköğretim zorunlu yapıldı ve Avrupa\'ya öğrenci gönderildi.',
        'Tanzimat (1839) ve Islahat (1856) Fermanları (Abdülmecit): Avrupalı devletlerin iç işlerine karışmasını önlemek ve dağılmayı durdurmak için ilan edildi. Tanzimat Fermanı ile din-dil-ırk ayrımı olmadan herkesin can, mal, namus güvenliği KANUN güvencesine alındı (Hukuk üstünlüğü!). Islahat Fermanı ile gayrimüslimlere geniş eşitlik hakları verildi.',
        'I. Meşrutiyet (1876 — II. Abdülhamit): Türk tarihinin ilk anayasası KANUN-I ESASİ ilan edildi ve Mebusan Meclisi açıldı; böylece halk ilk kez padişahın yanında kısıtlı da olsa yönetime katıldı!',
        '19. Yüzyıl Sosyal ve Ekonomik Kurumları: Çiftçiye kredi için ZİRAAT BANKASI (1888 — temeli Mithat Paşa\'nın Memleket Sandıkları), Boğaziçi ulaşımı için ŞİRKET-İ HAYRİYE, haberleşmede TELGRAF (1855), ulaşımda DEMİRYOLLARI (ilk hat İzmir–Aydın), insani yardımda HİLAL-İ AHMER (1868 — Türk Kızılay\'ı) ve yetim çocukların eğitimi için DARÜŞŞAFAKA (1863) kuruldu.'
      ],
      keyTerms: [
        {
          term: 'Islahat',
          definition: 'Devlet kurumlarında aksayan yönleri düzeltmek ve çağa ayak uydurmak için yapılan yenilik ve iyileştirme çalışmalarıdır.'
        },
        {
          term: 'Vak\'a-i Hayriye (1826)',
          definition: 'II. Mahmut\'un yeniliklerin önünde engel hâline gelen Yeniçeri Ocağı\'nı kaldırması olayıdır ("Hayırlı Olay").'
        },
        {
          term: 'Takvim-i Vekayi (1831)',
          definition: 'II. Mahmut döneminde devlet haberlerini ve yapılan yenilikleri halka duyurmak için çıkarılan ilk Osmanlı resmî gazetesidir.'
        },
        {
          term: 'Tanzimat Fermanı (1839)',
          definition: 'Padişahın kendi yetkilerinin üstünde kanun gücünü tanıdığı, tüm tebaaya can-mal güvenliği ve eşit vergi sözü verdiği hukuki belgedir.'
        },
        {
          term: 'Kanun-ı Esasi (1876)',
          definition: 'Osmanlı Devleti\'nin ve Türk tarihinin ilk anayasasıdır; I. Meşrutiyet ile birlikte yürürlüğe girmiştir.'
        }
      ],
      examTips: [
        'HOCANIN FAVORİ TUZAĞI #1: "Lale Devri\'nde hangi alanda ıslahat YAPILMAMIŞTIR?" -> ASKERÎ alanda yapılmamıştır! (Tulumbacılar asker değil, itfaiyedir!)',
        'HOCANIN FAVORİ TUZAĞI #2: Geçici elçilikler = LALE DEVRİ (Paris); Daimî (sürekli) elçilikler = III. SELİM (Londra)!',
        'Kurum–Alan Eşleştirmesi Çok Çıkar: Ziraat Bankası (Tarım/Ekonomi), Şirket-i Hayriye & Demiryolu (Ulaşım), Telgraf & Posta (Haberleşme), Takvim-i Vekayi (Basın/İletişim), Hilal-i Ahmer (Sağlık/Yardım)!'
      ],
      workedExamples: [
        {
          question: 'Lale Devri\'nde kurulan ilk Türk matbaasının Osmanlı kültür ve eğitim hayatına sağladığı faydalardan iki tanesini yazınız.',
          solution:
            '1) Kitapların çok daha hızlı ve ucuza çoğaltılmasıyla bilgiye erişim kolaylaşmış, okuryazarlık ve kültürel gelişim hızlanmıştır.\n2) Bilimsel, tarihî ve coğrafi eserlerin daha geniş kitlelere ulaşması sağlanmıştır (Not: Hattatların işsiz kalmaması için başlangıçta dinî eserler basılmamıştır).',
          tip: 'Matbaa sorusunda "kitap ucuzladı + hızlı çoğaldı + kültürel düzey arttı" üçlüsünü mutlaka yaz!'
        },
        {
          question: 'II. Mahmut\'un 1826\'da Yeniçeri Ocağı\'nı kaldırması (Vak\'a-i Hayriye) neden Osmanlı yenileşme tarihinin dönüm noktası sayılır?',
          solution:
            'Yeniçeriler zamanla askerî disiplinlerini kaybetmiş ve çıkarları bozulmasın diye yapılan hemen her ıslahata isyan ederek engel olmuşlardır. Yeniçeri Ocağı\'nın kaldırılmasıyla yeniliklerin önündeki en büyük engel kalkmış, padişahın merkezi otoritesi güçlenmiş ve modern ordu ile kurumların kurulması hızlanmıştır.',
          tip: '"Yeniliklerin önündeki en büyük engel kalktı + merkezi otorite güçlendi" cümlesi tam puan anahtarıdır!'
        }
      ],
      flashcards: [
        {
          id: 'sos-fc-21',
          front: 'Lale Devri\'nde (1718–1730) HANGİ alanda ıslahat yapılmamıştır?',
          back: 'ASKERÎ alanda ıslahat yapılmamıştır! Yenilikler kültür, sanat, sağlık (çiçek aşısı) ve diplomasidedir.',
          tag: 'Sınav Tuzağı'
        },
        {
          id: 'sos-fc-22',
          front: 'Osmanlı\'nın ilk resmî gazetesinin adı nedir ve hangi padişah döneminde çıkarılmıştır?',
          back: 'TAKVİM-İ VEKAYİ (1831) — II. Mahmut döneminde!',
          tag: 'II. Mahmut'
        },
        {
          id: 'sos-fc-23',
          front: 'Çiftçiye uygun kredi sağlamak için Mithat Paşa\'nın Memleket Sandıkları temelinde 1888\'de kurulan banka hangisidir?',
          back: 'ZİRAAT BANKASI!',
          tag: '19. yy Kurumları'
        },
        {
          id: 'sos-fc-24',
          front: 'Türk tarihinin ilk anayasasının adı nedir ve kaç yılında ilan edilmiştir?',
          back: 'KANUN-I ESASİ (1876 — I. Meşrutiyet)!',
          tag: 'Demokratikleşme'
        }
      ]
    }
  ],
  practiceQuestions: [
    {
      id: 'sos-pq-01',
      topicId: 'sos-iletisim-haklar',
      type: 'mcq',
      difficulty: 'kolay',
      prompt: 'Aşağıdaki cümlelerden hangisi etkili iletişimi güçlendiren "Ben Dili"ne örnek olarak gösterilebilir?',
      options: [
        'Odanı hiç toplamıyorsun, bu kadar dağınık olunmaz!',
        'Sınav sonucunu görünce çok üzüldüm, birlikte çalışma planı yapalım mı?',
        'Her zaman geç kalıyorsun, arkadaşlarına hiç değer vermiyorsun.',
        'Sana kaç kere söyledim, bilgisayarın başından hemen kalk!'
      ],
      correctIndex: 1,
      hint: 'Suçlayıcı ifadeleri ele; kendi duygusunu söyleyip yapıcı çözüm sunan seçeneği bul.',
      explanation:
        'B seçeneğinde karşı taraf suçlanmamış, konuşan kişi kendi duygusunu ("çok üzüldüm") paylaşmış ve çözüm önermiştir -> Ben Dili! Diğer üçü suçlayıcı Sen Dilidir.'
    },
    {
      id: 'sos-pq-02',
      topicId: 'sos-iletisim-haklar',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt: 'Bir gazete veya internet sitesinde hakkında gerçeğe aykırı haber yayımlanan kişinin, bu yanlışın düzeltilmesini ve cevabının yayımlanmasını isteme hakkına ____ hakkı denir.',
      acceptedAnswers: ['tekzip', 'düzeltme ve cevap', 'tekzip hakkı'],
      blankPlaceholder: 'Hakkın adını yaz...',
      hint: '"T" harfi ile başlayan hukuki kavramı hatırla!',
      explanation:
        'Basın-yayın organlarında çıkan yanlış haberlerin düzeltilmesini talep etme yasal hakkına TEKZİP (düzeltme ve cevap) hakkı denir.'
    },
    {
      id: 'sos-pq-03',
      topicId: 'sos-firsat-esitligi-milli-birlik',
      type: 'mcq',
      difficulty: 'kolay',
      prompt: 'Aşağıdakilerden hangisi özel gereksinimli bireyler için toplumda FIRSAT EŞİTLİĞİNİ artırmaya yönelik bir uygulama DEĞİLDİR?',
      options: [
        'Kaldırımlara görme engelliler için hissedilebilir sarı yürüme yüzeyleri yapmak',
        'Kamu binalarına tekerlekli sandalye rampaları ve asansörler yerleştirmek',
        'Televizyon haberlerinde işaret dili tercümanı ve altyazı kullanmak',
        'Özel gereksinimli öğrencilerin spor ve sanat kulüplerine katılımını kısıtlamak'
      ],
      correctIndex: 3,
      hint: 'Fırsat eşitliği tüm bireylerin sosyal hayata eşit katılımını destekler, kısıtlamaz!',
      explanation:
        'Özel gereksinimli bireylerin spor ve sanat kulüplerine katılımını kısıtlamak fırsat eşitliğine aykırıdır; tam tersine kapsayıcı erişim sağlanmalıdır.'
    },
    {
      id: 'sos-pq-04',
      topicId: 'sos-firsat-esitligi-milli-birlik',
      type: 'true_false',
      difficulty: 'kolay',
      prompt: 'Türk toplumunun afetlerde ve millî meselelerde hızlıca dayanışma ve yardım seferberliği başlatması, millî birlik ve beraberlik bilincinin güçlü olduğunu gösterir.',
      correctBool: true,
      hint: 'SB.7.1.3 kazanımını ve tarihten günümüze dayanışma örneklerimizi düşün.',
      explanation:
        'DOĞRU! Millî Mücadele\'den büyük deprem seferberliklerine kadar Türk toplumu millî meselelerde kenetlenerek güçlü bir dayanışma örneği sergiler.'
    },
    {
      id: 'sos-pq-05',
      topicId: 'sos-kuresellesme-turkiye',
      type: 'mcq',
      difficulty: 'orta',
      prompt: 'Küreselleşmenin etkisiyle gençler arasında geleneksel oyunların unutulması, günlük konuşmada yabancı sözcüklerin aşırı kullanılması ve tek tip tüketim alışkanlıklarının yayılması aşağıdaki kavramlardan hangisiyle açıklanır?',
      options: [
        'Kültürel yozlaşma',
        'İskân politikası',
        'Bilimsel iş birliği',
        'Fırsat eşitliği'
      ],
      correctIndex: 0,
      hint: 'Yerel kültür unsurlarının zayıflayıp özünden uzaklaşmasına ne denir?',
      explanation:
        'Küreselleşmenin yerel dil, gelenek ve yaşam biçimlerini aşındırarak tekdüzeleştirmesi KÜLTÜREL YOZLAŞMA olarak adlandırılır.'
    },
    {
      id: 'sos-pq-06',
      topicId: 'sos-kuresellesme-turkiye',
      type: 'matching',
      difficulty: 'orta',
      prompt: 'Türkiye\'nin bölgesel ve küresel sorunların çözümünde öncü rol oynayan kurum ve girişimlerini görevleriyle eşleştiriniz.',
      pairs: [
        { left: 'TİKA', right: 'Dost ülkelerde kalkınma, okul, su kuyusu ve tarihi eser restorasyonu yapar' },
        { left: 'AFAD', right: 'Deprem, sel gibi afetlerde arama-kurtarma ve acil durum yönetimini yürütür' },
        { left: 'Türk Kızılay', right: 'Afet ve kriz bölgelerine gıda, barınma, kan ve insani yardım ulaştırır' },
        { left: 'Sıfır Atık Projesi', right: 'Atıkların azaltılması ve geri dönüşüm için BM destekli çevre hareketidir' }
      ],
      hint: '"T-A-K" kodlamasını hatırla: TİKA (kalkınma), AFAD (afet), Kızılay (insani yardım)!',
      explanation:
        'TİKA kalkınma ve restorasyon, AFAD afet arama-kurtarma, Türk Kızılay insani yardım ve kan hizmetleri, Sıfır Atık ise geri dönüşüm ve çevre projesidir.'
    },
    {
      id: 'sos-pq-07',
      topicId: 'sos-kuresellesme-turkiye',
      type: 'true_false',
      difficulty: 'kolay',
      prompt: 'İklim değişikliği, kuraklık ve zorunlu göç gibi küresel sorunlar her ülkenin yalnızca kendi sınırları içinde tek başına çözebileceği yerel problemlerdir.',
      correctBool: false,
      hint: 'Atmosferin ve iklimin ülke sınırı var mıdır?',
      explanation:
        'YANLIŞ! İklim değişikliği, çevre kirliliği ve göç gibi sorunlar tüm dünyayı etkilediği için uluslararası iş birliği (Paris İklim Anlaşması vb.) ve ortak çözüm gerektirir.'
    },
    {
      id: 'sos-pq-08',
      topicId: 'sos-osmanli-cihan-devleti',
      type: 'mcq',
      difficulty: 'orta',
      prompt: 'Osmanlı Devleti\'nin Rumeli\'de fethettiği topraklara Anadolu\'daki göçebe Türkmen aileleri yerleştirmesinin temel amaçları arasında aşağıdakilerden hangisi YER ALMAZ?',
      options: [
        'Fethedilen toprakların Türkleşip İslamlaşmasını ve kalıcı olmasını sağlamak',
        'Göçebe aşiretleri yerleşik hayata geçirip tarımsal üretimi artırmak',
        'Balkanlar\'daki yerli halkın din ve dilini zorla değiştirmek',
        'Fethedilen bölgelerde güvenliği ve devlet otoritesini güçlendirmek'
      ],
      correctIndex: 2,
      hint: 'Osmanlı\'nın İSTİMALET (hoşgörü) politikasını unutma! Zorla din değiştirme var mıydı?',
      explanation:
        'Osmanlı Devleti istimalet (hoşgörü) politikası gereği hiçbir zaman gayrimüslimlerin dinini ve dilini zorla değiştirmemiştir; tam tersine inanç özgürlüğü tanımıştır.'
    },
    {
      id: 'sos-pq-09',
      topicId: 'sos-osmanli-cihan-devleti',
      type: 'mcq',
      difficulty: 'orta',
      prompt: 'Osmanlı Devleti\'nde uygulanan Tımar Sistemi sayesinde hazineden para harcanmadan kalabalık bir atlı ordu yetiştirilmiş, aynı zamanda çiftçinin toprağı boş bırakması önlenerek tarımda süreklilik sağlanmıştır.\nBuna göre Tımar Sistemi\'nin hangi iki alana doğrudan katkı sağladığı söylenebilir?',
      options: [
        'Askerî ve Ekonomik',
        'Mimari ve Sanatsal',
        'Denizcilik ve Basın',
        'Eğitim ve Dış Politika'
      ],
      correctIndex: 0,
      hint: '"Atlı ordu" hangi alan, "tarımda süreklilik ve hazine" hangi alandır?',
      explanation:
        'Tımarlı Sipahi ordusunun yetiştirilmesi ASKERÎ alana, tarımsal üretimin sürekliliği ve hazine yükünün azalması ise EKONOMİK alana doğrudan katkı sağlamıştır.'
    },
    {
      id: 'sos-pq-10',
      topicId: 'sos-osmanli-cihan-devleti',
      type: 'matching',
      difficulty: 'orta',
      prompt: 'Osmanlı Devleti\'nin yönetim organı Divan-ı Hümayun üyelerini görev alanlarıyla eşleştiriniz.',
      pairs: [
        { left: 'Sadrazam', right: 'Padişahın mutlak vekili olup Fatih döneminden itibaren Divan\'a başkanlık eder' },
        { left: 'Defterdar', right: 'Devletin bütçe, vergi ve maliye (gelir-gider) işlerini yürütür' },
        { left: 'Kazasker', right: 'Kadı ve müderris atamaları yaparak adalet ve eğitim işlerine bakar' },
        { left: 'Nişancı', right: 'Padişahın tuğrasını çeker ve fethedilen toprakların kayıtlarını tutar' }
      ],
      hint: 'Defter -> Maliye, Kadı/Kazasker -> Adalet, Nişan/Tuğra -> Yazışma!',
      explanation:
        'Sadrazam padişah vekili, Defterdar maliye sorumlusu, Kazasker adalet-eğitim başı, Nişancı ise tuğra ve tapu-tahrir kayıt görevlisidir.'
    },
    {
      id: 'sos-pq-11',
      topicId: 'sos-osmanli-cihan-devleti',
      type: 'mcq',
      difficulty: 'zor',
      prompt: '29 Mayıs 1453\'te İstanbul\'un Fethi\'nin sonuçlarından hangisi yalnızca Türk tarihini değil, doğrudan DÜNYA TARİHİNİ etkileyen bir gelişmedir?',
      options: [
        'Osmanlı Devleti\'nin Anadolu ve Rumeli toprak bütünlüğünün sağlanması',
        'İstanbul\'un Osmanlı Devleti\'nin yeni başkenti yapılması',
        'Büyük topların surları yıkabileceğinin görülmesiyle Avrupa\'da feodalitenin zayıflamaya başlaması',
        'II. Mehmet\'e "Fatih" unvanının verilmesi'
      ],
      correctIndex: 2,
      hint: 'Avrupa\'daki siyasi düzeni (derebeylik/feodalite) ve çağ değişimini etkileyen seçeneğe bak!',
      explanation:
        'Şahi toplarının kalın kale surlarını yıkması Avrupa\'da derebeylik (feodalite) sistemini sarsmış, ayrıca Orta Çağ kapanıp Yeni Çağ başlamış ve Rönesans hızlanmıştır. Diğer seçenekler Türk tarihi açısından sonuçlardır.'
    },
    {
      id: 'sos-pq-12',
      topicId: 'sos-osmanli-cihan-devleti',
      type: 'fill_blank',
      difficulty: 'kolay',
      prompt: 'Osmanlı Devleti\'nin fethettiği bölgelerdeki gayrimüslim halka din, dil ve inanç özgürlüğü tanıyarak onların gönlünü kazanmayı amaçladığı hoşgörü politikasına ____ politikası denir.',
      acceptedAnswers: ['istimalet', 'istimâlet', 'istimalet politikası'],
      blankPlaceholder: 'Politikanın adını yaz...',
      hint: '"İskân" yerleştirme idi; hoşgörü ve gönül kazanma politikası da "İ" ile başlar!',
      explanation:
        'Osmanlı\'nın fethettiği yerlerde adalet ve hoşgörüyle halkın gönlünü kazanma siyasetine İSTİMALET politikası denir.'
    },
    {
      id: 'sos-pq-13',
      topicId: 'sos-avrupa-gelismeler',
      type: 'mcq',
      difficulty: 'orta',
      prompt: 'Avrupa\'da 15. ve 16. yüzyıllarda gerçekleşen Coğrafi Keşifler\'in Osmanlı Devleti üzerindeki EN ÖNEMLİ ekonomik sonucu aşağıdakilerden hangisidir?',
      options: [
        'Osmanlı sınırlarında azınlık isyanlarının başlaması',
        'İpek ve Baharat yollarının önem kaybetmesiyle Osmanlı gümrük gelirlerinin azalması',
        'Osmanlı\'da ilk kez anayasal yönetime geçilmesi',
        'Balkanlar\'daki Hristiyan halkın Reform hareketlerine katılması'
      ],
      correctIndex: 1,
      hint: 'Ümit Burnu\'nun bulunmasıyla Avrupalı tüccarlar Hindistan\'a hangi yeni yoldan ulaşmaya başladı?',
      explanation:
        'Ümit Burnu\'nun keşfiyle ticaret Akdeniz\'den Atlas Okyanusu\'na kaymış; Osmanlı kontrolündeki İpek ve Baharat yolları eski önemini yitirince gümrük gelirleri ciddi biçimde düşmüştür.'
    },
    {
      id: 'sos-pq-14',
      topicId: 'sos-avrupa-gelismeler',
      type: 'mcq',
      difficulty: 'orta',
      prompt: '18. yüzyılda İngiltere\'de buhar gücünün makinelere uygulanmasıyla başlayan Sanayi İnkılabı, aşağıdaki sonuçlardan hangisine yol açmıştır?',
      options: [
        'El tezgâhlarının önem kazanıp fabrikaların kapanmasına',
        'Ham madde ve pazar arayışının artarak sömürgeciliğin hızlanmasına',
        'Katolik Kilisesi\'nin Avrupa\'da skolastik düşünceyi güçlendirmesine',
        'Osmanlı lonca teşkilatının dünya ticaretine hâkim olmasına'
      ],
      correctIndex: 1,
      hint: 'Fabrikalarda seri üretim yapabilmek için çok miktarda neye ihtiyaç duyulur?',
      explanation:
        'Seri üretim yapan fabrikalar için ucuz ham madde ve üretilen malları satacak pazar arayışı büyümüş, bu durum Avrupa devletleri arasında SÖMÜRGECİLİK yarışını başlatmıştır.'
    },
    {
      id: 'sos-pq-15',
      topicId: 'sos-avrupa-gelismeler',
      type: 'true_false',
      difficulty: 'zor',
      prompt: '1789 Fransız İhtilali\'nin yaydığı milliyetçilik akımı, çok uluslu bir imparatorluk olan Osmanlı Devleti\'nin siyasi bütünlüğünü olumsuz etkilemiştir.',
      correctBool: true,
      hint: 'Osmanlı sınırları içinde yaşayan farklı milletler "her millete bir devlet" fikrinden nasıl etkilendi?',
      explanation:
        'DOĞRU! Çok uluslu yapıdaki Osmanlı Devleti\'nde milliyetçilik akımının etkisiyle özellikle Balkanlar\'da bağımsızlık amaçlı azınlık isyanları çıkmıştır.'
    },
    {
      id: 'sos-pq-16',
      topicId: 'sos-osmanli-yenilikler',
      type: 'mcq',
      difficulty: 'zor',
      prompt: 'Lale Devri (1718–1730) hakkında bilgi veren bir tarih öğrencisinin aşağıdaki cümlelerinden hangisi YANLIŞTIR?',
      options: [
        'İbrahim Müteferrika ve Sait Efendi tarafından ilk Türk matbaası kurulmuştur.',
        'Avrupa\'yı yakından tanımak için Paris gibi merkezlere ilk geçici elçilikler gönderilmiştir.',
        'Avrupa tarzında Nizam-ı Cedit adlı modern bir ordu kurulmuştur.',
        'İstanbul\'da çiçek hastalığına karşı aşı uygulamaları yapılmış ve Tulumbacılar Ocağı kurulmuştur.'
      ],
      correctIndex: 2,
      hint: 'Lale Devri\'nin en meşhur sınav tuzağını hatırla: Hangi alanda ıslahat YOKTU?',
      explanation:
        'C seçeneği YANLIŞTIR! Lale Devri\'nde ASKERÎ ıslahat yapılmamıştır; Nizam-ı Cedit ordusu daha sonra III. Selim döneminde kurulmuştur!'
    },
    {
      id: 'sos-pq-17',
      topicId: 'sos-osmanli-yenilikler',
      type: 'mcq',
      difficulty: 'orta',
      prompt: 'II. Mahmut döneminde Yeniçeri Ocağı\'nın kaldırılması, Divan-ı Hümayun yerine nazırlıkların (bakanlıkların) kurulması, ilk nüfus sayımının yapılması ve ilk resmî gazete olan "Takvim-i Vekayi"nin çıkarılması aşağıdakilerden hangisinin göstergesidir?',
      options: [
        'Yeniliklerin yalnızca askerî alanla sınırlı tutulduğunun',
        'Askerî, idari ve iletişim gibi pek çok alanda köklü değişimler yapıldığının',
        'Osmanlı\'nın Avrupa ile tüm kültürel ilişkilerini kestiğinin',
        'Matbaanın Osmanlı\'ya ilk kez bu dönemde geldiğinin'
      ],
      correctIndex: 1,
      hint: 'Verilen yeniliklerin hangi alanlara ait olduğuna bak: ordu, yönetim, nüfus, gazete!',
      explanation:
        'Yeniçeri Ocağı (askerî), nazırlıklar (idari/yönetim), Takvim-i Vekayi (basın/iletişim) örnekleri II. Mahmut\'un pek çok alanda kapsamlı ıslahatlar yaptığını gösterir.'
    },
    {
      id: 'sos-pq-18',
      topicId: 'sos-osmanli-yenilikler',
      type: 'fill_blank',
      difficulty: 'zor',
      prompt: 'II. Mahmut\'un 1826 yılında yeniliklerin önünde engel hâline gelen Yeniçeri Ocağı\'nı kaldırması olayı Osmanlı tarihinde ____ ("Hayırlı Olay") olarak adlandırılır.',
      acceptedAnswers: ['vaka-i hayriye', 'vak\'a-i hayriye', 'vakai hayriye'],
      blankPlaceholder: 'Tarihî olayın adını yaz...',
      hint: '"Hayırlı Olay" ifadesinin Osmanlıca karşılığı: V...-i H...',
      explanation:
        '1826\'da Yeniçeri Ocağı\'nın kaldırılmasına "Hayırlı Olay" anlamında VAK\'A-İ HAYRİYE denir.'
    },
    {
      id: 'sos-pq-19',
      topicId: 'sos-osmanli-yenilikler',
      type: 'matching',
      difficulty: 'zor',
      prompt: '19. yüzyılda Osmanlı Devleti\'nde kurulan yenilik kurumlarını hizmet verdikleri alanlarla eşleştiriniz.',
      pairs: [
        { left: 'Ziraat Bankası', right: 'Tarım ve Ekonomi (çiftçiye kredi desteği)' },
        { left: 'Şirket-i Hayriye', right: 'Ulaşım (Boğaziçi\'nde yolcu vapuru işletmeciliği)' },
        { left: 'Takvim-i Vekayi', right: 'Basın ve İletişim (ilk Osmanlı resmî gazetesi)' },
        { left: 'Hilal-i Ahmer', right: 'Sağlık ve İnsani Yardım (Türk Kızılay\'ın temeli)' }
      ],
      hint: 'Ziraat -> tarım, Şirket-i Hayriye -> vapur/ulaşım, Takvim -> gazete, Hilal -> Kızılay!',
      explanation:
        'Ziraat Bankası tarım-ekonomi, Şirket-i Hayriye deniz ulaşımı, Takvim-i Vekayi basın-iletişim, Hilal-i Ahmer ise sağlık ve insani yardım kurumudur.'
    },
    {
      id: 'sos-pq-20',
      topicId: 'sos-osmanli-yenilikler',
      type: 'true_false',
      difficulty: 'orta',
      prompt: '1876 yılında ilan edilen Kanun-ı Esasi, Türk tarihinin ilk anayasasıdır ve Mebusan Meclisi\'nin açılmasıyla halk ilk kez yönetime kısmen katılmıştır.',
      correctBool: true,
      hint: 'I. Meşrutiyet döneminin temel özelliğini hatırla!',
      explanation:
        'DOĞRU! 1876\'da II. Abdülhamit döneminde ilan edilen Kanun-ı Esasi Türk tarihinin ilk anayasasıdır; meclisin açılmasıyla meşruti yönetime geçilmiştir.'
    }
  ],
  examScenarios: [
    {
      id: 'sos-meb-senaryo-1',
      title: 'MEB Senaryo 1 - Açık Uçlu & Klasik Yazılı',
      subtitle: '2026–2027 Türkiye Yüzyılı Maarif Modeli Resmi Dağılımına Uygun',
      durationMinutes: 40,
      difficulty: 'Standart MEB',
      scenarioNote:
        'MEB 2026–2027 7. Sınıf Sosyal Bilgiler 1. Dönem 2. Yazılı resmi senaryo tablosuna birebir uyumlu: SB.7.1.2 (1 soru), SB.7.2.1 (1 soru), SB.7.2.2 (2 soru), SB.7.3.1 (2 soru), SB.7.3.2 (2 soru). Tamamı açık uçlu, toplam 100 puan!',
      questions: [
        {
          id: 'sos-s1-q1',
          number: 1,
          points: 10,
          kazanim: 'SB.7.1.2 – Özel gereksinimli bireyler için fırsat eşitliğini sürdürmeye yönelik fikir üretebilme',
          format: 'open_ended',
          prompt:
            'Yaşadığınız mahallede veya okulunuzda özel gereksinimli bireylerin günlük yaşama eşit koşullarda katılabilmesi için uygulanabilecek İKİ somut erişilebilirlik çözümü öneriniz.',
          modelAnswer:
            '1) Okul ve kamu binalarının girişlerine uygun eğimli tekerlekli sandalye rampaları ve asansörler yapılması.\n2) Görme engelliler için kaldırımlara hissedilebilir yürüme yüzeyleri ve sesli trafik ışıkları konulması; kütüphanelere sesli kitap/Braille kaynaklar eklenmesi. (İşitme engelliler için işaret dili desteği de kabul edilir.)',
          rubricItems: [
            { label: 'Birinci somut ve uygulanabilir fırsat eşitliği/erişilebilirlik fikrini doğru yazdı', points: 5 },
            { label: 'İkinci somut ve uygulanabilir fırsat eşitliği/erişilebilirlik fikrini doğru yazdı', points: 5 }
          ],
          hint: 'Görme, işitme veya bedensel engelli bireylerin hayatını kolaylaştıran iki somut düzenleme yaz.'
        },
        {
          id: 'sos-s1-q2',
          number: 2,
          points: 10,
          kazanim: 'SB.7.2.1 – Küreselleşmenin insan ve toplum hayatında meydana getirdiği değişimi yorumlayabilme',
          format: 'open_ended',
          prompt:
            'Küreselleşme süreci iletişim ve ulaşım sayesinde dünyayı birbirine yakınlaştırmıştır. Küreselleşmenin insan ve toplum hayatına bir OLUMLU ve bir OLUMSUZ etkisini kendi cümlelerinizle yorumlayınız.',
          modelAnswer:
            '• Olumlu Etki: Bilgiye, bilimsel gelişmelere ve farklı kültürlere internet ve hızlı ulaşım sayesinde kısa sürede erişilebilir; uluslararası ticaret ve iş birliği kolaylaşır.\n• Olumsuz Etki: Yabancı dillerin ve popüler tüketim kültürünün yayılmasıyla yerel gelenekler ve dil aşınarak kültürel yozlaşma meydana gelebilir.',
          rubricItems: [
            { label: 'Küreselleşmenin bir olumlu etkisini doğru yorumladı', points: 5 },
            { label: 'Küreselleşmenin bir olumsuz etkisini (örn. kültürel yozlaşma) doğru yorumladı', points: 5 }
          ],
          hint: 'Bilgiye hızlı erişim (olumlu) ve yerel kültürlerin/dilin zayıflaması (olumsuz) ikilisini kullanabilirsin.'
        },
        {
          id: 'sos-s1-q3',
          number: 3,
          points: 15,
          kazanim: 'SB.7.2.2 – Bölgesel ve küresel sorunların çözümünde ülkemizin rolünü özetleyebilme',
          format: 'open_ended',
          prompt:
            'Türkiye, dünyada meydana gelen doğal afetler, yoksulluk ve insani krizler karşısında aktif yardım çalışmaları yürütmektedir.\n1) Bu alanda görev yapan Türk kuruluşlarından İKİSİNİ yazınız.\n2) Türkiye\'nin bu insani yardım ve arabuluculuk faaliyetlerinin uluslararası alandaki saygınlığına katkısını bir cümleyle açıklayınız.',
          modelAnswer:
            '1) AFAD, Türk Kızılay, TİKA (herhangi ikisi tam puandır).\n2) Türkiye\'nin mağdur coğrafyalara ayrım yapmadan yardım ulaştırması ve barış diplomasisi yürütmesi, ülkemizin uluslararası alandaki saygınlığını, güvenilirliğini ve diplomatik gücünü artırır; küresel barışa katkı sağlar.',
          rubricItems: [
            { label: 'İlgili birinci Türk kuruluşunu (AFAD / TİKA / Türk Kızılay) doğru yazdı', points: 5 },
            { label: 'İlgili ikinci Türk kuruluşunu doğru yazdı', points: 5 },
            { label: 'Faaliyetlerin Türkiye\'nin uluslararası saygınlığına ve küresel barışa katkısını doğru açıkladı', points: 5 }
          ],
          hint: '"T-A-K" kodlamasını hatırla: TİKA, AFAD, Kızılay!'
        },
        {
          id: 'sos-s1-q4',
          number: 4,
          points: 10,
          kazanim: 'SB.7.2.2 – Bölgesel ve küresel sorunların çözümünde ülkemizin rolünü özetleyebilme',
          format: 'open_ended',
          prompt:
            'Küresel iklim değişikliği ve çevre kirliliğiyle mücadelede Türkiye\'nin üstlendiği sorumluluklara ve yürüttüğü projelere İKİ örnek vererek açıklayınız.',
          modelAnswer:
            '1) Paris İklim Anlaşması\'na taraf olarak karbon salınımını azaltma ve yenilenebilir enerjiyi yaygınlaştırma konusunda uluslararası iş birliğine katılması.\n2) İsrafı önlemek ve geri dönüşümü yaygınlaştırmak amacıyla başlatılan ve BM tarafından küresel girişime dönüştürülen "Sıfır Atık Projesi"ne öncülük etmesi.',
          rubricItems: [
            { label: 'Uluslararası iklim iş birliği (Paris İklim Anlaşması / yenilenebilir enerji) örneğini açıkladı', points: 5 },
            { label: 'Sıfır Atık Projesi (veya ağaçlandırma/geri dönüşüm hamlesi) örneğini doğru açıkladı', points: 5 }
          ],
          hint: 'BM destekli geri dönüşüm projesi ile iklim anlaşmasını hatırla!'
        },
        {
          id: 'sos-s1-q5',
          number: 5,
          points: 15,
          kazanim: 'SB.7.3.1 – Osmanlı Devleti\'nin cihan devleti hâline gelmesini sağlayan politikaları sorgulayabilme',
          format: 'open_ended',
          prompt:
            'Osmanlı Devleti\'nin Rumeli ve Balkanlar\'da yüzyıllarca kalıcı olmasını sağlayan "İskân Politikası" ile "İstimalet Politikası"nın anlamlarını ve devlete sağladıkları katkıları ayrı ayrı açıklayınız.',
          modelAnswer:
            '• İskân Politikası: Anadolu\'daki göçebe Türkmen ailelerin Rumeli\'de fethedilen topraklara yerleştirilmesidir. Bölgenin Türkleşip İslamlaşmasını, kalıcı hâkimiyeti, tarımsal üretimi ve güvenliği sağlamıştır.\n• İstimalet Politikası: Fethedilen yerlerdeki gayrimüslim halka din, dil ve inanç özgürlüğü ile adaletli yönetim sunulmasıdır. Halkın gönlünü kazanarak ayaklanmaları önlemiş ve Osmanlı egemenliğini sağlamlaştırmıştır.',
          rubricItems: [
            { label: 'İskân politikasının anlamını ve kalıcılık/üretim/güvenlik katkısını doğru açıkladı', points: 8 },
            { label: 'İstimalet (hoşgörü) politikasının anlamını ve gönül kazanma katkısını doğru açıkladı', points: 7 }
          ],
          hint: 'İskân = yerleştirme; İstimalet = hoşgörü ve gönül kazanma!'
        },
        {
          id: 'sos-s1-q6',
          number: 6,
          points: 15,
          kazanim: 'SB.7.3.1 – Osmanlı Devleti\'nin cihan devleti hâline gelmesini sağlayan politikaları sorgulayabilme',
          format: 'open_ended',
          prompt:
            'Osmanlı Devleti\'nin büyümesinde önemli rol oynayan "Tımar Sistemi"nin devlete TARIM, ORDU ve GÜVENLİK alanlarında sağladığı faydaları birer cümleyle yazınız.',
          modelAnswer:
            '• Tarım: Toprakların boş kalması engellenerek tarımsal üretimde süreklilik sağlanmıştır.\n• Ordu: Devlet hazinesinden para çıkmadan "Tımarlı Sipahi" adı verilen güçlü ve kalabalık bir atlı ordu yetiştirilmiştir.\n• Güvenlik: Tımar sahipleri bulundukları bölgelerde (taşrada) asayişi ve devlet otoritesini korumuştur.',
          rubricItems: [
            { label: 'Tarımsal üretimde süreklilik sağladığını doğru açıkladı', points: 5 },
            { label: 'Hazineden para çıkmadan Tımarlı Sipahi ordusu yetiştirildiğini yazdı', points: 5 },
            { label: 'Taşrada asayiş ve güvenliğin korunduğunu belirtti', points: 5 }
          ],
          hint: 'Her bir başlık (tarım, ordu, güvenlik) için ayrı madde yazarak 5\'er puanı topla!'
        },
        {
          id: 'sos-s1-q7',
          number: 7,
          points: 15,
          kazanim: 'SB.7.3.2 – Değişen dünya dengeleri karşısında Avrupa\'daki gelişmelerin Osmanlı\'ya etkilerini yorumlayabilme',
          format: 'open_ended',
          prompt:
            'Avrupa\'da yaşanan aşağıdaki gelişmelerin Osmanlı Devleti üzerindeki etkilerini birer cümleyle yazınız:\n1) Coğrafi Keşifler\n2) Sanayi İnkılabı\n3) Fransız İhtilali (1789)',
          modelAnswer:
            '1) Coğrafi Keşifler: Ticaret yolları Atlas Okyanusu\'na kaydığı için Osmanlı\'nın İpek ve Baharat yollarından elde ettiği gümrük gelirleri azaldı.\n2) Sanayi İnkılabı: Ucuz Avrupa fabrika malları Osmanlı pazarlarına girince küçük el sanatları (loncalar) çöktü ve ekonomi dışa bağımlı hâle geldi.\n3) Fransız İhtilali: Yayılan milliyetçilik akımı nedeniyle çok uluslu Osmanlı Devleti\'nde azınlık isyanları başladı (aynı zamanda eşitlik/anayasa fikirleri demokratikleşme çabalarını etkiledi).',
          rubricItems: [
            { label: 'Coğrafi Keşiflerin ticaret yolları/gümrük gelirlerine etkisini doğru yazdı', points: 5 },
            { label: 'Sanayi İnkılabının loncalara ve Osmanlı pazarına etkisini doğru yazdı', points: 5 },
            { label: 'Fransız İhtilalinin milliyetçilik akımı ve azınlık isyanları etkisini doğru yazdı', points: 5 }
          ],
          hint: '1. Ticaret yolları, 2. Loncalar/açık pazar, 3. Milliyetçilik/azınlık isyanları!'
        },
        {
          id: 'sos-s1-q8',
          number: 8,
          points: 10,
          kazanim: 'SB.7.3.2 – Değişen dünya dengeleri karşısında Osmanlı Devleti\'nin uyguladığı yenilikleri yorumlayabilme',
          format: 'open_ended',
          prompt:
            'Lale Devri\'nde (1718–1730) kültür-sanat alanında yapılan yeniliklerden BİRİNİ ve II. Mahmut döneminde yönetim veya basın alanında yapılan yeniliklerden BİRİNİ yazarak amaçlarını kısaca açıklayınız.',
          modelAnswer:
            '• Lale Devri: İbrahim Müteferrika ve Sait Efendi tarafından ilk Türk matbaasının kurulması -> Kitapların daha hızlı ve ucuza basılarak kültürel gelişimin hızlanması amaçlanmıştır (geçici elçilikler, kâğıt fabrikası veya çiçek aşısı da kabul edilir).\n• II. Mahmut: Divan-ı Hümayun\'un kaldırılıp nazırlıkların (bakanlıkların) kurulması (modern ve hızlı devlet yönetimi) veya ilk resmî gazete Takvim-i Vekayi\'nin çıkarılması (yapılan yenilikleri halka duyurmak).',
          rubricItems: [
            { label: 'Lale Devri\'nden doğru bir yenilik yazıp amacını açıkladı', points: 5 },
            { label: 'II. Mahmut döneminden yönetim/basın alanında doğru bir yenilik yazıp amacını açıkladı', points: 5 }
          ],
          hint: 'Lale Devri -> ilk Türk matbaası; II. Mahmut -> Takvim-i Vekayi veya Nazırlıklar!'
        }
      ]
    },
    {
      id: 'sos-meb-senaryo-2',
      title: 'MEB Senaryo 2 - Karma & Zorlayıcı Prova',
      subtitle: 'Tüm 3 Öğrenme Alanından Seçkin Açık Uçlu, Kısa Cevap ve Test Soruları',
      durationMinutes: 40,
      difficulty: 'Zorlayıcı Prova',
      scenarioNote:
        'Birlikte Yaşamak (SB.7.1), Evimiz Dünya (SB.7.2) ve Ortak Mirasımız (SB.7.3) kazanımlarını karma formatta ölçen zorlayıcı 9 soruluk okul yazılı provası. Toplam 100 puan.',
      questions: [
        {
          id: 'sos-s2-q1',
          number: 1,
          points: 15,
          kazanim: 'SB.7.1.1 & SB.7.1.3 – Etkili iletişim (Ben Dili) ve millî meselelerde toplumsal dayanışma',
          format: 'open_ended',
          prompt:
            '1) "Hiç düzenli çalışmıyorsun, bu gidişle notların düşecek!" cümlesini etkili iletişime uygun bir BEN DİLİ cümlesine çeviriniz.\n2) Ülkemizi derinden etkileyen büyük afetlerde veya millî meselelerde Türk toplumunun sergilediği dayanışma tutumuna somut bir örnek vererek bu tutumun topluma katkısını açıklayınız.',
          modelAnswer:
            '1) Ben Dili: "Düzenli çalışma planı yapmadığını gördüğümde yazılıda zorlanmandan endişeleniyorum."\n2) Örnek ve Katkı: 6 Şubat depremlerinde (veya Millî Mücadele\'de) tüm vatandaşların el birliğiyle yardım, barınma ve gönüllü seferberliği başlatması; zorlukların hızla aşılmasını ve toplumsal birlik-kardeşlik bağlarının güçlenmesini sağlamıştır.',
          rubricItems: [
            { label: 'Suçlayıcı Sen Dilini duygu odaklı doğru bir Ben Diline çevirdi', points: 8 },
            { label: 'Millî mesele/afet dayanışmasına somut örnek verip toplumsal katkısını açıkladı', points: 7 }
          ],
          hint: 'Ben dilinde "sen" yargısı yerine "endişeleniyorum / üzülüyorum" gibi kendi duygunu yaz.'
        },
        {
          id: 'sos-s2-q2',
          number: 2,
          points: 15,
          kazanim: 'SB.7.3.2 – 19. Yüzyıl Osmanlı demokratikleşme adımları (Tanzimat ve I. Meşrutiyet)',
          format: 'open_ended',
          prompt:
            'Osmanlı Devleti\'nin 19. yüzyılda ilan ettiği TANZİMAT FERMANI (1839) ile I. MEŞRUTİYET (1876 – Kanun-ı Esasi) arasındaki en önemli farkı ve bu gelişmelerin ortak amacını açıklayınız.',
          modelAnswer:
            '• Ortak Amaç: Fransız İhtilali sonrası artan azınlık isyanlarını önlemek, Avrupalı devletlerin Osmanlı\'nın iç işlerine karışmasını engellemek ve devletin dağılmasını durdurmaktır.\n• En Önemli Fark: Tanzimat Fermanı ile padişah tüm vatandaşlara kanun önünde eşitlik ve can-mal güvenliği güvencesi vermiş (hukuk üstünlüğü); I. Meşrutiyet ile ise Türk tarihinin ilk anayasası (Kanun-ı Esasi) ilan edilerek Mebusan Meclisi açılmış ve halk ilk kez yönetime kısmen katılmıştır.',
          rubricItems: [
            { label: 'İki gelişmenin dağılmayı ve dış müdahaleyi önleme ortak amacını doğru açıkladı', points: 7 },
            { label: 'Tanzimat (hukuk üstünlüğü/eşitlik) ile I. Meşrutiyet (ilk anayasa ve meclis) farkını doğru belirtti', points: 8 }
          ],
          hint: 'Meşrutiyette ilk kez hangi iki şey (anayasa + meclis) geldiğini mutlaka vurgula!'
        },
        {
          id: 'sos-s2-q3',
          number: 3,
          points: 10,
          kazanim: 'SB.7.1.1 – Kitle iletişim araçlarında hak ve sorumluluklar',
          format: 'mcq',
          prompt: 'Bir televizyon kanalında kendi izni olmadan özel hayatına dair yanlış bilgiler yayımlanan bir vatandaşın, bu haberin düzeltilmesi için başvurduğu yasal hak aşağıdakilerden hangisidir?',
          options: [
            'Eğitim hakkı',
            'Tekzip (Düzeltme ve Cevap) hakkı',
            'Seyahat özgürlüğü',
            'Seçme ve seçilme hakkı'
          ],
          correctIndex: 1,
          modelAnswer: 'B) Tekzip (Düzeltme ve Cevap) hakkı.',
          hint: 'Basında çıkan yanlış haberin düzeltilmesini isteme hakkı!'
        },
        {
          id: 'sos-s2-q4',
          number: 4,
          points: 10,
          kazanim: 'SB.7.2.2 – Bölgesel ve küresel sorunların çözümünde Türkiye\'nin kurumları',
          format: 'mcq',
          prompt: 'Orta Asya, Balkanlar ve Afrika\'daki pek çok ülkede okul ve hastane inşa eden, temiz su kuyuları açan ve ortak tarihî miras eserlerini restore eden Türk kamu kuruluşu aşağıdakilerden hangisidir?',
          options: [
            'RTÜK',
            'TÜİK',
            'TİKA',
            'TDK'
          ],
          correctIndex: 2,
          modelAnswer: 'C) TİKA (Türk İşbirliği ve Koordinasyon Ajansı).',
          hint: 'Açılımı "Türk İşbirliği ve Koordinasyon Ajansı" olan kuruluş!'
        },
        {
          id: 'sos-s2-q5',
          number: 5,
          points: 10,
          kazanim: 'SB.7.3.2 – Lale Devri yeniliklerinin kapsamı',
          format: 'true_false',
          prompt: 'Lale Devri\'nde (1718–1730) Avrupa örnek alınarak kültürel ve bilimsel yeniliklerin yanında çok sayıda modern askerî ıslahat da yapılmıştır.',
          correctBool: false,
          modelAnswer: 'YANLIŞ! Lale Devri\'nde ASKERÎ alanda ıslahat yapılmamıştır. Yenilikler matbaa, kütüphane, geçici elçilik, itfaiye (Tulumbacılar) ve çiçek aşısı gibi sivil/kültürel alanlardadır.',
          hint: 'Lale Devri\'nin en büyük sınav tuzağını hatırla!'
        },
        {
          id: 'sos-s2-q6',
          number: 6,
          points: 10,
          kazanim: 'SB.7.3.1 – Osmanlı Devleti\'nin kuruluş ve yükselme kurumları',
          format: 'fill_blank',
          prompt: 'Osmanlı Devleti\'nde Balkanlar\'daki Hristiyan ailelerin yetenekli çocuklarının alınıp Türk-İslam kültürüyle eğitilerek Yeniçeri Ocağı\'na veya Enderun Mektebi\'ne yetiştirilmesi sistemine ____ sistemi denir.',
          acceptedAnswers: ['devşirme', 'devşirme sistemi'],
          modelAnswer: 'Devşirme sistemi! Bu sistemle hem profesyonel merkez ordusu (Yeniçeriler) hem de nitelikli devlet adamları (Enderun) yetiştirilmiştir.',
          hint: '"D" harfi ile başlar; Yeniçeri ve Enderun\'un kaynağı olan sistem!'
        },
        {
          id: 'sos-s2-q7',
          number: 7,
          points: 10,
          kazanim: 'SB.7.3.1 – Osmanlı merkezi yönetimi (Divan-ı Hümayun)',
          format: 'mcq',
          prompt: 'Divan-ı Hümayun toplantılarında devletin maliye işlerini (gelir-gider hesaplarını) yürüten görevli ile adalet-eğitim atamalarına bakan görevli aşağıdakilerden hangisinde doğru sırayla verilmiştir?',
          options: [
            'Nişancı – Kaptan-ı Derya',
            'Defterdar – Kazasker',
            'Sadrazam – Şeyhülislam',
            'Kazasker – Defterdar'
          ],
          correctIndex: 1,
          modelAnswer: 'B) Defterdar (maliye/bütçe) – Kazasker (adalet ve eğitim).',
          hint: 'Sıralamaya dikkat et: Önce maliye (defter tutan), sonra adalet-eğitim (kadı atayan)!'
        },
        {
          id: 'sos-s2-q8',
          number: 8,
          points: 10,
          kazanim: 'SB.7.3.2 – 19. yüzyıl Osmanlı kurumları ve ekonomik dönüşüm',
          format: 'short_answer',
          prompt:
            '19. yüzyılda Osmanlı Devleti\'nde kurulan aşağıdaki kurumların hangi alanlara (ekonomi, ulaşım, haberleşme, yardım) hizmet ettiğini karşılarına yazınız:\n1) Ziraat Bankası (1888)\n2) Şirket-i Hayriye',
          modelAnswer:
            '1) Ziraat Bankası: Tarım ve Ekonomi alanı (çiftçilere uygun faizli kredi desteği sağlamak).\n2) Şirket-i Hayriye: Ulaşım alanı (İstanbul Boğazı\'nda düzenli yolcu vapuru seferleri düzenlemek).',
          rubricItems: [
            { label: 'Ziraat Bankası\'nın tarım/ekonomi (çiftçiye kredi) alanına hizmet ettiğini doğru yazdı', points: 5 },
            { label: 'Şirket-i Hayriye\'nin deniz ulaşımı (Boğaziçi vapurları) alanına hizmet ettiğini doğru yazdı', points: 5 }
          ],
          hint: 'Ziraat = tarım; Şirket-i Hayriye = Boğaz vapurları!'
        },
        {
          id: 'sos-s2-q9',
          number: 9,
          points: 10,
          kazanim: 'SB.7.2.1 – Küreselleşme karşısında millî ve kültürel değerleri koruma',
          format: 'short_answer',
          prompt:
            'Küreselleşmenin beraberinde getirdiği "kültürel yozlaşma"ya karşı kendi dilimizi ve kültürel mirasımızı korumak için birey ve toplum olarak yapabileceğimiz İKİ şey yazınız.',
          modelAnswer:
            '1) Günlük konuşmada ve dijital ortamda yabancı sözcükler yerine Türkçe karşılıklarını özenle kullanmak.\n2) Geleneksel sanatlarımızı, halk oyunlarımızı, yöresel mutfağımızı ve tarihî mirasımızı öğrenip yaşatarak gelecek nesillere aktarmak.',
          rubricItems: [
            { label: 'Türkçeyi doğru ve özenli kullanmaya yönelik somut öneri yazdı', points: 5 },
            { label: 'Geleneksel kültür/sanat/mirası yaşatmaya yönelik somut öneri yazdı', points: 5 }
          ],
          hint: 'Dilimizi (Türkçe) ve geleneksel değerlerimizi koruma yollarını düşün!'
        }
      ]
    }
  ]
};

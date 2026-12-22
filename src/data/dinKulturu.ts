import { SubjectData } from '../types/curriculum';

export const dinKulturuData: SubjectData = {
  id: 'din',
  name: 'Din Kültürü ve Ahlak Bilgisi',
  shortName: 'Din Kültürü',
  emoji: '🌙',
  tagline: 'Melekler, Hac-Kurban ve Güzel Ahlak konularında eksiksiz yazılı hazırlığı!',
  accentColor: '#8b5cf6',
  gradient: 'from-purple-500 to-fuchsia-600',
  examScopeNote:
    'MEB 2025-2026 / 2026-2027 7. Sınıf 1. Dönem 2. Yazılı konu-soru dağılım tablosuna uygun: 1. Ünite (Melek ve Ahiret İnancı, Nâs Suresi), ağırlıklı olarak 2. Ünite (Hac, Umre, Kurban, Hz. İsmail a.s., En\'âm 162) ve 3. Ünite (Ahlaki Davranışlar, Hz. Salih a.s., Felak Suresi) kazanımları.',
  topics: [
    {
      id: 'din-melekler',
      unitNumber: 1,
      unitTitle: '1. Ünite: Melek ve Ahiret İnancı',
      title: 'Varlıklar Âlemi, Melekler ve Nâs Suresi',
      emoji: '✨',
      examWeight: 'Orta',
      mebKazanimi:
        '7.1.1, 7.1.2 & 7.1.7 — Varlıklar âlemini özelliklerine göre ayırt eder; melekleri görevlerine göre sınıflandırır; Nâs suresini okur ve anlamını söyler.',
      summaryPoints: [
        'Varlıklar âlemi ikiye ayrılır: Duyularla algılanabilen (görülen) varlıklar (insan, bitki, hayvan, dağlar, yıldızlar) ve duyularla algılanamayan (gayb / görülemeyen) varlıklar (melek, cin, şeytan, ruh).',
        'Meleklerin temel özellikleri: Nurdan yaratılmışlardır, cinsiyetleri yoktur, yemez-içmez-uyumaz-yorulmazlar, günah işlemezler, Allah\'ın emirlerine daima itaat ederler ve çok hızlı hareket ederler.',
        'Dört Büyük Melek (C-A-M-İ Kodlaması): Cebrail (vahiy getirir), Azrail (eceli gelenlerin ruhunu teslim alır), Mikail (doğa olaylarını ve rızkı düzenler), İsrafil (kıyamet ve yeniden diriliş için Sûr\'a üfler).',
        'Diğer görevli melekler: Kirâmen Kâtibin (sağda ve solda iyilik-kötülükleri kaydeden yazıcı melekler), Münker ve Nekir (kabirde sorgu sual melekleri), Hafaza Melekleri (insanları kötülük ve kazalardan koruyan melekler).',
        'Cinler dumansız ateşten yaratılmıştır ve insanlar gibi iradeleri olduğu için iman ve ibadetle sorumludurlar. Şeytan (İblis) ise cinlerdendir; kibirlenip Allah\'ın emrine karşı gelmiştir.',
        'Nâs Suresi (114. ve son sure, 6 ayet): Adını "insanlar" anlamındaki "en-Nâs" kelimesinden alır. Cinlerden ve insanlardan gelen sinsi vesvesecinin şerrinden insanların Rabbine, Melikine ve İlâhına sığınmayı öğretir.'
      ],
      keyTerms: [
        { term: 'C-A-M-İ (4 Büyük Melek)', definition: 'Cebrail (vahiy), Azrail (ölüm), Mikail (doğa/rızık), İsrafil (Sûr).' },
        { term: 'Kirâmen Kâtibin', definition: 'İnsanın sağında ve solunda bulunarak tüm iyilik ve kötülüklerini kaydeden değerli yazıcı melekler.' },
        { term: 'Münker ve Nekir', definition: 'Ölümden sonra kabirde (berzah âleminde) insana sorular soracak olan sorgu melekleri.' },
        { term: 'Hafaza Melekleri', definition: 'İnsanları Allah\'ın izniyle çeşitli tehlike ve kötülüklerden koruyan melekler.' },
        { term: 'Nâs Suresi', definition: 'Kur\'an-ı Kerim\'in 114. suresi; sinsi vesvesecinin şerrinden Allah\'a sığınmayı öğreten sure.' }
      ],
      examTips: [
        '4 Büyük Meleği asla karıştırmamak için "C-A-M-İ" kodlamasını kullan: Cebrail (Vahiy), Azrail (Can/Ölüm), Mikail (Mevsimler/Doğa), İsrafil (İlk ve ikinci Sûr)!',
        'Hocanın Favori Tuzağı: "Şeytan bir melektir" ifadesi YANLIŞTIR! Kur\'an\'a göre şeytan (İblis) ateşten yaratılan cinlerdendir; çünkü melekler asla günah işlemez ve isyan etmez.',
        'İnfitâr Suresi 10–12. ayetlerde geçen "değerli yazıcılar" ifadesi MEB yazılılarında çok sık sorulur → Cevap: Kirâmen Kâtibin!'
      ],
      workedExamples: [
        {
          question:
            'Aşağıdaki görevleri ilgili meleklerle eşleştirin:\n1) İnsanın amellerini kaydetmek\n2) Doğa olaylarını ve rızıkları düzenlemek\n3) Kabirde insanları sorguya çekmek',
          solution:
            '1) Kirâmen Kâtibin\n2) Mikail (a.s.)\n3) Münker ve Nekir',
          tip: 'Kâtip = yazıcı demektir (Kirâmen Kâtibin); Mikail\'in "M" harfini Mevsimler ile eşleştir!'
        },
        {
          question:
            'Nâs Suresi\'nde Allah hangi üç sıfatla anılmaktadır ve neden Allah\'a sığınılmaktadır?',
          solution:
            'Allah; "insanların Rabbi" (yaratıp terbiye eden), "insanların Meliki" (mutlak hükümdarı) ve "insanların İlâhı" (tek ibadet edilen) sıfatlarıyla anılır. Cinlerden ve insanlardan gelerek kalplere kötü düşünceler fısıldayan sinsi vesvesecinin şerrinden korunmak için Allah\'a sığınılır.',
          tip: 'Surenin ilk 3 ayeti sırasıyla: Rabbin-nâs, Melikin-nâs, İlâhin-nâs!'
        }
      ],
      flashcards: [
        {
          id: 'din-fc-1',
          front: 'Dört Büyük Melek ve görevleri nelerdir? (C-A-M-İ)',
          back: 'Cebrail → Vahiy getirmek\nAzrail → Eceli gelenlerin ruhunu almak\nMikail → Doğa olayları ve rızık\nİsrafil → Kıyamet ve diriliş için Sûr\'a üflemek',
          tag: 'Kodlama: C-A-M-İ'
        },
        {
          id: 'din-fc-2',
          front: 'Kirâmen Kâtibin, Münker-Nekir ve Hafaza meleklerinin görevleri?',
          back: 'Kirâmen Kâtibin → İyilik ve kötülükleri yazar\nMünker ve Nekir → Kabirde sorgu melekleri\nHafaza → İnsanları kötülüklerden korur',
          tag: 'Melekler'
        },
        {
          id: 'din-fc-3',
          front: 'Meleklerin insanlardan ayrılan 4 temel özelliği?',
          back: 'Nurdan yaratılmışlardır, cinsiyetleri yoktur, yemez-içmez-uyumazlar ve asla günah işlemezler.',
          tag: 'Özellikler'
        },
        {
          id: 'din-fc-4',
          front: 'Şeytan melek midir, cin midir?',
          back: 'Cinlerdendir (ateşten yaratılmıştır). Melekler Allah\'a asla isyan etmez ve günah işlemez.',
          tag: 'Sınav Tuzağı'
        },
        {
          id: 'din-fc-5',
          front: 'Nâs Suresi kaç ayettir ve ana mesajı nedir?',
          back: 'Kur\'an\'ın 114. (son) suresidir, 6 ayettir. "Nâs = insanlar". Kalplere kötü düşünce fısıldayan vesvesecinin şerrinden Allah\'a sığınmayı öğretir.',
          tag: 'Sure'
        }
      ]
    },
    {
      id: 'din-ahiret',
      unitNumber: 1,
      unitTitle: '1. Ünite: Melek ve Ahiret İnancı',
      title: 'Ahiret Hayatının Aşamaları ve Dünya–Ahiret İlişkisi',
      emoji: '⚖️',
      examWeight: 'Yüksek',
      mebKazanimi:
        '7.1.3 – 7.1.6 — Dünya hayatı ile ahiret arasındaki ilişkiyi yorumlar; ahiret hayatının aşamalarını açıklar; Hz. İsa\'yı (a.s.) ana hatlarıyla tanır.',
      summaryPoints: [
        'Dünya hayatı geçici bir imtihan yurdu, ahiret hayatı ise sonsuz (ebedî) hayattır. "Dünya ahiretin tarlasıdır" sözü, burada yapılan iyilik ve kötülüklerin karşılığının ahirette görüleceğini anlatır.',
        'Ahiret aşamaları sırasıyla şöyledir: 1) Ölüm (Ecel) → 2) Berzah (Kabir Hayatı) → 3) Kıyamet (Sûr\'a 1. üfleyiş) → 4) Ba\'s (Yeniden Diriliş, Sûr\'a 2. üfleyiş) → 5) Haşir ve Mahşer (Toplanma ve toplanma meydanı) → 6) Hesap ve Mizan (İlahi adalet terazisi) → 7) Cennet / Cehennem.',
        'Ahiret inancı insana sorumluluk bilinci kazandırır: Her yaptığının kaydedildiğini ve hesabını vereceğini bilen insan dürüst olur, kul hakkına girmez, zorluklara karşı sabreder ve ölüm korkusunu aşarak huzur bulur.',
        'Allah\'ın Adl (sonsuz adaletli), Rahman ve Rahîm (çok merhametli) ve Gafûr (çok bağışlayıcı) olması, ahirette kimseye zerrece haksızlık yapılmayacağını ve tövbe edenlerin affedilebileceğini gösterir.',
        'Hz. İsa (a.s.): Kendisine İncil verilen, Hz. Meryem\'den babasız olarak mucizevi şekilde doğan, beşikteyken konuşan ve Allah\'ın izniyle hastaları iyileştiren büyük peygamberdir (Ülü\'l-azm peygamberlerdendir).'
      ],
      keyTerms: [
        { term: 'Berzah', definition: 'Ölüm ile yeniden diriliş arasında geçen bekleme dönemi (kabir hayatı).' },
        { term: 'Ba\'s', definition: 'İsrafil\'in (a.s.) Sûr\'a ikinci kez üflemesiyle tüm insanların yeniden diriltilmesi.' },
        { term: 'Haşir ve Mahşer', definition: 'Dirilen insanların hesap için toplanmasına "Haşir", toplandıkları büyük meydana "Mahşer" denir.' },
        { term: 'Mizan', definition: 'Ahirette insanların iyilik ve kötülüklerinin tartılacağı ilahi adalet terazisi.' },
        { term: 'Kıyamet', definition: 'Sûr\'a ilk üflenmesiyle evrendeki düzenin bozulması ve dünya hayatının sona ermesi.' }
      ],
      examTips: [
        'Sıralama Kodlaması (Ö-B-K-B-H-M-C): Ölüm → Berzah → Kıyamet → Ba\'s → Haşir/Mahşer → Mizan → Cennet/Cehennem. Bu 7 adımı sırasıyla bilirsen hem test hem açık uçluda puan kaybetmezsin!',
        'En çok karıştırılan ikili: "Ba\'s" = Diriliş (Ba\'s = Başlangıç gibi düşün!), "Haşir" = Toplanma, "Mahşer" = Toplanma yeri (Mekân!).',
        'MEB yazılılarında "Ahiret inancının insan davranışlarına 2 olumlu etkisini yazınız" sorusu çok sık gelir: Dürüstlük/kul hakkından sakınma + zorluklara sabır/ümitli olma!'
      ],
      workedExamples: [
        {
          question:
            'Kıyamet, Ba\'s, Haşir ve Mizan kavramlarını gerçekleşme sırasına göre dizip birer cümleyle açıklayın.',
          solution:
            '1) Kıyamet: Dünya hayatının sona ermesi ve evrenin düzeninin bozulması.\n2) Ba\'s: Sûr\'a ikinci kez üflenmesiyle insanların yeniden diriltilmesi.\n3) Haşir: Dirilen insanların hesap vermek üzere Mahşer meydanında toplanması.\n4) Mizan: İnsanların iyilik ve kötülüklerinin ilahi adalet terazisinde tartılması.',
          tip: 'Önce Kıyamet kopar, sonra Ba\'s (diriliş), sonra Haşir (toplanma), sonra Mizan (tartı) gelir.'
        },
        {
          question:
            'Ahiret inancına sahip olan bir öğrencinin okul yaşamında sergileyeceği iki olumlu davranışa örnek verin.',
          solution:
            '1) Sınavda kopya çekmez, dürüst davranır çünkü her davranışının karşılığını göreceğine inanır.\n2) Arkadaşlarına haksızlık yapmaz, zorbalıktan uzak durur ve yardıma ihtiyacı olanlara destek olur.',
          tip: 'Açık uçlu sorularda soyut kelimeler yerine günlük hayattan somut örnek vermek her zaman tam puan kazandırır.'
        }
      ],
      flashcards: [
        {
          id: 'din-fc-6',
          front: 'Ahiret aşamalarının doğru sırası nedir?',
          back: 'Ölüm → Berzah (Kabir) → Kıyamet → Ba\'s (Diriliş) → Haşir & Mahşer → Hesap & Mizan → Cennet / Cehennem',
          tag: 'Sıralama'
        },
        {
          id: 'din-fc-7',
          front: 'Ba\'s, Haşir ve Mahşer arasındaki fark nedir?',
          back: 'Ba\'s = Yeniden diriliş\nHaşir = Hesap için toplanma olayı\nMahşer = Toplanılan büyük meydan',
          tag: 'Kavram Ayrımı'
        },
        {
          id: 'din-fc-8',
          front: 'Berzah ve Mizan ne demektir?',
          back: 'Berzah = Ölümle diriliş arasındaki kabir hayatı\nMizan = İyilik ve kötülüklerin tartıldığı ilahi adalet terazisi',
          tag: 'Kavramlar'
        },
        {
          id: 'din-fc-9',
          front: 'Hz. İsa (a.s.) ile ilgili 3 temel bilgi nedir?',
          back: '1) Annesi Hz. Meryem\'dir, babasız olarak mucizevi şekilde doğmuştur.\n2) Kendisine İncil verilmiştir.\n3) Beşikteyken konuşmuş ve Allah\'ın izniyle hastaları iyileştirmiştir.',
          tag: 'Peygamber'
        }
      ]
    },
    {
      id: 'din-hac-umre',
      unitNumber: 2,
      unitTitle: '2. Ünite: Hac ve Kurban',
      title: 'Hac ve Umre İbadetleri (Farzları, Yapılışı ve Farkları)',
      emoji: '🕋',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        '7.2.1 – 7.2.3 — Hac ibadetinin önemini, şartlarını ve yapılışını özetler; umre ibadeti ile hac arasındaki farkları açıklar.',
      summaryPoints: [
        'Hac, İslam\'ın 5 şartından biridir; hem mal hem beden ile yapılan bir ibadettir. Şartları taşıyan (Müslüman, akıllı, ergen, hür, sağlıklı, maddi gücü yerinde ve yol güvenliği olan) her Müslümana ömürde bir kez FARZDIR.',
        'Haccın 3 Farzı (İ-V-T Kodlaması): 1) İhrama girmek, 2) Arafat\'ta vakfe yapmak, 3) Kâbe\'yi ziyaret tavafı yapmak. Bu üçünden biri eksik olursa hac geçerli olmaz!',
        'Haccın temel kavramları: Mikat (ihrama girme sınırları), Telbiye ("Lebbeyk Allahümme lebbeyk..." duası), Tavaf (Hacerü\'l-Esved\'den başlayıp Kâbe etrafında 7 şavt dönmek), Sa\'y (Safa ile Merve arasında 4 gidiş + 3 geliş = 7 kez yürümek), Müzdelife (vakfe ve taş toplama), Mina (şeytan taşlama ve kurban kesme).',
        'İhram; erkeklerin dikişsiz iki parça beyaz örtüye bürünmesi, kadınların sade günlük kıyafetleriyle niyet etmesidir. İhramlıyken saç-tırnak kesmek, koku sürünmek, bitki koparmak, avlanmak ve kavga etmek yasaktır. Herkesin aynı beyaz örtüye bürünmesi eşitlik ve kardeşlik bilincini pekiştirir.',
        'Umre: Arefe ve Kurban Bayramı günleri (5 gün) dışında yılın her zamanı yapılabilen SÜNNET bir ibadettir. İhram, Tavaf, Sa\'y ve tıraş olmakla tamamlanır.',
        'Hac ile Umre Farkları: Hac farzdır ve belirli günlerde (Zilhicce) yapılır; Umre sünnettir ve yıl boyu yapılabilir. Ayrıca Arafat vakfesi, Müzdelife, Mina\'da şeytan taşlama ve hac kurbanı sadece HACDA vardır, umrede YOKTUR!'
      ],
      keyTerms: [
        { term: 'İhram & Mikat', definition: 'Hac/umre niyetiyle bazı helal davranışların yasaklandığı hâl (ihram) ve bu niyetin yapıldığı sınırlar (mikat).' },
        { term: 'Tavaf ve Şavt', definition: 'Kâbe etrafında 1 kez dönmeye "şavt", 7 şavt dönmeye "1 tavaf" denir.' },
        { term: 'Vakfe', definition: 'Arefe günü Arafat\'ta bir süre durup dua ve ibadet etmek (Haccın en önemli farzı — "Hac Arafat\'tır").' },
        { term: 'Sa\'y', definition: 'Hz. Hacer\'in su arayışının hatırası olarak Safa ile Merve tepeleri arasında 7 kez gidip gelmek.' },
        { term: 'Telbiye', definition: 'İhrama girerken okunan "Lebbeyk Allahümme lebbeyk..." (Emret Allah\'ım, emrine amadeyim!) duası.' }
      ],
      examTips: [
        '1. Dönem 2. Yazılının EN BANKO soruları: "Haccın 3 farzını yazınız" (İhram – Arafat Vakfesi – Ziyaret Tavafı) ve "Hac ile Umre arasındaki farkları yazınız"!',
        'Hocanın Favori Tuzağı: "Şeytan taşlamak" ve "Sa\'y yapmak" haccın FARZI değil, VACİBİDİR! Farz olan sadece 3 tanedir (İ-V-T).',
        'Safa–Merve arası Sa\'y hesabını unutma: 4 gidiş + 3 dönüş = 7 (Safa\'dan başlar, Merve\'de biter).'
      ],
      workedExamples: [
        {
          question:
            'Hac ile Umre ibadetlerini 3 temel açıdan karşılaştırınız.',
          solution:
            '1) Dini Hükmü: Hac şartları taşıyanlara farzdır; umre ise sünnettir.\n2) Zamanı: Hac sadece yılın belirli günlerinde (Zilhicce ayı, Arefe ve Kurban Bayramı) yapılır; umre ise Arefe ve Kurban Bayramı günleri dışında yılın her zamanı yapılabilir.\n3) Yapılışı: Hacda Arafat vakfesi, Müzdelife, şeytan taşlama ve kurban vardır; umrede bunlar yoktur (ihram, tavaf ve sa\'y ile yapılır).',
          tip: 'Bu 3 başlığı (Hüküm – Zaman – Yapılış) maddeler hâlinde yazarsan yazılıdan kesin tam puan alırsın!'
        },
        {
          question:
            'Aşağıdaki tanımlar hangi hac kavramlarına aittir?\n1) Kâbe etrafında bir kez dönmeye verilen ad.\n2) Hac için ihrama girilen sınır bölgeleri.\n3) İhramlıyken okunan "Lebbeyk Allahümme lebbeyk..." duası.',
          solution:
            '1) Şavt\n2) Mikat\n3) Telbiye',
          tip: '1 dönüş = şavt, 7 şavt = 1 tavaf ayrımına dikkat!'
        }
      ],
      flashcards: [
        {
          id: 'din-fc-10',
          front: 'Haccın 3 farzı nelerdir? (İ-V-T)',
          back: '1) İhrama girmek\n2) Arafat\'ta Vakfe yapmak\n3) Kâbe\'yi Ziyaret Tavafı yapmak',
          tag: 'Banko Soru'
        },
        {
          id: 'din-fc-11',
          front: 'Umrede OLMAYIP sadece hacda bulunan 4 ibadet nedir?',
          back: '1) Arafat vakfesi\n2) Müzdelife vakfesi\n3) Mina\'da şeytan taşlama\n4) Hac kurbanı',
          tag: 'Hac vs Umre'
        },
        {
          id: 'din-fc-12',
          front: 'Şavt, Tavaf ve Sa\'y ne demektir?',
          back: 'Şavt = Kâbe etrafında 1 dönüş\nTavaf = 7 şavt dönmek\nSa\'y = Safa ile Merve arasında 7 kez yürümek',
          tag: 'Kavramlar'
        },
        {
          id: 'din-fc-13',
          front: 'İhramlıyken yasak olan davranışlardan 4 tanesi?',
          back: 'Saç/tırnak kesmek, koku sürünmek, bitki koparmak, avlanmak, kavga etmek ve erkekler için dikişli elbise giymek.',
          tag: 'İhram'
        },
        {
          id: 'din-fc-14',
          front: 'Hac kimlere farzdır? (Temel şartlar)',
          back: 'Müslüman, akıllı, ergen (baliğ), hür, sağlıklı, maddi gücü yerinde olan ve yol güvenliği bulunanlara ömürde bir kez farzdır.',
          tag: 'Şartlar'
        }
      ]
    },
    {
      id: 'din-kurban',
      unitNumber: 2,
      unitTitle: '2. Ünite: Hac ve Kurban',
      title: 'Kurban İbadeti, Hz. İsmail (a.s.) ve En\'âm 162',
      emoji: '🐑',
      examWeight: 'Çok Yüksek',
      mebKazanimi:
        '7.2.4 – 7.2.6 — Kurban ibadetini yardımlaşma açısından değerlendirir; Hz. İsmail\'i (a.s.) ve En\'âm suresi 162. ayeti tanır.',
      summaryPoints: [
        'Kurban sözlükte "yaklaşmak" demektir. Allah\'ın rızasını kazanmak amacıyla belirli şartları taşıyan hayvanı usulüne uygun kesmeye denir. Hanefi mezhebine göre VACİPTİR ve Kurban Bayramı\'nın ilk 3 gününde kesilir.',
        'Kimlere vaciptir? Müslüman, akıllı, ergen, mukim (yolcu olmayan) ve temel ihtiyaçları dışında nisap miktarı (80,18 g altın veya eşdeğeri) mal varlığına sahip olanlara.',
        'Kurbanlık hayvanlar, yaş ve hisse şartları:\n• Küçükbaş (koyun, keçi): En az 1 yaşında (koyun 6 ayı doldurup 1 yaşındaymış gibi gösterişliyse kesilebilir) → Yalnızca 1 KİŞİ için!\n• Büyükbaş (sığır, manda: en az 2 yaşında; deve: en az 5 yaşında) → 1\'den 7\'ye kadar kişi ortak olabilir! (Tavuk, hindi, balık kurban OLMAZ.)',
        'Kurban çeşitleri: Bayram/Udhiyye Kurbanı (etinin 3\'e bölünmesi tavsiye edilir: yoksullar, eş-dost-komşu, aile), Adak Kurbanı (bir dilek için söz verilen — sahibi ve bakmakla yükümlü olduğu ailesi YİYEMEZ, tamamı yoksullara verilir!), Akika Kurbanı (yeni doğan çocuk için şükür amacıyla), Şükür Kurbanı ve Alevi-Bektaşi geleneğinde dayanışma sofralarıyla yaşatılan tığlama/cem kurbanları.',
        'Hz. İsmail (a.s.): Hz. İbrahim ile Hz. Hacer\'in oğludur. Mekke vadisinde annesinin su aramasıyla Zemzem suyu mucizesi yaşandı; büyüyünce babasıyla Kâbe\'yi yeniden inşa etti; kurban imtihanında Allah\'a tam teslimiyet gösterdi ve Allah ona cennetten bir koç gönderdi.',
        'En\'âm Suresi 162. Ayet: "Kul inne salâtî ve nüsükî ve mahyâye ve memâtî lillâhi Rabbil \'âlemîn." Anlamı: "De ki: Şüphesiz benim namazım, kurbanım (ibadetlerim), hayatım ve ölümüm hepsi âlemlerin Rabbi Allah içindir."'
      ],
      keyTerms: [
        { term: 'Udhiyye (Bayram Kurbanı)', definition: 'Kurban Bayramı\'nda maddi durumu yerinde olan Müslümanların kestiği vacip kurban.' },
        { term: 'Adak Kurbanı', definition: 'Bir işin gerçekleşmesi şartıyla veya şartsız olarak Allah\'a söz verilen; etinden adayanın ve yakın ailesinin yiyemediği kurban.' },
        { term: 'Akika Kurbanı', definition: 'Yeni doğan çocuk için Allah\'a şükür amacıyla kesilen sünnet kurban.' },
        { term: 'Nisap Miktarı', definition: 'İslam\'da zenginlik ölçüsü (temel ihtiyaçlar ve borçlar dışında en az 80,18 gram altın veya değerinde mal).' },
        { term: 'En\'âm Suresi 162. Ayet', definition: 'Namazın, kurbanın, hayatın ve ölümün yalnızca âlemlerin Rabbi Allah için olduğunu bildiren ayet.' }
      ],
      examTips: [
        'Hocanın EN SEVDİĞİ TUZAK: Adak kurbanının etinden adak sahibi, eşi, anne-babası, dede-ninesi, çocukları ve torunları ASLA YİYEMEZ! Tamamı ihtiyaç sahiplerine dağıtılır.',
        'Yaş ve ortaklık sorusu kesin gelir: Koyun/Keçi = 1 yaş, 1 kişi | Sığır/Manda = 2 yaş, en fazla 7 kişi | Deve = 5 yaş, en fazla 7 kişi!',
        'Kurban ibadetinin toplumsal faydası sorulursa mutlaka "zengin-fakir arasında sevgi ve kardeşlik köprüsü kurar, evine et girmeyen ihtiyaç sahiplerinin yüzünü güldürür" vurgusunu yaz.'
      ],
      workedExamples: [
        {
          question:
            'Mustafa Bey, sınavı kazanırsa kurban keseceğine dair Allah\'a söz vermiştir. Sınavı kazandıktan sonra kestiği kurbanın türü nedir ve etini kimlerle paylaşmalıdır?',
          solution:
            'Kurbanın türü "Adak Kurbanı"dır. Adak kurbanının etinden Mustafa Bey, eşi, anne-babası, dede-ninesi, çocukları ve torunları yiyemez; etin tamamını ihtiyaç sahiplerine dağıtmalıdır.',
          tip: 'Şartlı bir dilek + "söz vermek" ifadesi her zaman Adak Kurbanı demektir!'
        },
        {
          question:
            'En\'âm Suresi 162. ayetin anlamını yazın ve bu ayetten çıkarılacak temel mesajı açıklayın.',
          solution:
            'Anlamı: "De ki: Şüphesiz benim namazım, kurbanım (ibadetlerim), hayatım ve ölümüm hepsi âlemlerin Rabbi Allah içindir."\nMesajı: Müslüman, ibadetlerini (namaz, kurban vb.) gösteriş için değil, yalnızca Allah\'ın rızasını kazanmak amacıyla (ihlasla) yapmalı ve tüm hayatını bu bilinçle yaşamalıdır.',
          tip: 'Ayetteki 4 temel unsuru saymayı unutma: Namazım – Kurbanım – Hayatım – Ölümüm!'
        }
      ],
      flashcards: [
        {
          id: 'din-fc-15',
          front: 'Kurbanlık hayvanların en az yaş ve ortaklık şartları?',
          back: 'Koyun / Keçi: 1 yaş (en fazla 1 kişi)\nSığır / Manda: 2 yaş (en fazla 7 kişi)\nDeve: 5 yaş (en fazla 7 kişi)',
          tag: 'Banko Kural'
        },
        {
          id: 'din-fc-16',
          front: 'Adak kurbanı ile Akika kurbanı arasındaki fark nedir?',
          back: 'Adak: Bir dilek için söz verilir; sahibi ve yakın ailesi etinden YİYEMEZ.\nAkika: Yeni doğan çocuk için şükür amaçlı kesilir; sahibi ve ailesi yiyebilir.',
          tag: 'Kurban Çeşitleri'
        },
        {
          id: 'din-fc-17',
          front: 'Kurban etinin nasıl paylaştırılması tavsiye edilir?',
          back: 'Üç eşit parçaya bölünmesi: 1/3 ihtiyaç sahiplerine, 1/3 akraba-komşu-dostlara, 1/3 kendi ailesine.',
          tag: 'Dayanışma'
        },
        {
          id: 'din-fc-18',
          front: 'Hz. İsmail (a.s.) ile ilgili 3 büyük olay nedir?',
          back: '1) Zemzem suyu mucizesi (Hz. Hacer ile)\n2) Babası Hz. İbrahim ile Kâbe\'yi inşa etmesi\n3) Kurban imtihanındaki teslimiyeti',
          tag: 'Peygamber'
        },
        {
          id: 'din-fc-19',
          front: 'En\'âm Suresi 162. ayetin anlamı nedir?',
          back: '"De ki: Şüphesiz benim namazım, kurbanım (ibadetlerim), hayatım ve ölümüm hepsi âlemlerin Rabbi Allah içindir."',
          tag: 'Ayet'
        }
      ]
    },
    {
      id: 'din-ahlak',
      unitNumber: 3,
      unitTitle: '3. Ünite: Ahlaki Davranışlar',
      title: 'Güzel Ahlaki Tutumlar, Hz. Salih (a.s.) ve Felak Suresi',
      emoji: '💎',
      examWeight: 'Yüksek',
      mebKazanimi:
        '7.3.1 – 7.3.3 — Güzel ahlaki tutum ve davranışları örneklerle açıklar; Hz. Salih\'i (a.s.) ve Felak suresini tanır.',
      summaryPoints: [
        'Ahlak; insanın doğuştan getirdiği veya sonradan kazandığı huy, mizaç ve karakter özellikleridir. Peygamberimiz Hz. Muhammed (s.a.v.), "Ben ancak güzel ahlakı tamamlamak için gönderildim." buyurmuştur.',
        'İslam\'ın önem verdiği temel ahlaki tutumlar: Adalet (haklıya hakkını vermek), Dürüstlük/Doğruluk (sözünde durmak, hile yapmamak — el-Emîn), Öz Denetim (duygu, öfke ve davranışlarını kontrol edebilmek), Sabır (zorluklara karşı dirençli ve kararlı olmak), Saygı, Sevgi, Sorumluluk, Dostluk, Yardımseverlik ve Vatanseverlik.',
        'Öz denetim; kişinin öfkelendiğinde kırıcı konuşmaması, ders çalışma zamanı geldiğinde telefonu/oyunu bırakabilmesi gibi kendi iradesine hâkim olabilmesidir. Sabır ise pasif beklemek değil, zorluklara rağmen vazgeçmeden mücadele etmektir.',
        'Hz. Salih (a.s.): Hicr bölgesinde yaşayan, kayaları oyarak sağlam evler yapan fakat putlara tapıp kibirlenen Semûd kavmine gönderilmiştir. Mucize olarak Allah\'ın izniyle kayanın içinden bir "dişi deve" çıkmıştır. Zalimler bu deveyi öldürünce helak olmuş, Hz. Salih ve inananlar kurtulmuştur.',
        'Felak Suresi (113. sure, 5 ayet): "Felak" sabahın aydınlığı demektir. Nâs Suresi ile birlikte "Muavvizeteyn" (iki sığınma suresi) olarak anılır. Yaratılmışların, karanlığı çöken gecenin, düğümlere üfleyen büyücülerin ve kıskandığı zaman hasetçinin şerrinden sabahın Rabbine sığınmayı öğretir.'
      ],
      keyTerms: [
        { term: 'Öz Denetim', definition: 'Kişinin duygu, düşünce, öfke ve isteklerini kontrol ederek doğru davranışı seçebilme becerisi.' },
        { term: 'Sabır', definition: 'Zorluklar ve musibetler karşısında sızlanmadan direnç göstermek, hedefe ulaşmak için sebat etmek.' },
        { term: 'Hz. Salih (a.s.) & Semûd Kavmi', definition: 'Semûd kavmine gönderilen ve kayadan çıkan dişi deve mucizesi verilen peygamber.' },
        { term: 'Felak Suresi', definition: 'Kur\'an\'ın 113. suresi (5 ayet); sabahın Rabbine her türlü şerden ve hasetçiden sığınmayı öğreten sure.' },
        { term: 'Muavvizeteyn', definition: 'Allah\'a sığınma anlamı taşıyan Felak (113) ve Nâs (114) surelerinin ortak adı.' }
      ],
      examTips: [
        'Sınavda en sık karıştırılan kavram: "Öz denetim"! Bir metinde "öfkesine hâkim oldu, zamanını planlayıp telefonunu bıraktı" gibi kendi kendini kontrol etme örneği varsa cevap kesinlikle ÖZ DENETİM\'dir.',
        'Felak Suresi (113. sure, 5 ayet → sabah aydınlığı, hasetçi, gece karanlığı, büyücü) ile Nâs Suresi\'ni (114. sure, 6 ayet → insanlar, vesveseci) karıştırma!',
        'Hz. Salih (a.s.) sorularında 3 anahtar kelimeyi hatırla: Semûd kavmi + Kayadan çıkan dişi deve mucizesi + Kibir ve zulmün sonu!'
      ],
      workedExamples: [
        {
          question:
            'Kerem, maçta rakip oyuncu kendisine sert faul yapınca çok sinirlendi ama derin bir nefes alıp kavga etmeden oyuna devam etti. Kerem\'in bu davranışı hangi ahlaki değere örnektir? Açıklayınız.',
          solution:
            'Bu davranış "Öz Denetim" değerine örnektir. Çünkü Kerem öfkesini kontrol edebilmiş, anlık tepki verip kırıcı veya zararlı bir davranış yapmak yerine sakin kalmayı başarmıştır.',
          tip: 'Kendini frenlemek, duygularını ve öfkesini yönetmek = Öz Denetim!'
        },
        {
          question:
            'Felak Suresi\'nde hangi dört kötülükten Allah\'a sığınılmaktadır?',
          solution:
            '1) Yarattığı şeylerin şerrinden,\n2) Karanlığı çöktüğü zaman gecenin şerrinden,\n3) Düğümlere üfleyen büyücülerin şerrinden,\n4) Haset ettiği (kıskandığı) zaman hasetçinin şerrinden.',
          tip: 'Felak Suresi 5 ayettir: 1. ayette sabahın Rabbine sığınırız, 2–5. ayetlerde bu 4 şerden korunma dileriz.'
        }
      ],
      flashcards: [
        {
          id: 'din-fc-20',
          front: 'Öz denetim nedir? Bir örnek ver.',
          back: 'Kişinin duygu, öfke ve isteklerini kontrol edebilmesidir. Örnek: Öfkelenince kırıcı söz söylememek veya sınav haftasında oyunu bırakıp ders çalışmak.',
          tag: 'Ahlak'
        },
        {
          id: 'din-fc-21',
          front: 'Hz. Salih (a.s.) hangi kavme gönderildi ve mucizesi neydi?',
          back: 'Semûd kavmine gönderilmiştir. Mucizesi: Allah\'ın izniyle kayanın içinden çıkan dişi devedir.',
          tag: 'Peygamber'
        },
        {
          id: 'din-fc-22',
          front: '"Felak" ne demektir ve Felak Suresi\'nde kimden/nelerden sığınılır?',
          back: 'Felak = Sabahın aydınlığı (113. sure, 5 ayet). Yaratılanların, karanlık gecenin, büyücülerin ve hasetçinin şerrinden Allah\'a sığınılır.',
          tag: 'Sure'
        },
        {
          id: 'din-fc-23',
          front: 'Muavvizeteyn ne demektir?',
          back: '"İki sığınma suresi" anlamına gelir ve Felak Suresi ile Nâs Suresi\'nin ortak adıdır.',
          tag: 'Kavram'
        }
      ]
    }
  ],
  practiceQuestions: [
    {
      id: 'din-pq-1',
      topicId: 'din-melekler',
      type: 'mcq',
      difficulty: 'kolay',
      prompt:
        'Yağmur, rüzgâr ve mevsimler gibi doğa olaylarını ve canlıların rızıklarını Allah\'ın izniyle düzenlemekle görevli olan büyük melek hangisidir?',
      options: ['Cebrail (a.s.)', 'Mikail (a.s.)', 'İsrafil (a.s.)', 'Azrail (a.s.)'],
      correctIndex: 1,
      hint: 'C-A-M-İ kodlamasında "M" harfini Mevsimler ile eşleştir!',
      explanation:
        'Doğa olaylarını ve rızkı Allah\'ın izniyle düzenleyen melek Mikail (a.s.)\'dir. Cebrail vahiy, İsrafil Sûr, Azrail ise ölüm meleğidir.'
    },
    {
      id: 'din-pq-2',
      topicId: 'din-melekler',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt:
        'İnsanın sağında ve solunda bulunarak yaptığı iyilik ve kötülükleri kaydeden değerli yazıcı meleklere ________________ denir.',
      acceptedAnswers: ['Kirâmen Kâtibin', 'Kiramen Katibin', 'kirâmen kâtibin', 'kiramen katibin'],
      blankPlaceholder: 'İki kelimelik adı yazın',
      hint: '"Kâtip" yazıcı demektir; İnfitâr Suresi 10–12. ayetlerde geçer.',
      explanation:
        'İnsanın her davranışını kaydeden değerli yazıcı meleklerin adı Kirâmen Kâtibin\'dir.'
    },
    {
      id: 'din-pq-3',
      topicId: 'din-melekler',
      type: 'true_false',
      difficulty: 'kolay',
      prompt:
        'Doğru mu, Yanlış mı?\n"Melekler nurdan yaratılmıştır; insanlar gibi yemek yerler, uyurlar ve yorulurlar."',
      correctBool: false,
      hint: 'Meleklerin temel özellikleri arasında yeme-içme ve uyuma var mıdır?',
      explanation:
        'Yanlış! Melekler nurdan yaratılmıştır ancak yemez, içmez, uyumaz ve yorulmazlar; cinsiyetleri de yoktur.'
    },
    {
      id: 'din-pq-4',
      topicId: 'din-melekler',
      type: 'matching',
      difficulty: 'kolay',
      prompt: 'Dört büyük meleği görevleriyle eşleştiriniz:',
      pairs: [
        { left: 'Cebrail (a.s.)', right: 'Peygamberlere vahiy getirmek' },
        { left: 'Mikail (a.s.)', right: 'Doğa olaylarını ve rızkı düzenlemek' },
        { left: 'İsrafil (a.s.)', right: 'Kıyamet ve diriliş için Sûr\'a üflemek' },
        { left: 'Azrail (a.s.)', right: 'Eceli gelenlerin ruhunu teslim almak' }
      ],
      hint: 'C-A-M-İ kodlamasını hatırla!',
      explanation:
        'Cebrail (vahiy), Mikail (doğa/rızık), İsrafil (Sûr\'a üflemek), Azrail (eceli gelenlerin ruhunu almak) İslam\'da dört büyük melektir.'
    },
    {
      id: 'din-pq-5',
      topicId: 'din-ahiret',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Ahiret hayatının aşamalarından hangisinde insanların dünyada yaptıkları iyilik ve kötülükler ilahi adalet terazisinde tartılır?',
      options: ['Berzah', 'Ba\'s', 'Mizan', 'Kıyamet'],
      correctIndex: 2,
      hint: 'Kelimenin sözlük anlamı "terazi / ölçü" demektir.',
      explanation:
        'Ahirette insanların amellerinin tartılacağı ilahi adalet terazisine "Mizan" denir. Berzah kabir hayatı, Ba\'s yeniden diriliş, Kıyamet ise dünyanın sonudur.'
    },
    {
      id: 'din-pq-6',
      topicId: 'din-ahiret',
      type: 'true_false',
      difficulty: 'orta',
      prompt:
        'Doğru mu, Yanlış mı?\n"Ahiret aşamalarında Haşir insanların yeniden diriltilmesini, Ba\'s ise hesap meydanında toplanmasını ifade eder."',
      correctBool: false,
      hint: 'İki kavramın tanımları yer değiştirmiş olabilir mi?',
      explanation:
        'Yanlış! Tanımlar tam tersi verilmiştir: "Ba\'s" yeniden diriliş, "Haşir" ise dirilen insanların Mahşer meydanında toplanmasıdır.'
    },
    {
      id: 'din-pq-7',
      topicId: 'din-ahiret',
      type: 'fill_blank',
      difficulty: 'orta',
      prompt:
        'Ölümle başlayıp yeniden dirilişe (Ba\'s) kadar devam eden kabir hayatı dönemine ________ âlemi denir.',
      acceptedAnswers: ['Berzah', 'berzah'],
      blankPlaceholder: 'Tek kelime yazın',
      hint: 'Sözlükte "iki şey arasındaki engel/ara dönem" anlamına gelen "B" harfli kavram.',
      explanation:
        'Ölüm ile yeniden diriliş arasındaki bekleme dönemine "Berzah" (kabir hayatı) denir.'
    },
    {
      id: 'din-pq-8',
      topicId: 'din-ahiret',
      type: 'mcq',
      difficulty: 'zor',
      prompt:
        'Aşağıdaki ifadelerden hangisi ahiret inancının insanın günlük hayatına kazandırdığı olumlu etkilerden biri DEĞİLDİR?',
      options: [
        'İnsana kul hakkından sakınma ve dürüst davranma bilinci verir.',
        'Zorluklar ve kayıplar karşısında sabırlı ve ümitli olmayı sağlar.',
        'İnsanı dünyadaki çalışmaktan ve sorumluluklardan tamamen koparır.',
        'Ölümün bir yok oluş değil, sonsuz hayata geçiş olduğunu öğreterek huzur verir.'
      ],
      correctIndex: 2,
      hint: 'İslam "Hiç ölmeyecekmiş gibi dünya için, yarın ölecekmiş gibi ahiret için çalış" dengesini öğretir.',
      explanation:
        'Ahiret inancı insanı dünyadan koparmaz; tam tersine dünya ile ahiret arasında denge kurarak daha dürüst, çalışkan ve sorumluluk sahibi olmasını sağlar.'
    },
    {
      id: 'din-pq-9',
      topicId: 'din-hac-umre',
      type: 'mcq',
      difficulty: 'kolay',
      prompt:
        'Aşağıdakilerden hangisi haccın 3 farzından biri DEĞİLDİR?',
      options: [
        'İhrama girmek',
        'Arafat\'ta vakfe yapmak',
        'Kâbe\'yi ziyaret tavafı yapmak',
        'Mina\'da şeytan taşlamak'
      ],
      correctIndex: 3,
      hint: 'Haccın 3 farzı İ-V-T kodlamasındadır!',
      explanation:
        'Haccın 3 farzı: İhrama girmek, Arafat\'ta vakfe yapmak ve Kâbe\'yi ziyaret tavafı yapmaktır. Mina\'da şeytan taşlamak ise haccın vaciplerindendir.'
    },
    {
      id: 'din-pq-10',
      topicId: 'din-hac-umre',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Aşağıdaki ibadetlerden hangisi hem HACDA hem de UMREDE ortak olarak yapılır?',
      options: [
        'Arafat\'ta vakfe yapmak',
        'Safa ile Merve tepeleri arasında sa\'y yapmak',
        'Mina\'da şeytan taşlamak',
        'Müzdelife\'de vakfe yapmak'
      ],
      correctIndex: 1,
      hint: 'Umre sadece ihram, tavaf, sa\'y ve tıraş olmakla tamamlanır.',
      explanation:
        'İhram, tavaf ve sa\'y hem hacda hem umrede ortaktır. Arafat vakfesi, Müzdelife vakfesi ve şeytan taşlama ise yalnızca hac ibadetinde vardır.'
    },
    {
      id: 'din-pq-11',
      topicId: 'din-hac-umre',
      type: 'matching',
      difficulty: 'orta',
      prompt: 'Hac ibadetiyle ilgili kavramları doğru tanımlarıyla eşleştiriniz:',
      pairs: [
        { left: 'Şavt', right: 'Kâbe etrafında bir kez dönmek' },
        { left: 'Sa\'y', right: 'Safa ile Merve arasında 7 kez yürümek' },
        { left: 'Mikat', right: 'İhrama girme sınır bölgeleri' },
        { left: 'Vakfe', right: 'Arafat\'ta bir süre durup dua etmek' }
      ],
      hint: '7 şavt bir tavaf eder; Mikat ise sınır demektir.',
      explanation:
        'Şavt (Kâbe etrafında 1 dönüş), Sa\'y (Safa–Merve arası 7 yürüyüş), Mikat (ihrama girme sınırları), Vakfe (Arafat\'ta durup dua etmek).'
    },
    {
      id: 'din-pq-12',
      topicId: 'din-hac-umre',
      type: 'fill_blank',
      difficulty: 'kolay',
      prompt:
        'Hacerü\'l-Esved hizasından başlayarak Kâbe\'nin etrafında 7 kez (7 şavt) dönmeye ________ denir.',
      acceptedAnswers: ['Tavaf', 'tavaf'],
      blankPlaceholder: 'Tek kelime yazın',
      hint: 'Haccın 3 farzından biridir (İ-V-T kodlamasındaki T!).',
      explanation:
        'Kâbe\'nin etrafında 7 şavt dönülerek yapılan ibadete "Tavaf" denir.'
    },
    {
      id: 'din-pq-13',
      topicId: 'din-kurban',
      type: 'mcq',
      difficulty: 'orta',
      prompt:
        'Bir dileğinin gerçekleşmesi üzerine Allah\'a verdiği sözü yerine getirmek için ADAK KURBANI kesen Ahmet Bey\'in, bu kurbanın etiyle ilgili nasıl davranması gerekir?',
      options: [
        'Etin üçte birini kendi ailesiyle yiyebilir.',
        'Etin tamamını anne-babası ve çocuklarıyla paylaşmalıdır.',
        'Kendisi, eşi, anne-babası ve çocukları yiyemez; tamamını ihtiyaç sahiplerine dağıtmalıdır.',
        'Sadece komşularına ve kendi çocuklarına ikram etmelidir.'
      ],
      correctIndex: 2,
      hint: 'Adak kurbanının en önemli kuralını hatırla: Adayan kişi ve yakın ailesi yiyebilir mi?',
      explanation:
        'Adak kurbanının etinden adak sahibi, eşi, anne-babası, dede-ninesi, çocukları ve torunları yiyemez; etin tamamı ihtiyaç sahiplerine dağıtılır.'
    },
    {
      id: 'din-pq-14',
      topicId: 'din-kurban',
      type: 'mcq',
      difficulty: 'zor',
      prompt:
        'Kurbanlık hayvanların yaş ve ortaklık şartlarına göre aşağıdakilerden hangisi DOĞRUDUR?',
      options: [
        '1 yaşındaki bir koyuna 3 kişi ortak olup kurban kesebilir.',
        '2 yaşını doldurmuş bir sığıra en fazla 7 kişi ortak olabilir.',
        '1 yaşındaki bir dana 5 kişi tarafından ortak kesilebilir.',
        'Kurban Bayramı\'nda maddi gücü yetenler tavuk veya hindi kesebilir.'
      ],
      correctIndex: 1,
      hint: 'Küçükbaş (koyun/keçi) → 1 kişi; Büyükbaş (sığır/manda) → en az 2 yaş ve en fazla 7 kişi!',
      explanation:
        'Sığır ve manda en az 2 yaşında olmalı ve en fazla 7 kişi ortak kesebilir. Koyun sadece 1 kişi içindir; dana en az 2 yaşında olmalıdır; kümes hayvanları kurban olmaz.'
    },
    {
      id: 'din-pq-15',
      topicId: 'din-kurban',
      type: 'true_false',
      difficulty: 'orta',
      prompt:
        'Doğru mu, Yanlış mı?\n"Yeni doğan çocuk için Allah\'a şükür amacıyla kesilen sünnet kurbana Akika kurbanı denir."',
      correctBool: true,
      hint: 'Yeni doğan bebek → Akika!',
      explanation:
        'Doğru! Yeni dünyaya gelen çocuk için Allah\'a şükretmek amacıyla kesilen kurbana "Akika kurbanı" denir.'
    },
    {
      id: 'din-pq-16',
      topicId: 'din-kurban',
      type: 'matching',
      difficulty: 'orta',
      prompt: 'Kurban çeşitlerini doğru açıklamalarıyla eşleştiriniz:',
      pairs: [
        { left: 'Udhiyye Kurbanı', right: 'Kurban Bayramı\'nda zenginlere vacip olan kurban' },
        { left: 'Akika Kurbanı', right: 'Yeni doğan çocuk için şükür amacıyla kesilen kurban' },
        { left: 'Adak Kurbanı', right: 'Bir dilek için söz verilen ve sahibinin yiyemediği kurban' },
        { left: 'Şükür Kurbanı', right: 'Güzel bir nimete kavuşunca teşekkür için kesilen kurban' }
      ],
      hint: 'Udhiyye = Bayram kurbanı demektir.',
      explanation:
        'Udhiyye (bayram kurbanı), Akika (yeni doğan çocuk için), Adak (söz verilen ve sahibi yiyemeyen), Şükür (nimete teşekkür için) temel kurban çeşitleridir.'
    },
    {
      id: 'din-pq-17',
      topicId: 'din-kurban',
      type: 'fill_blank',
      difficulty: 'zor',
      prompt:
        'Hz. İbrahim ile oğlu Hz. İsmail\'in (a.s.) birlikte yeniden inşa ettiği, Müslümanların kıblesi olan kutsal mekân ________\'dir.',
      acceptedAnswers: ['Kâbe', 'Kabe', 'kâbe', 'kabe'],
      blankPlaceholder: 'Kutsal mekânın adını yazın',
      hint: 'Mekke\'de bulunan ve hacıların etrafında tavaf ettiği kutsal yapı.',
      explanation:
        'Hz. İbrahim ve oğlu Hz. İsmail (a.s.), Allah\'ın emriyle Mekke\'deki Kâbe\'nin temellerini yükseltip yeniden inşa etmişlerdir.'
    },
    {
      id: 'din-pq-18',
      topicId: 'din-ahlak',
      type: 'mcq',
      difficulty: 'kolay',
      prompt:
        'Sınav haftasında bilgisayar oyunu oynamayı çok istemesine rağmen zamanını planlayıp oyunu kapatan ve dersine odaklanan Zeynep, aşağıdaki güzel ahlaki davranışlardan en çok hangisini sergilemiştir?',
      options: ['Öz denetim', 'Misafirperverlik', 'Cömertlik', 'Vatanseverlik'],
      correctIndex: 0,
      hint: 'Kendi istek ve duygularını kontrol edebilme becerisine ne ad verilir?',
      explanation:
        'İnsanın kendi isteklerini, öfkesini ve davranışlarını bilinçli olarak kontrol edebilmesi "öz denetim"dir.'
    },
    {
      id: 'din-pq-19',
      topicId: 'din-ahlak',
      type: 'true_false',
      difficulty: 'zor',
      prompt:
        'Doğru mu, Yanlış mı?\n"Felak Suresi Kur\'an-ı Kerim\'in 113. suresidir ve Nâs Suresi ile birlikte Muavvizeteyn (iki sığınma suresi) olarak anılır."',
      correctBool: true,
      hint: '113 = Felak, 114 = Nâs; ikisi birlikte sığınma sureleridir.',
      explanation:
        'Doğru! Kur\'an\'ın son iki suresi olan Felak (113) ve Nâs (114) surelerine, Allah\'a sığınmayı öğrettikleri için "Muavvizeteyn" denir.'
    },
    {
      id: 'din-pq-20',
      topicId: 'din-ahlak',
      type: 'matching',
      difficulty: 'zor',
      prompt: '1. dönem surelerini ve peygamberlerini ilgili özellikleriyle eşleştiriniz:',
      pairs: [
        { left: 'Nâs Suresi', right: 'Vesvesecinin şerrinden sığınma (114. sure, 6 ayet)' },
        { left: 'Felak Suresi', right: 'Sabahın Rabbine hasetçinin şerrinden sığınma (113. sure)' },
        { left: 'Hz. İsmail (a.s.)', right: 'Zemzem mucizesi ve Kâbe\'nin inşası' },
        { left: 'Hz. Salih (a.s.)', right: 'Semûd kavmi ve kayadan çıkan dişi deve mucizesi' }
      ],
      hint: 'Semûd kavmi → Hz. Salih, Zemzem → Hz. İsmail, Felak → sabah aydınlığı (113).',
      explanation:
        '1. dönem ünitelerinin temel sure ve peygamber eşleştirmeleri: Nâs (1. Ünite), Hz. İsmail (2. Ünite), Hz. Salih ve Felak (3. Ünite).'
    }
  ],
  examScenarios: [
    {
      id: 'din-exam-1',
      title: 'MEB Senaryo 1 - Açık Uçlu & Klasik Yazılı',
      subtitle: 'MEB ÖDSGM ortak yazılı formatında 8 açık uçlu ve kısa cevaplı soru',
      durationMinutes: 40,
      difficulty: 'Standart MEB',
      scenarioNote:
        'MEB 7. Sınıf Din Kültürü ve Ahlak Bilgisi 1. Dönem 2. Yazılı konu-soru dağılım tablosuna uygun (Melek-Ahiret, Hac-Umre-Kurban ağırlıklı ve Ahlaki Davranışlar) tam 100 puanlık açık uçlu yazılı.',
      questions: [
        {
          id: 'din-e1-q1',
          number: 1,
          points: 12,
          kazanim: '7.1.2 — Melekleri özellikleri ve görevlerine göre sınıflandırır',
          format: 'short_answer',
          prompt:
            '"Şunu iyi bilin ki üzerinizde bekçiler, değerli yazıcılar vardır; onlar yapmakta olduklarınızı bilir." (İnfitâr suresi, 10–12. ayetler)\n\n1) Ayette söz edilen, iyilik ve kötülüklerimizi kaydeden meleklerin adı nedir?\n2) Dört büyük melekten ikisinin adını ve görevini yazınız.',
          modelAnswer:
            '1) Kirâmen Kâtibin melekleri.\n2) Örnek: Cebrail (a.s.) Allah\'tan peygamberlere vahiy getirir; Mikail (a.s.) doğa olaylarını ve rızkı Allah\'ın izniyle düzenler. (Azrail: eceli gelenlerin ruhunu alır; İsrafil: Sûr\'a üfler.)',
          rubricItems: [
            { label: '1. bölüm: Kirâmen Kâtibin adını doğru yazma', points: 4 },
            { label: '2. bölüm: Birinci büyük meleğin adını ve görevini doğru yazma', points: 4 },
            { label: '2. bölüm: İkinci büyük meleğin adını ve görevini doğru yazma', points: 4 }
          ],
          hint: 'C-A-M-İ kodlamasından istediğin iki büyük meleği seçebilirsin!'
        },
        {
          id: 'din-e1-q2',
          number: 2,
          points: 12,
          kazanim: '7.1.3 & 7.1.4 — Ahiret inancının davranışlara etkisi ve ahiret aşamaları',
          format: 'open_ended',
          prompt:
            '1) Ahiret inancına sahip olan bir insanın günlük yaşamında sergileyeceği olumlu davranışlardan iki tanesini yazınız.\n2) Ahiret aşamalarından "Berzah" ve "Mizan" kavramlarını kısaca tanımlayınız.',
          modelAnswer:
            '1) Her davranışından sorumlu olduğunu bildiği için dürüst olur, kul hakkına girmez; zorluklara karşı sabırlı ve ümitli olur.\n2) Berzah: Ölüm ile yeniden diriliş arasındaki kabir hayatı dönemidir. Mizan: Ahirette iyilik ve kötülüklerin tartılacağı ilahi adalet terazisidir.',
          rubricItems: [
            { label: '1. bölüm: Ahiret inancının davranışlara 2 olumlu etkisini açıklama (3+3)', points: 6 },
            { label: '2. bölüm: Berzah kavramını doğru tanımlama', points: 3 },
            { label: '2. bölüm: Mizan kavramını doğru tanımlama', points: 3 }
          ],
          hint: 'Berzah = kabir hayatı, Mizan = ilahi adalet terazisi!'
        },
        {
          id: 'din-e1-q3',
          number: 3,
          points: 15,
          kazanim: '7.2.2 — Haccın yapılışını ve farzlarını özetler',
          format: 'open_ended',
          prompt:
            'Hac ibadetinin geçerli olması için mutlaka yerine getirilmesi gereken 3 FARZINI yazınız ve her birini birer cümleyle kısaca açıklayınız.',
          modelAnswer:
            '1) İhrama girmek: Mikat sınırında hacca niyet ederek normalde helal olan bazı davranışlardan sakınmak (erkeklerin dikişsiz iki beyaz örtüye bürünmesi).\n2) Arafat\'ta vakfe yapmak: Arefe günü öğleden bayram sabahına kadar bir süre Arafat\'ta durup dua ve ibadet etmek.\n3) Kâbe\'yi ziyaret tavafı yapmak: Kâbe\'nin etrafında Hacerü\'l-Esved\'den başlayarak 7 şavt (7 kez) dönmek.',
          rubricItems: [
            { label: 'İhrama girmek farzını yazma ve doğru açıklama', points: 5 },
            { label: 'Arafat\'ta vakfe yapmak farzını yazma ve doğru açıklama', points: 5 },
            { label: 'Ziyaret tavafı yapmak farzını yazma ve doğru açıklama', points: 5 }
          ],
          hint: 'İ-V-T kodlamasını (İhram – Vakfe – Tavaf) hatırla!'
        },
        {
          id: 'din-e1-q4',
          number: 4,
          points: 15,
          kazanim: '7.2.3 — Umre ibadetini ve hac ile farklarını açıklar',
          format: 'open_ended',
          prompt:
            'Hac ve Umre ibadetleri arasındaki ÜÇ temel farkı maddeler hâlinde açıklayınız.',
          modelAnswer:
            '1) Dini Hükmü: Hac şartları taşıyan Müslümanlara farzdır; umre ise sünnettir.\n2) Zamanı: Hac yalnızca yılın belirli günlerinde (Zilhicce ayı, Arefe ve Kurban Bayramı) yapılır; umre ise Arefe ve Kurban Bayramı günleri dışında yılın her zamanı yapılabilir.\n3) İbadet Unsurları: Hacda Arafat vakfesi, Müzdelife, Mina\'da şeytan taşlama ve hac kurbanı vardır; umrede bunlar yoktur (ihram, tavaf, sa\'y ve tıraş ile yapılır).',
          rubricItems: [
            { label: 'Dini hüküm farkını doğru yazma (farz / sünnet)', points: 5 },
            { label: 'Yapılış zamanı farkını doğru yazma (belirli günler / yıl boyu)', points: 5 },
            { label: 'Yapılış/ibadet unsuru farkını doğru yazma (Arafat, şeytan taşlama, kurban)', points: 5 }
          ],
          hint: 'Hüküm, Zaman ve Yapılış (Arafat/Şeytan Taşlama/Kurban) başlıklarıyla yaz.'
        },
        {
          id: 'din-e1-q5',
          number: 5,
          points: 12,
          kazanim: '7.2.4 — Kurban ibadetini toplumsal yardımlaşma açısından değerlendirir',
          format: 'open_ended',
          prompt:
            '1) Kurban etinin üçe bölünerek yoksullarla, komşularla ve akrabalarla paylaşılmasının toplumsal dayanışmaya iki katkısını açıklayınız.\n2) Adak kurbanının etinin paylaşım kuralı bayram kurbanından nasıl ayrılır?',
          modelAnswer:
            '1) İhtiyaç sahibi ailelerin evine et girer; zengin ile yoksul arasında sevgi, merhamet ve kardeşlik bağları güçlenir, toplumsal birlik artar.\n2) Bayram kurbanından sahibi ve ailesi yiyebilirken, adak kurbanının etinden adak sahibi, eşi, anne-babası, dede-ninesi, çocukları ve torunları yiyemez; tamamı ihtiyaç sahiplerine dağıtılır.',
          rubricItems: [
            { label: 'Toplumsal dayanışmaya birinci katkıyı anlamlı açıklama', points: 4 },
            { label: 'Toplumsal dayanışmaya ikinci katkıyı anlamlı açıklama', points: 4 },
            { label: 'Adak kurbanı paylaşım kuralını doğru belirtme', points: 4 }
          ],
          hint: 'Adak kurbanında kimlerin yiyemediğini net biçimde belirt.'
        },
        {
          id: 'din-e1-q6',
          number: 6,
          points: 12,
          kazanim: '7.2.5 & 7.2.6 — Hz. İsmail\'i (a.s.) ve En\'âm Suresi 162. ayeti tanır',
          format: 'short_answer',
          prompt:
            '1) En\'âm Suresi 162. ayetin Türkçe anlamını yazınız.\n2) Hz. İsmail\'in (a.s.) hayatından hac ve kurban ibadetleriyle bağlantılı iki olayı kısaca yazınız.',
          modelAnswer:
            '1) "De ki: Şüphesiz benim namazım, kurbanım (ibadetlerim), hayatım ve ölümüm hepsi âlemlerin Rabbi Allah içindir."\n2) Babası Hz. İbrahim ile Kâbe\'yi yeniden inşa etmesi; çocukluğunda annesi Hz. Hacer ile yaşadığı Zemzem suyu ve Safa-Merve (Sa\'y) hadisesi; kurban imtihanında Allah\'a tam teslimiyet göstermesi.',
          rubricItems: [
            { label: 'En\'âm 162. ayetin anlamını doğru yazma (namaz, kurban, hayat, ölüm)', points: 6 },
            { label: 'Hz. İsmail\'in hayatından hac/kurbanla ilgili iki olayı doğru belirtme (3+3)', points: 6 }
          ],
          hint: 'En\'âm 162: Namazım, kurbanım, hayatım ve ölümüm → âlemlerin Rabbi Allah içindir!'
        },
        {
          id: 'din-e1-q7',
          number: 7,
          points: 12,
          kazanim: '7.3.1 — Güzel ahlaki tutum ve davranışları örneklerle açıklar',
          format: 'open_ended',
          prompt:
            'Güzel ahlaki tutumlardan "öz denetim" ve "sabır" kavramlarını tanımlayınız ve her birine günlük okul/aile hayatından birer örnek veriniz.',
          modelAnswer:
            '• Öz denetim: Kişinin duygu, öfke ve isteklerini kontrol edebilmesidir. Örnek: Öfkelendiğinde arkadaşına kırıcı söz söylememek veya ders çalışmak için oyunu bırakabilmek.\n• Sabır: Zorluklar karşısında pes etmeden, sızlanmadan direnç ve kararlılık göstermektir. Örnek: Zor bir matematik konusunu hemen bırakmayıp tekrar çalışarak öğrenmek.',
          rubricItems: [
            { label: 'Öz denetim tanımı ve uygun günlük hayat örneği (3+3)', points: 6 },
            { label: 'Sabır tanımı ve uygun günlük hayat örneği (3+3)', points: 6 }
          ],
          hint: 'Sabır pasif beklemek değil, zorluklara rağmen vazgeçmeden çabalamaktır.'
        },
        {
          id: 'din-e1-q8',
          number: 8,
          points: 10,
          kazanim: '7.1.7 & 7.3.3 — Felak ve Nâs surelerini ve anlamlarını yorumlar',
          format: 'short_answer',
          prompt:
            '1) Felak Suresi\'nde hangi kötülüklerden Allah\'a sığınılmaktadır? Üç tanesini yazınız.\n2) "Muavvizeteyn" kavramı hangi iki surenin ortak adıdır ve ne anlama gelir?',
          modelAnswer:
            '1) Yarattığı şeylerin şerrinden, karanlığı çöktüğü zaman gecenin şerrinden, düğümlere üfleyen büyücülerin şerrinden, haset ettiği zaman hasetçinin şerrinden (herhangi üçü).\n2) Felak ve Nâs surelerinin ortak adıdır; "iki sığınma suresi" anlamına gelir.',
          rubricItems: [
            { label: '1. bölüm: Felak Suresi\'ndeki şerlerden üçünü doğru yazma (2+2+2)', points: 6 },
            { label: '2. bölüm: Muavvizeteyn\'in Felak & Nâs sureleri olduğunu ve anlamını yazma', points: 4 }
          ],
          hint: 'Felak = 113. sure, Nâs = 114. sure.'
        }
      ]
    },
    {
      id: 'din-exam-2',
      title: 'MEB Senaryo 2 - Karma & Zorlayıcı Prova',
      subtitle: 'Çoktan seçmeli, boşluk doldurma, doğru-yanlış ve açık uçlu 9 soruluk okul provası',
      durationMinutes: 40,
      difficulty: 'Zorlayıcı Prova',
      scenarioNote:
        'Tüm 1. dönem ünitelerini (Melek-Ahiret, Hac-Umre-Kurban, Ahlaki Davranışlar) kapsayan, kavramsal ayrımları ve ayet/sure yorumlamayı ölçen 100 puanlık karma yazılı provası.',
      questions: [
        {
          id: 'din-e2-q1',
          number: 1,
          points: 10,
          kazanim: '7.1.4 — Ahiret hayatının aşamalarını sırasıyla açıklar',
          format: 'mcq',
          prompt:
            'Ahiret hayatının aşamaları gerçekleşme sırasına göre hangi seçenekte DOĞRU verilmiştir?',
          options: [
            'Ölüm → Kıyamet → Berzah → Ba\'s → Mizan',
            'Ölüm → Berzah → Kıyamet → Ba\'s → Haşir → Mizan',
            'Ölüm → Berzah → Haşir → Ba\'s → Kıyamet → Mizan',
            'Ölüm → Ba\'s → Berzah → Kıyamet → Haşir → Mizan'
          ],
          correctIndex: 1,
          modelAnswer: 'B) Ölüm → Berzah → Kıyamet → Ba\'s → Haşir → Mizan',
          hint: 'Ö-B-K-B-H-M-C kodlamasını kullan!'
        },
        {
          id: 'din-e2-q2',
          number: 2,
          points: 10,
          kazanim: '7.2.2 — Hac ve umre kavramlarını doğru kullanır',
          format: 'fill_blank',
          prompt:
            'Hac ve umrede Hz. Hacer\'in su arayışının hatırası olarak Safa ile Merve tepeleri arasında 4 gidiş, 3 dönüş olmak üzere toplam 7 kez yürümeye ________ denir.',
          acceptedAnswers: ["Sa'y", 'Say', "sa'y", 'say'],
          modelAnswer: "Sa'y",
          hint: 'Safa ile Merve → S harfiyle başlayan 3 harfli kavram!'
        },
        {
          id: 'din-e2-q3',
          number: 3,
          points: 10,
          kazanim: '7.2.4 — Kurbanlık hayvanların ortaklık şartlarını bilir',
          format: 'true_false',
          prompt:
            'Doğru mu, Yanlış mı?\n"Kurban Bayramı\'nda 1 yaşını doldurmuş bir koyunu 3 kişi ortaklaşa kurban edebilir."',
          correctBool: false,
          modelAnswer: 'Yanlış (False) — Koyun ve keçi yalnızca 1 kişi adına kesilebilir; ortaklık (en fazla 7 kişi) sadece büyükbaş hayvanlarda (sığır, manda, deve) geçerlidir.',
          hint: 'Küçükbaş hayvanlara birden fazla kişi ortak olabilir mi?'
        },
        {
          id: 'din-e2-q4',
          number: 4,
          points: 10,
          kazanim: '7.3.2 — Hz. Salih\'in (a.s.) hayatını ana hatlarıyla tanır',
          format: 'mcq',
          prompt:
            'Kayaları oyarak sağlam evler yapan, ancak kibirlenip putlara tapan Semûd kavmine gönderilen ve kendisine mucize olarak kayadan çıkan bir dişi deve verilen peygamber kimdir?',
          options: ['Hz. İsmail (a.s.)', 'Hz. İsa (a.s.)', 'Hz. Salih (a.s.)', 'Hz. Şuayb (a.s.)'],
          correctIndex: 2,
          modelAnswer: 'C) Hz. Salih (a.s.)',
          hint: 'Semûd kavmi + dişi deve mucizesi!'
        },
        {
          id: 'din-e2-q5',
          number: 5,
          points: 12,
          kazanim: '7.1.1 & 7.1.2 — Varlıklar âlemi ve meleklerin özellikleri',
          format: 'short_answer',
          prompt:
            '1) Duyularla algılanabilen (görülen) varlıklara 2, algılanamayan (görülemeyen) varlıklara 2 örnek yazınız.\n2) Meleklerin insanlardan ayrılan 2 temel özelliğini yazınız.',
          modelAnswer:
            '1) Görülen: İnsan, bitki (veya hayvan, dağlar). Görülemeyen: Melek, cin (veya ruh, şeytan).\n2) Melekler nurdan yaratılmıştır, yemez-içmez-uyumazlar, cinsiyetleri yoktur ve asla günah işlemezler (herhangi ikisi).',
          rubricItems: [
            { label: 'Görülen varlıklara 2 doğru örnek', points: 4 },
            { label: 'Görülemeyen varlıklara 2 doğru örnek', points: 4 },
            { label: 'Meleklerin insanlardan ayrılan 2 temel özelliği', points: 4 }
          ],
          hint: 'Görülemeyen varlıklar: melek, cin, ruh, şeytan.'
        },
        {
          id: 'din-e2-q6',
          number: 6,
          points: 12,
          kazanim: '7.2.1 — Haccın şartlarını ve toplumsal eşitlik boyutunu yorumlar',
          format: 'open_ended',
          prompt:
            '1) Haccın bir Müslümana farz olması için gereken şartlardan dördünü yazınız.\n2) Hacda herkesin aynı sade beyaz ihrama bürünmesinin Müslümanlar arasındaki eşitlik ve kardeşlik bilincine katkısını kısaca açıklayınız.',
          modelAnswer:
            '1) Müslüman olmak, akıllı ve ergen (baliğ) olmak, sağlıklı olmak, maddi gücü yerinde olmak (ayrıca: hür olmak, yol güvenliği bulunmak).\n2) İhram; zengin-fakir, makam-mevki, ırk ve dil farkını ortadan kaldırır; Allah katında tüm insanların eşit ve kardeş olduğu bilincini yaşatır.',
          rubricItems: [
            { label: '1. bölüm: Haccın farz olma şartlarından dördünü doğru yazma (2×4)', points: 8 },
            { label: '2. bölüm: İhramın eşitlik ve kardeşlik bilincine katkısını yorumlama', points: 4 }
          ],
          hint: 'Şartlarda akıl/ergenlik, sağlık ve maddi imkânı mutlaka belirt.'
        },
        {
          id: 'din-e2-q7',
          number: 7,
          points: 12,
          kazanim: '7.2.4 — Kurbanlık hayvanların tür, yaş ve hisse kurallarını bilir',
          format: 'open_ended',
          prompt:
            'Kurban kesilebilecek hayvanları 3 grupta (koyun-keçi, sığır-manda, deve) sınıflandırarak her grubun EN AZ YAŞ şartını ve EN FAZLA ORTAKLIK (kişi) sayısını yazınız.',
          modelAnswer:
            '1) Koyun ve Keçi: En az 1 yaşında (koyun 6 ayı doldurup 1 yaşındaymış gibi gösterişliyse kesilebilir) — En fazla 1 kişi.\n2) Sığır ve Manda: En az 2 yaşında — En fazla 7 kişi ortak.\n3) Deve: En az 5 yaşında — En fazla 7 kişi ortak.',
          rubricItems: [
            { label: 'Koyun-keçi grubu: yaş ve kişi sayısını doğru yazma', points: 4 },
            { label: 'Sığır-manda grubu: yaş ve kişi sayısını doğru yazma', points: 4 },
            { label: 'Deve grubu: yaş ve kişi sayısını doğru yazma', points: 4 }
          ],
          hint: 'Yaşlar: 1 – 2 – 5 | Kişi sayıları: 1 – 7 – 7!'
        },
        {
          id: 'din-e2-q8',
          number: 8,
          points: 14,
          kazanim: '7.2.4 & 7.2.6 — Kurban çeşitleri ve En\'âm 162. ayeti yorumlama',
          format: 'open_ended',
          prompt:
            '1) Bayram (Udhiyye), Akika ve Adak kurbanlarının ne amaçla kesildiğini birer cümleyle açıklayınız.\n2) En\'âm Suresi 162. ayetin ("Şüphesiz benim namazım, kurbanım, hayatım ve ölümüm hepsi âlemlerin Rabbi Allah içindir.") ibadet bilincimize verdiği ana mesajı yorumlayınız.',
          modelAnswer:
            '1) Udhiyye (Bayram) Kurbanı: Kurban Bayramı\'nda maddi durumu yerinde olanların Allah rızası için kestiği vacip kurbandır. Akika Kurbanı: Yeni doğan çocuk için Allah\'a şükür amacıyla kesilir. Adak Kurbanı: Bir dileğin gerçekleşmesi şartıyla veya şartsız olarak Allah\'a söz verilen kurbandır.\n2) Ana mesaj: İbadetler ve tüm yaşam gösteriş için değil, samimiyetle (ihlasla) yalnızca Allah\'ın rızasını kazanmak için yapılmalıdır.',
          rubricItems: [
            { label: 'Udhiyye (Bayram) kurbanını doğru açıklama', points: 3 },
            { label: 'Akika kurbanını doğru açıklama', points: 3 },
            { label: 'Adak kurbanını doğru açıklama', points: 3 },
            { label: 'En\'âm 162. ayetin ihlas / Allah rızası mesajını doğru yorumlama', points: 5 }
          ],
          hint: 'Ayetteki temel vurgu: İhlas (sadece Allah rızası için yapmak)!'
        },
        {
          id: 'din-e2-q9',
          number: 9,
          points: 10,
          kazanim: '7.1.7 — Nâs Suresi\'nin anlamını ve mesajını yorumlar',
          format: 'short_answer',
          prompt:
            '1) Nâs Suresi\'nin ilk üç ayetinde Allah\'ın hangi üç sıfatı/unvanı geçmektedir? Yazınız.\n2) Surede insanın hangi kötülükten Allah\'a sığınması istenmektedir?',
          modelAnswer:
            '1) İnsanların Rabbi (Rabbin-nâs), insanların Meliki/Hükümdarı (Melikin-nâs) ve insanların İlâhı (İlâhin-nâs).\n2) Cinlerden ve insanlardan gelerek insanların kalplerine (göğüslerine) kötü düşünceler fısıldayan sinsi vesvesecinin şerrinden sığınması istenmektedir.',
          rubricItems: [
            { label: '1. bölüm: Rab, Melik ve İlâh sıfatlarını doğru yazma (2+2+2)', points: 6 },
            { label: '2. bölüm: Vesvesecinin (cin ve insanlardan gelen kötü fısıltıların) şerrinden sığınmayı yazma', points: 4 }
          ],
          hint: 'Kul eûzü bi-Rabbin-nâs, Melikin-nâs, İlâhin-nâs!'
        }
      ]
    }
  ]
};

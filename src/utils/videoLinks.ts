import { SubjectData, TopicSection, TopicVideoLink } from '../types/curriculum';

function cleanTopicQueryTitle(title: string): string {
  return title
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[&•—–:]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function ytSearchUrl(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

export function getTopicVideoLinks(
  subject: SubjectData,
  topic: TopicSection
): TopicVideoLink[] {
  const links: TopicVideoLink[] = [];
  const seenUrls = new Set<string>();

  const pushUnique = (item: TopicVideoLink) => {
    if (!item.url || seenUrls.has(item.url)) return;
    seenUrls.add(item.url);
    links.push(item);
  };

  // 1. Respect any curated per-topic videoLinks first
  if (Array.isArray(topic.videoLinks)) {
    for (const v of topic.videoLinks) {
      pushUnique(v);
    }
  }

  const cleanTitle = cleanTopicQueryTitle(topic.title);

  // Special handling for the 24 Konuşma / Araştırma Sınavı Konusu guide
  if (topic.id === 'tr-konusma-24-konu') {
    pushUnique({
      title: 'Konuşma Sınavı & Sunum Teknikleri',
      channel: 'YouTube • MEB 7. Sınıf',
      url: ytSearchUrl('7. sınıf türkçe konuşma sınavı sunum teknikleri'),
      kind: 'lesson',
    });
    pushUnique({
      title: 'Tonguç 7. Sınıf Konuşma Sınavı İpuçları',
      channel: 'Tonguç 7. Sınıf',
      url: ytSearchUrl('tonguç 7. sınıf türkçe konuşma sınavı'),
      kind: 'lesson',
    });
    pushUnique({
      title: 'Örnek Konuşma Sınavı Konuları & Anlatım',
      channel: 'YouTube • Yazılı Hazırlık',
      url: ytSearchUrl('7. sınıf türkçe 1. dönem konuşma sınavı örnekleri'),
      kind: 'exam',
    });
    return links;
  }

  // 2. Main Konu Anlatım Videosu
  pushUnique({
    title: `${cleanTitle} — Konu Anlatımı`,
    channel: 'YouTube • MEB 7. Sınıf',
    url: ytSearchUrl(`7. sınıf ${subject.name} ${cleanTitle} konu anlatımı`),
    kind: 'lesson',
  });

  // 3. Tonguç 7. Sınıf Anlatımı
  pushUnique({
    title: `Tonguç 7. Sınıf: ${cleanTitle}`,
    channel: 'Tonguç 7. Sınıf',
    url: ytSearchUrl(`tonguç 7. sınıf ${subject.shortName} ${cleanTitle}`),
    kind: 'lesson',
  });

  // 4. Yazılı Soru Çözümü (for Matematik, include Yüzde Yüz Sorular fasikül channel directly too!)
  if (subject.id === 'matematik') {
    pushUnique({
      title: `Yüzde Yüz Sorular — ${cleanTitle}`,
      channel: 'Yüzde Yüz Sorular • Fasikül Kanalı',
      url: `https://www.youtube.com/@y%C3%BCzdey%C3%BCzsorular/search?query=${encodeURIComponent(
        cleanTitle
      )}`,
      kind: 'exam',
    });
  }

  pushUnique({
    title: `${cleanTitle} — Yazılı Soru Çözümü`,
    channel:
      subject.id === 'matematik'
        ? 'Yüzde Yüz Sorular & Yazılı Çözüm'
        : 'YouTube • Yazılı Hazırlık',
    url: ytSearchUrl(
      `7. sınıf ${subject.name} ${cleanTitle} 1. dönem 2. yazılı soru çözümü`
    ),
    kind: 'exam',
  });

  return links;
}

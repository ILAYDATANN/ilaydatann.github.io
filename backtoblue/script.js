(() => {
  'use strict';

  document.documentElement.classList.add('js-enabled');

  /* ========================================================================
     MERKEZİ KAMPANYA VERİLERİ
     ======================================================================== */
  const CAMPAIGN_DATA = {
    links: {
      surveyUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfhXdjur_628ESdJtoWD8TY5vjHFNelkQIwd8yEqq90uDvbqw/viewform?usp=header',
      instagramUrl: 'https://instagram.com/',
      linkedinUrl: 'https://linkedin.com/',
      email: 'backtoblue.izmir@example.com'
    },

    survey: {
      target: 400,
      fallbackCount: 417,
      sheetCsvUrl: ''
    },

    /* Haberler kısmı orijinal haliyle korundu */
    news: [
      {
        tag: 'Bilimsel İzleme',
        date: '2015 – 2026 Verileri',
        title: 'Gediz Deltası’nda Mevsimsel Debi ve İz Element Dinamikleri',
        summary: 'Akademik sediment araştırmaları (Uluturhan-Suzer vd., 2015) ile havza izleme raporlarında (2026), yağışların azaldığı yaz dönemlerinde krom, kurşun ve çinko parametrelerinin artış gösterdiği ortaya konuyor.',
        source: 'Akademik & Havza Verileri'
      },
      {
        tag: 'Havza Ekolojisi',
        date: 'Ocak–Şubat 2026',
        title: '23 Örnekleme Noktasında Bütüncül Su Kalitesi İzlemesi',
        summary: 'Gediz ana yatağı, Ağıldere ve Nif Çayı eksenindeki 23 noktada yapılan aylık bilimsel analizlerde besin tuzları (azot/fosfor) ve iletkenlik değişimleri düzenli olarak takip ediliyor.',
        source: 'Havza İzleme Bülteni'
      },
      {
        tag: 'Kurumsal Diyalog',
        date: '2050 Vizyonu',
        title: 'İzmir Kent Konseyi ile Bilimsel İletişim Köprüsü',
        summary: 'İzmir’in 2050 Sıfır Kirlilik ve Dirençli Kent vizyonu doğrultusunda akademik bulgular ve saha anketi sonuçları kentlilerle buluşturuluyor.',
        source: 'Kampanya Duyurusu'
      },
      {
        tag: 'Saha Araştırması',
        date: '417 Geçerli Katılım',
        title: 'Çiğli, Karşıyaka, Menemen ve Foça’da Kıyı Algısı Araştırması',
        summary: '4 kıyı ve havza ilçesinde yürütülen saha çalışmasıyla kent sakinlerinin günlük yaşam kalitesi ve bilimsel veri beklentileri analiz ediliyor.',
        source: 'Back to Blue Araştırması'
      }
    ],

    districts: {
      cigli: {
        lat: 38.495,
        lng: 26.941,
        coords: '38.4950° K · 26.9410° D',
        tag: 'Gediz Deltası & Ramsar Alanı · Çiğli',
        title: 'Çiğli & Gediz Deltası Kıyı Hattı',
        summary: 'Uluslararası öneme sahip Ramsar sulak alanı, Homa Dalyanı ve İzmir Kuş Cenneti’nin yer aldığı eşsiz biyoçeşitlilik koridoru.',
        metrics: [
          { label: 'Koruma Statüsü', value: 'Ramsar Sulak Alanı' },
          { label: 'Günlük Yaşam Etkisi', value: '%89,4 Etkileniyor' },
          { label: 'Anket Katılımı', value: '113 Yanıt (%29,4)' }
        ],
        audio: {
          episode: 'Deltanın Sesleri · Durak 01',
          duration: '04:15 · Bilimsel Anlatım',
          title: 'Çilazmak Lagünü ve Homa Dalyanı’nda Sediment Bulguları',
          desc: 'Uluturhan-Suzer vd. (2015) sediment verileri ışığında lagün tabanındaki iz element birikiminin sulak alan besin zincirine etkilerini bilimsel dille özetliyoruz.'
        },
        findings: [
          '<strong>Sediment &amp; iz element araştırmaları (2015):</strong> Çilazmak Lagünü ve delta çökellerinde krom (Cr), kurşun (Pb), çinko (Zn) ve bakır (Cu) birikimi hakemli çalışmalarla belgelenmiştir (Uluturhan-Suzer vd., 2015).',
          '<strong>Besin tuzu dengesi (2026):</strong> Havza izleme verilerinde toplam azot ve toplam fosfor değişimlerinin sığ lagünlerdeki oksijen dengesi üzerindeki etkileri takip ediliyor.',
          '<strong>Biyoçeşitlilik değeri:</strong> 290’dan fazla kuş türüne ev sahipliği yapan delta ekosisteminin korunması İzmir’in 2050 dirençli kent hedeflerinin merkezinde yer alıyor.'
        ],
        approach: 'Anketimizdeki en yüksek katılım 113 yanıt (%29,4) ile Çiğli’den geldi; Çiğli katılımcılarının %89,4’ü kıyı hattındaki ekolojik değişim ve koku algısının açık alan kullanımını etkilediğini belirtiyor.',
        pills: ['113 Anket Yanıtı', 'Ramsar Koruma Alanı', 'Uluturhan-Suzer (2015)', 'Homa Dalyanı']
      },
      karsiyaka: {
        lat: 38.4602,
        lng: 27.1088,
        coords: '38.4602° K · 27.1088° D',
        tag: 'İç–Orta Körfez Kıyı Hattı · Karşıyaka',
        title: 'Karşıyaka Sahil Şeridi',
        summary: 'Uzun dönemli Körfez izleme istasyonları ekseninde su sirkülasyonu, çözünmüş oksijen ve mevsimsel koku dinamiklerinin izlendiği kent kıyısı.',
        metrics: [
          { label: 'Sirkülasyon Yapısı', value: 'İç–Orta Körfez Eşiği' },
          { label: 'Günlük Yaşam Etkisi', value: '%84,0 Etkileniyor' },
          { label: 'Anket Katılımı', value: '106 Yanıt (%27,6)' }
        ],
        audio: {
          episode: 'Deltanın Sesleri · Durak 02',
          duration: '03:50 · Bilimsel Anlatım',
          title: 'İç Körfez’de Çözünmüş Oksijen ve Koku Dinamikleri',
          desc: 'Başkan & Saygı (2002) ve 2024 Körfez izleme verileri üzerinden sıcak dönemlerdeki alg artışları ile oksijen değişimlerinin bilimsel mekanizmasını anlatıyoruz.'
        },
        findings: [
          '<strong>Körfez su kalitesi izlemesi (2002–2024):</strong> Uzun dönemli bilimsel ölçümler, besin tuzu artışı ile sıcak dönemlerdeki klorofil-a ve çözünmüş oksijen değişimleri arasındaki ilişkiyi ortaya koyuyor (Başkan &amp; Saygı, 2002; İBB İzleme Verileri, 2024).',
          '<strong>Kıyısal akıntı ve sirkülasyon:</strong> İç ve orta Körfez’de su alışverişi hızının dış körfeze kıyasla yavaş olması, organik yükün kıyıda kalma süresini etkiliyor.',
          '<strong>Biyokimyasal süreçler:</strong> Sıcaklık artışıyla hızlanan organik madde ayrışması ve oksijen azalması, kıyı hattında dönemsel koku oluşumunu tetikliyor.'
        ],
        approach: 'Tamamlanan 384 anketin 106’sı (%27,6) Karşıyaka’dan geldi; katılımcıların %84,0’ü sahil hattındaki çevresel değişimlerin günlük yaşam kalitesini etkilediğini ifade ediyor.',
        pills: ['106 Anket Yanıtı', 'Çözünmüş Oksijen', 'İBB İzleme (2024)', 'Körfez Sirkülasyonu']
      },
      menemen: {
        lat: 38.6036,
        lng: 27.0714,
        coords: '38.6036° K · 27.0714° D',
        tag: 'Havza Girişi & Tarım Ovası · Menemen',
        title: 'Menemen & Gediz Nehri Hattı',
        summary: 'Gediz Nehri, Nif Çayı ve Ağıldere’nin taşıdığı havza suyunun 23 bin hektarlık Menemen Ovası’na ve deltaya ulaştığı stratejik geçiş noktası.',
        metrics: [
          { label: 'İzleme Ağı', value: '23 Örnekleme Noktası' },
          { label: 'Günlük Yaşam Etkisi', value: '%78,0 Etkileniyor' },
          { label: 'Anket Katılımı', value: '59 Yanıt (%15,4)' }
        ],
        audio: {
          episode: 'Deltanın Sesleri · Durak 03',
          duration: '04:40 · Bilimsel Anlatım',
          title: 'Üst Havzadan Menemen Ovası’na Su Kalitesi Yolculuğu',
          desc: 'Gediz Havzası’ndaki 23 örnekleme noktasından elde edilen iletkenlik ve iz element bulgularının tarımsal sulama ve delta sağlığı açısından anlamını inceliyoruz.'
        },
        findings: [
          '<strong>Mevsimsel debi ve konsantrasyon (2026):</strong> Gediz Havzası izleme raporlarında yaz aylarında nehir debisinin düşmesiyle birlikte iz element konsantrasyonlarında belirgin artışlar kaydediliyor.',
          '<strong>23 örnekleme noktası:</strong> Ocak–Şubat 2026 aylık analizlerinde Gediz ana yatağı, Ağıldere ve Nif Çayı’nda iletkenlik ve organik yük parametreleri düzenli olarak ölçülüyor.',
          '<strong>Su–toprak etkileşimi:</strong> Menemen Ovası’ndaki 23 bin hektarlık verimli tarım arazisinin sürdürülebilirliği için havza suyu kalitesinin iyileştirilmesi büyük önem taşıyor.'
        ],
        approach: 'Anketimizde Menemen’den 59 yanıt (%15,4) yer alıyor; katılımcıların %78,0’i havza su kalitesinin günlük yaşam ve çevre algısını etkilediğini vurguluyor.',
        pills: ['59 Anket Yanıtı', '23 Örnekleme Noktası', '23 Bin Hektar Ova', 'Havza İzleme (2026)']
      },
      foca: {
        lat: 38.6705,
        lng: 26.7563,
        coords: '38.6705° K · 26.7563° D',
        tag: 'Dış Körfez & Ege Çıkışı · Foça',
        title: 'Foça & Kuzey Kıyı Geçişi',
        summary: 'Gediz Nehri’nin Ege Denizi ile buluşma hattına komşu, koruma altındaki Posidonia deniz çayırları ve zengin kıyı biyoçeşitliliği bölgesi.',
        metrics: [
          { label: 'Kilit Habitat', value: 'Posidonia Çayırları' },
          { label: 'Günlük Yaşam Etkisi', value: '%81,0 Etkileniyor' },
          { label: 'Anket Katılımı', value: '63 Yanıt (%16,4)' }
        ],
        audio: {
          episode: 'Deltanın Sesleri · Durak 04',
          duration: '03:35 · Bilimsel Anlatım',
          title: 'Dış Körfez Akıntıları ve Posidonia Deniz Çayırları',
          desc: 'Gündoğdu & Kocataş (2006) çalışmaları ekseninde Gediz ağzından dış körfeze uzanan akıntı dinamiklerini ve deniz çayırlarının ekolojik rolünü ele alıyoruz.'
        },
        findings: [
          '<strong>Akıntı ve taşınım dinamikleri (2006):</strong> Bilimsel çalışmalar, Gediz ağzından çıkan su kütlesinin akıntı rejimine bağlı olarak dış körfez kıyı zonuyla etkileşimini inceliyor (Gündoğdu &amp; Kocataş, 2006).',
          '<strong>Deniz çayırlarının ekolojik rolü:</strong> Dış Körfez’deki Posidonia deniz çayırları suyu oksijenlendirir, kıyı erozyonunu önler ve denizel biyoçeşitliliği destekler.',
          '<strong>Bütüncül körfez yaklaşımı:</strong> İç ve orta körfezde sağlanan her ekolojik iyileşme, kuzey çıkışındaki denizel habitatların direncini doğrudan güçlendiriyor.'
        ],
        approach: 'Anketimizde Foça’dan 63 yanıt (%16,4) bulunuyor; katılımcıların %81,0’i dış körfez ve kıyı ekosisteminin korunması için bütüncül havza yaklaşımını destekliyor.',
        pills: ['63 Anket Yanıtı', 'Posidonia Çayırları', 'Gündoğdu & Kocataş (2006)', 'Dış Körfez Sınırı']
      }
    },

    quizQuestions: [
      {
        question: 'Gediz Deltası’nın uluslararası ekolojik statüsü nedir ve kaç kuş türüne ev sahipliği yapar?',
        options: [
          'Sadece yerel park statüsündedir, yaklaşık 40 kuş türü yaşar',
          'Uluslararası Ramsar Sözleşmesi ile korunan sulak alandır ve 290’dan fazla kuş türüne ev sahipliği yapar',
          'Tamamen yapay bir gölet alanıdır'
        ],
        correctIndex: 1,
        explanation: 'Doğru! Gediz Deltası, Akdeniz havzasının en önemli Ramsar sulak alanlarından biridir ve dünya flamingo nüfusunun yaklaşık %10’u dahil 290’dan fazla kuş türünü barındırır.'
      },
      {
        question: 'Bilimsel çalışmalara göre Gediz Nehri’nde iz element konsantrasyonları hangi dönemde en yüksek seviyelere ulaşır?',
        options: [
          'Yağışların azaldığı ve nehir debisinin düştüğü yaz aylarında',
          'Kar erimelerinin yoğun olduğu ilkbahar başında',
          'Yıl boyunca hiç değişmez'
        ],
        correctIndex: 0,
        explanation: 'Kesinlikle! Debinin düştüğü yaz aylarında seyrelme azaldığı için nehir suyundaki iz element ve besin tuzu konsantrasyonları belirgin şekilde yükselir.'
      },
      {
        question: 'İç Körfez’de sıcak dönemlerde zaman zaman hissedilen kokunun temel bilimsel nedeni nedir?',
        options: [
          'Yalnızca deniz suyunun tuzluluk oranının artması',
          'Besin tuzu artışı, alg çoğalması ve çözünmüş oksijen düşüşüyle hızlanan biyokimyasal ayrışma',
          'Gelgit hareketlerinin tamamen durması'
        ],
        correctIndex: 1,
        explanation: 'Doğru! Yüksek azot-fosfor yükü sıcaklıkla birleştiğinde alg artışına ve çözünmüş oksijen azalmasına yol açar; oksijensiz ortamda organik ayrışma koku bileşiklerini ortaya çıkarır.'
      },
      {
        question: 'Back to Blue projesinin 384 kişilik anket bulgularına göre katılımcıların yüzde kaçı açık alan ve sahil yaşamının etkilendiğini belirtmiştir?',
        options: [
          '%24,0',
          '%51,2',
          '%83,9'
        ],
        correctIndex: 2,
        explanation: 'Harika! Katılımcıların %83,9’u çevresel değişimlerin günlük yaşam kalitesini ve sahil/park kullanımını olumsuz etkilediğini belirtmiştir.'
      }
    ],

    pillars: [
      {
        num: '01 / BİLİMSEL İLETİŞİM',
        title: 'Sosyal Medya & Video Serileri',
        desc: 'Akademik bulguları ve uzman görüşlerini kısa video formatları ve anlaşılır görsel hikâyelerle kent sakinlerine ulaştırıyoruz.'
      },
      {
        num: '02 / SAHA ARAŞTIRMASI (n=384)',
        title: '417 Geçerli Katılımlı Algı Araştırması',
        desc: '400 hedefini aşan saha araştırmamızla İzmir Körfezi ve Gediz Deltası’na dair çevresel farkındalık ve yaşam kalitesi verilerini analiz ettik.'
      },
      {
        num: '03 / DİJİTAL KEŞİF',
        title: 'İnteraktif Harita & Podcast',
        desc: 'Çiğli, Karşıyaka, Menemen ve Foça eksenindeki bilimsel verileri ve sesli anlatımları herkesin keşfedebileceği şeffaf bir merkezde sunuyoruz.'
      },
      {
        num: '04 / ORTAK DİYALOG',
        title: 'Araştırma Raporu & Paydaş Paylaşımı',
        desc: 'Anket bulgularını ve bilimsel özetleri İzmir Kent Konseyi ve yerel paydaşlarla paylaşarak 2050 vizyonuna yapıcı katkı sunuyoruz.'
      }
    ],

    stakeholders: [
      {
        role: 'Proje Ortağı',
        name: 'İzmir Kent Konseyi',
        desc: 'Sivil katılım, kent gündemi oluşturma ve açık katılımlı ekoloji buluşmaları desteği.',
        featured: true
      },
      {
        role: 'Ekonomi & Üretim Paydaşları',
        name: 'İZTO & EBSO',
        desc: 'Temiz üretim teknolojileri, veri şeffaflığı ve sürdürülebilir havza diyaloğu.',
        featured: false
      },
      {
        role: 'Yerel Yönetimler',
        name: '4 İlçe Hattı',
        desc: 'Çiğli, Karşıyaka, Menemen ve Foça kıyı ekseninde bilimsel farkındalık eşgüdümü.',
        featured: false
      },
      {
        role: 'Akademik Çerçeve',
        name: 'Yaşar Üniversitesi',
        desc: 'Yeni Medya ve İletişim Bölümü son sınıf bitirme projesi kapsamında geliştirildi.',
        featured: false
      }
    ],

    councilEvents: [
      {
        badge: 'Açık Panel',
        title: 'İzmir Körfezi ve Gediz Deltası Ekolojik Gelecek Söyleşisi',
        meta: 'İzmir Kent Konseyi · Çevre Çalışma Grubu',
        note: 'Halka açık katılım · Etkinlik duyuruları Kent Konseyi resmi kanallarında yayımlanır.'
      },
      {
        badge: 'Saha Buluşması',
        title: 'Gediz Deltası Sulak Alan ve Kuş Gözlem Farkındalık Yürüyüşü',
        meta: 'Çiğli – Homa Dalyanı Kıyı Hattı',
        note: 'Bireysel kayıt formu gerekmez; açık duyuru takvimi üzerinden katılım sağlanır.'
      },
      {
        badge: 'Veri Paylaşımı',
        title: 'Back to Blue 384 Tam Katılımlı Anket Sonuç Sunumu',
        meta: 'Dönem Sonu Paydaş Buluşması',
        note: 'Araştırma bulguları açık erişimli dijital rapor olarak paylaşılacaktır.'
      }
    ]
  };

  function showGlobalToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(window.__b2bToastTimer);
    window.__b2bToastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  /* ========================================================================
     1. Gediz Haberleri Kutucuk Şeridi
     ======================================================================== */
  function renderNewsCarousel() {
    const track = document.getElementById('newsTrack');
    const prevBtn = document.getElementById('newsPrevBtn');
    const nextBtn = document.getElementById('newsNextBtn');
    if (!track) return;

    track.innerHTML = '';
    CAMPAIGN_DATA.news.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'news-card glass-card reveal';

      const top = document.createElement('div');
      const meta = document.createElement('div');
      meta.className = 'news-meta';

      const badge = document.createElement('span');
      badge.className = 'news-badge';
      badge.textContent = item.tag;

      const date = document.createElement('span');
      date.className = 'news-date';
      date.textContent = item.date;

      meta.append(badge, date);

      const h3 = document.createElement('h3');
      h3.textContent = item.title;

      const p = document.createElement('p');
      p.textContent = item.summary;

      top.append(meta, h3, p);

      const footer = document.createElement('div');
      footer.className = 'news-footer';
      footer.innerHTML = `<span>${item.source}</span><span>Kaydır →</span>`;

      card.append(top, footer);
      track.appendChild(card);
    });

    function getStep() {
      const firstCard = track.querySelector('.news-card');
      return firstCard ? firstCard.getBoundingClientRect().width + 18 : 358;
    }

    prevBtn?.addEventListener('click', () => {
      track.scrollBy({ left: -getStep(), behavior: 'smooth' });
    });

    nextBtn?.addEventListener('click', () => {
      track.scrollBy({ left: getStep(), behavior: 'smooth' });
    });
  }

  /* ========================================================================
     2. Anket Katılım Halkası Senkronizasyonu
     ======================================================================== */
  function renderSurveyCount(current, statusText) {
    const target = CAMPAIGN_DATA.survey.target;
    const safeCurrent = Math.max(0, Number(current) || 0);
    const pct = Math.min(100, Math.round((safeCurrent / target) * 100));
    const circumference = 2 * Math.PI * 66;
    const offset = circumference * (1 - pct / 100);

    const ringFill = document.getElementById('surveyRingFill');
    const ringPct = document.getElementById('surveyRingPercent');
    const ringNums = document.getElementById('surveyRingNumbers');
    const noteEl = document.getElementById('surveySyncNote');

    if (ringPct) ringPct.textContent = `%${pct}`;
    if (ringNums) ringNums.textContent = `${safeCurrent} / ${target}`;
    if (ringFill) {
      requestAnimationFrame(() => {
        ringFill.style.strokeDashoffset = String(offset);
      });
    }
    if (noteEl && statusText) {
      noteEl.textContent = statusText;
    }
  }

  /* ========================================================================
     3. Fizik Tabanlı Etkileşimli Dalga, Su Halkası ve Baloncuk Canvas'ı
     ======================================================================== */
  function initOceanCanvas() {
    const canvas = document.getElementById('oceanCanvas');
    const hero = document.getElementById('top');
    if (!canvas || !hero) return;

    const ctx = canvas.getContext('2d');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let time = 0;

    const SPRING_COUNT = 72;
    const springs = Array.from({ length: SPRING_COUNT }, () => ({ y: 0, v: 0 }));
    const ripples = [];
    const bubbles = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.2 + Math.random() * 2.8,
      speed: 0.0004 + Math.random() * 0.0009,
      drift: Math.random() * Math.PI * 2
    }));

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function splash(clientX, strength = 14) {
      const rect = hero.getBoundingClientRect();
      const relX = (clientX - rect.left) / Math.max(width, 1);
      const index = Math.floor(relX * (SPRING_COUNT - 1));
      if (index >= 0 && index < SPRING_COUNT) {
        springs[index].v = Math.max(-28, Math.min(28, springs[index].v + strength));
      }
    }

    function addRipple(clientX, clientY, strong = false) {
      const rect = hero.getBoundingClientRect();
      ripples.push({
        x: clientX - rect.left,
        y: clientY - rect.top,
        r: strong ? 10 : 4,
        maxR: strong ? 140 : 72,
        alpha: strong ? 0.55 : 0.28
      });
      if (ripples.length > 24) ripples.shift();
    }

    let lastMoveTime = 0;
    hero.addEventListener('pointermove', (e) => {
      if (prefersReduced) return;
      const now = performance.now();
      if (now - lastMoveTime > 45) {
        splash(e.clientX, 6.5);
        addRipple(e.clientX, e.clientY, false);
        lastMoveTime = now;
      }
    });

    hero.addEventListener('pointerdown', (e) => {
      if (prefersReduced) return;
      splash(e.clientX, 20);
      addRipple(e.clientX, e.clientY, true);
    });

    function updateSprings() {
      const tension = 0.024;
      const dampening = 0.036;
      const spread = 0.2;

      for (let i = 0; i < SPRING_COUNT; i++) {
        const s = springs[i];
        const accel = -tension * s.y - dampening * s.v;
        s.v += accel;
        s.y += s.v;
      }

      const leftDeltas = new Array(SPRING_COUNT).fill(0);
      const rightDeltas = new Array(SPRING_COUNT).fill(0);

      for (let pass = 0; pass < 3; pass++) {
        for (let i = 0; i < SPRING_COUNT; i++) {
          if (i > 0) {
            leftDeltas[i] = spread * (springs[i].y - springs[i - 1].y);
            springs[i - 1].v += leftDeltas[i];
          }
          if (i < SPRING_COUNT - 1) {
            rightDeltas[i] = spread * (springs[i].y - springs[i + 1].y);
            springs[i + 1].v += rightDeltas[i];
          }
        }
      }
    }

    function drawAmbientWave(baseY, amp, freq, speed, fillStyle, strokeStyle) {
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 24) {
        const y = baseY + Math.sin(x * freq + time * speed) * amp + Math.cos(x * freq * 0.5 - time * speed * 0.7) * (amp * 0.45);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();

      if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }

    function drawInteractiveWave(baseY) {
      const step = width / (SPRING_COUNT - 1);
      ctx.beginPath();
      ctx.moveTo(0, height);

      for (let i = 0; i < SPRING_COUNT; i++) {
        const x = i * step;
        const ambient = Math.sin(i * 0.24 + time * 1.45) * 9;
        const y = baseY + ambient + springs[i].y;
        if (i === 0) {
          ctx.lineTo(x, y);
        } else {
          const prevX = (i - 1) * step;
          const prevAmbient = Math.sin((i - 1) * 0.24 + time * 1.45) * 9;
          const prevY = baseY + prevAmbient + springs[i - 1].y;
          const cpX = (prevX + x) * 0.5;
          ctx.quadraticCurveTo(prevX, prevY, cpX, (prevY + y) * 0.5);
        }
      }

      ctx.lineTo(width, height);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, baseY - 40, 0, height);
      grad.addColorStop(0, 'rgba(0, 212, 255, 0.24)');
      grad.addColorStop(0.55, 'rgba(0, 119, 255, 0.20)');
      grad.addColorStop(1, 'rgba(3, 11, 23, 0.72)');
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      drawAmbientWave(height * 0.72, 16, 0.0045, 0.85, 'rgba(0, 119, 255, 0.14)', null);
      drawAmbientWave(height * 0.78, 12, 0.006, 1.15, 'rgba(0, 180, 255, 0.16)', 'rgba(0, 212, 255, 0.2)');

      updateSprings();
      drawInteractiveWave(height * 0.83);

      bubbles.forEach((b) => {
        b.y -= b.speed;
        if (b.y < -0.05) {
          b.y = 1.05;
          b.x = Math.random();
        }
        const bx = b.x * width + Math.sin(time * 1.2 + b.drift) * 14;
        const by = b.y * height;
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(186, 230, 253, 0.28)';
        ctx.fill();
      });

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.1;
        rp.alpha *= 0.96;
        if (rp.alpha < 0.015 || rp.r > rp.maxR) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.55, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(125, 211, 252, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      if (!prefersReduced) {
        time += 0.018;
        requestAnimationFrame(drawFrame);
      }
    }

    resize();
    window.addEventListener('resize', resize);
    drawFrame();
  }

  /* ========================================================================
     4. Etkileşimli "Maviye Dönüş" Deneyimi
     ======================================================================== */
  function initClarityExperience() {
    const slider = document.getElementById('claritySlider');
    const clearLayer = document.getElementById('waterClearLayer');
    const particles = document.getElementById('waterParticles');
    const badge = document.getElementById('clarityBadge');
    const headline = document.getElementById('clarityHeadline');
    const copy = document.getElementById('clarityCopy');
    const metricClarity = document.getElementById('metricClarity');
    const metricOdor = document.getElementById('metricOdor');
    const metricEco = document.getElementById('metricEco');

    if (!slider) return;

    function updateClarity(val) {
      const v = Math.max(0, Math.min(100, Number(val)));
      const ratio = v / 100;
      const topInset = 100 - v;

      if (clearLayer) {
        clearLayer.style.clipPath = `inset(${topInset}% 0 0 0)`;
      }
      if (particles) {
        particles.style.opacity = String(Math.max(0.08, 0.82 - ratio * 0.74));
      }

      const clarityPct = Math.round(18 + ratio * 74);
      if (metricClarity) metricClarity.textContent = `%${clarityPct}`;

      if (v < 35) {
        badge.textContent = 'Mevcut Ekolojik Baskı';
        headline.textContent = 'Havza Yükü ve Kıyısal Koku Algısı';
        copy.textContent = 'Gediz Havzası boyunca taşınan çok kaynaklı yükler ve mevsimsel debi değişimleri su berraklığını azaltırken kıyı hattında koku algısını artırıyor.';
        metricOdor.textContent = 'Yüksek';
        metricEco.textContent = 'Hassas';
      } else if (v < 75) {
        badge.textContent = 'Dönüşüm Süreci';
        headline.textContent = 'Veri Şeffaflığı ve Ortak Eylem';
        copy.textContent = 'Bilimsel izleme bulguları, İzmir Kent Konseyi iş birliği ve paydaşlar arasında kurulan yapıcı diyalog ölçülebilir iyileşme adımlarını hızlandırıyor.';
        metricOdor.textContent = 'Azalıyor';
        metricEco.textContent = 'Toparlanıyor';
      } else {
        badge.textContent = '2050 Sıfır Kirlilik Vizyonu';
        headline.textContent = 'Nefes Alan Delta, Dirençli Körfez';
        copy.textContent = 'Havza genelinde bütüncül iyileşme ve sürekli bilimsel izleme sayesinde Gediz Deltası’nın biyoçeşitliliği korunur, kentli yeniden maviyle buluşur.';
        metricOdor.textContent = 'Düşük';
        metricEco.textContent = 'Dengeli';
      }
    }

    slider.addEventListener('input', (e) => updateClarity(e.target.value));
    updateClarity(slider.value);
  }

  /* ========================================================================
     5. İnteraktif İzmir Haritası
     ======================================================================== */
  function initDistrictExplorer() {
    const tabs = document.querySelectorAll('.district-tab');
    const modeBtns = document.querySelectorAll('.map-mode-btn');
    const layerBtns = document.querySelectorAll('.layer-toggle-btn');
    const coordsEl = document.getElementById('mapCoords');
    const tagEl = document.getElementById('districtTag');
    const titleEl = document.getElementById('districtTitle');
    const summaryEl = document.getElementById('districtSummary');
    const metricsGridEl = document.getElementById('districtMetricsGrid');
    const dataListEl = document.getElementById('districtDataList');
    const approachEl = document.getElementById('districtApproach');
    const pillsEl = document.getElementById('districtPills');

    const audioEpisodeTag = document.getElementById('audioEpisodeTag');
    const audioDuration = document.getElementById('audioDuration');
    const audioTitle = document.getElementById('audioTitle');
    const audioDesc = document.getElementById('audioDesc');
    const audioPlayBtn = document.getElementById('audioPlayBtn');
    const audioPlayIcon = document.getElementById('audioPlayIcon');
    const audioPlayLabel = document.getElementById('audioPlayLabel');
    const audioProgressFill = document.getElementById('audioProgressFill');

    let isPlayingAudio = false;
    let audioProgress = 0;
    let audioTimer = null;

    function resetAudioPlayer() {
      isPlayingAudio = false;
      audioProgress = 0;
      clearInterval(audioTimer);
      if (audioPlayIcon) audioPlayIcon.textContent = '▶';
      if (audioPlayLabel) audioPlayLabel.textContent = 'Bilimsel Özeti Dinle';
      if (audioProgressFill) audioProgressFill.style.width = '0%';
    }

    audioPlayBtn?.addEventListener('click', () => {
      if (isPlayingAudio) {
        isPlayingAudio = false;
        clearInterval(audioTimer);
        if (audioPlayIcon) audioPlayIcon.textContent = '▶';
        if (audioPlayLabel) audioPlayLabel.textContent = 'Devam Et';
        return;
      }

      isPlayingAudio = true;
      if (audioPlayIcon) audioPlayIcon.textContent = '❚❚';
      if (audioPlayLabel) audioPlayLabel.textContent = 'Bilimsel Anlatım Çalıyor...';

      audioTimer = setInterval(() => {
        audioProgress += 2;
        if (audioProgress >= 100) {
          resetAudioPlayer();
          return;
        }
        if (audioProgressFill) {
          audioProgressFill.style.width = `${audioProgress}%`;
        }
      }, 240);
    });

    let map = null;
    let streetLayer = null;
    let satelliteLayer = null;
    const markers = {};

    let ecoZoneGroup = null;
    let circulationGroup = null;
    let audioStopsGroup = null;

    const labels = {
      cigli: 'Çiğli',
      karsiyaka: 'Karşıyaka',
      menemen: 'Menemen',
      foca: 'Foça'
    };

    function createPinIcon(key, isActive) {
      return L.divIcon({
        className: `district-pin${isActive ? ' is-active' : ''}`,
        html: `<span class="district-pin__badge"><span class="district-pin__dot"></span>${labels[key]}</span>`,
        iconSize: [0, 0]
      });
    }

    if (typeof L !== 'undefined' && document.getElementById('izmirRealMap')) {
      map = L.map('izmirRealMap', {
        center: [38.545, 26.96],
        zoom: 10,
        scrollWheelZoom: false
      });

      streetLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; OpenStreetMap katkıda bulunanlar'
      });

      satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 18,
        attribution: 'Tiles &copy; Esri'
      });

      streetLayer.addTo(map);

      modeBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const mode = btn.dataset.layer;
          modeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
          if (mode === 'satellite') {
            map.removeLayer(streetLayer);
            satelliteLayer.addTo(map);
          } else {
            map.removeLayer(satelliteLayer);
            streetLayer.addTo(map);
          }
        });
      });

      const gedizRamsarPolygon = L.polygon(
        [
          [38.565, 26.865],
          [38.555, 26.965],
          [38.485, 26.985],
          [38.468, 26.915],
          [38.515, 26.855]
        ],
        {
          color: '#38ef7d',
          weight: 2,
          fillColor: '#38ef7d',
          fillOpacity: 0.16
        }
      ).bindPopup('<strong>Gediz Deltası Ramsar Koruma Zonu</strong><br>290’dan fazla kuş türüne ve Homa Dalyanı sulak alan ekosistemine ev sahipliği yapar.');

      const focaSeagrassPolygon = L.polygon(
        [
          [38.705, 26.715],
          [38.685, 26.775],
          [38.635, 26.765],
          [38.645, 26.705]
        ],
        {
          color: '#2dd4bf',
          weight: 2,
          fillColor: '#2dd4bf',
          fillOpacity: 0.16
        }
      ).bindPopup('<strong>Foça Posidonia Deniz Çayırları Zonu</strong><br>Dış Körfez su kalitesini ve denizel biyoçeşitliliği koruyan hassas habitat.');

      ecoZoneGroup = L.layerGroup([gedizRamsarPolygon, focaSeagrassPolygon]).addTo(map);

      const gedizRiverFlow = L.polyline(
        [
          [38.625, 27.195],
          [38.6036, 27.0714],
          [38.565, 26.955],
          [38.585, 26.825]
        ],
        {
          color: '#00d4ff',
          weight: 3.5,
          dashArray: '8 6',
          opacity: 0.9
        }
      ).bindPopup('<strong>Gediz Nehri Havza Akış Hattı</strong><br>Menemen Ovası üzerinden deltaya ve dış körfeze ulaşan tatlı su ve sediment taşınım güzergâhı.');

      const gulfCirculationLoop = L.polyline(
        [
          [38.445, 27.125],
          [38.462, 27.045],
          [38.475, 26.965],
          [38.535, 26.845],
          [38.635, 26.745]
        ],
        {
          color: '#38bdf8',
          weight: 2.5,
          dashArray: '4 8',
          opacity: 0.78
        }
      ).bindPopup('<strong>İç – Dış Körfez Sirkülasyon Eksenleri</strong><br>İç Körfez’deki yavaş su değişimi ile Dış Körfez Ege çıkışı arasındaki taşınım bağlantısı.');

      circulationGroup = L.layerGroup([gedizRiverFlow, gulfCirculationLoop]).addTo(map);

      const audioMarkers = Object.keys(CAMPAIGN_DATA.districts).map((key) => {
        const d = CAMPAIGN_DATA.districts[key];
        const ring = L.circleMarker([d.lat - 0.012, d.lng + 0.014], {
          radius: 9,
          color: '#ffffff',
          weight: 1.5,
          fillColor: '#a855f7',
          fillOpacity: 0.9
        }).bindPopup(`<strong>${d.audio.episode}</strong><br>${d.audio.title}`);

        ring.on('click', () => selectDistrict(key, false));
        return ring;
      });

      audioStopsGroup = L.layerGroup(audioMarkers).addTo(map);

      const overlayMap = {
        ecoZone: ecoZoneGroup,
        circulation: circulationGroup,
        audioStops: audioStopsGroup
      };

      layerBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.overlay;
          const group = overlayMap[key];
          if (!group || !map) return;

          const active = btn.classList.toggle('is-active');
          if (active) {
            group.addTo(map);
          } else {
            map.removeLayer(group);
          }
        });
      });

      Object.keys(CAMPAIGN_DATA.districts).forEach((key) => {
        const d = CAMPAIGN_DATA.districts[key];
        const marker = L.marker([d.lat, d.lng], {
          icon: createPinIcon(key, key === 'cigli')
        }).addTo(map);

        marker.on('click', () => selectDistrict(key, true));
        markers[key] = marker;
      });
    }

    function selectDistrict(key, panMap = false) {
      const d = CAMPAIGN_DATA.districts[key];
      if (!d) return;

      resetAudioPlayer();

      tabs.forEach((tab) => {
        const active = tab.dataset.district === key;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });

      Object.keys(markers).forEach((mKey) => {
        markers[mKey].setIcon(createPinIcon(mKey, mKey === key));
      });

      if (map && panMap) {
        map.panTo([d.lat, d.lng], { animate: true, duration: 0.45 });
      }

      if (coordsEl) coordsEl.textContent = d.coords;
      if (tagEl) tagEl.textContent = d.tag;
      if (titleEl) titleEl.textContent = d.title;
      if (summaryEl) summaryEl.textContent = d.summary;
      if (approachEl) approachEl.textContent = d.approach;

      if (d.audio) {
        if (audioEpisodeTag) audioEpisodeTag.textContent = d.audio.episode;
        if (audioDuration) audioDuration.textContent = d.audio.duration;
        if (audioTitle) audioTitle.textContent = d.audio.title;
        if (audioDesc) audioDesc.textContent = d.audio.desc;
      }

      if (metricsGridEl) {
        metricsGridEl.innerHTML = '';
        d.metrics.forEach((m) => {
          const box = document.createElement('div');
          box.className = 'd-stat-card';
          box.innerHTML = `<span>${m.label}</span><strong>${m.value}</strong>`;
          metricsGridEl.appendChild(box);
        });
      }

      if (dataListEl) {
        dataListEl.innerHTML = '';
        d.findings.forEach((itemHtml) => {
          const li = document.createElement('li');
          li.innerHTML = itemHtml;
          dataListEl.appendChild(li);
        });
      }

      if (pillsEl) {
        pillsEl.innerHTML = '';
        d.pills.forEach((text) => {
          const span = document.createElement('span');
          span.className = 'pill-tag';
          span.textContent = text;
          pillsEl.appendChild(span);
        });
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => selectDistrict(tab.dataset.district, true));
    });

    selectDistrict('cigli', false);
  }

  /* ========================================================================
     6. Bilgi Testi: Yalnızca 4/4 Doğru Yapanlara Rozet + PNG İndirme & Paylaşım
     ======================================================================== */
  function generateBadgePngDataUrl(holderName) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');

    // Arka plan gradyanı
    const bg = ctx.createLinearGradient(0, 0, 1080, 1080);
    bg.addColorStop(0, '#041226');
    bg.addColorStop(0.55, '#0a2d57');
    bg.addColorStop(1, '#03152b');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1080);

    // Işık halkaları
    const glow1 = ctx.createRadialGradient(880, 180, 30, 880, 180, 460);
    glow1.addColorStop(0, 'rgba(56, 239, 125, 0.28)');
    glow1.addColorStop(1, 'rgba(56, 239, 125, 0)');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, 1080, 1080);

    const glow2 = ctx.createRadialGradient(200, 900, 30, 200, 900, 500);
    glow2.addColorStop(0, 'rgba(0, 212, 255, 0.32)');
    glow2.addColorStop(1, 'rgba(0, 212, 255, 0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, 1080, 1080);

    // Çerçeve
    ctx.strokeStyle = 'rgba(56, 239, 125, 0.65)';
    ctx.lineWidth = 6;
    ctx.strokeRect(56, 56, 968, 968);

    // Üst rozet etiketi
    ctx.fillStyle = '#38ef7d';
    ctx.font = 'bold 26px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('4 / 4 TAM PUAN · ONAYLI DİJİTAL ROZET', 110, 150);

    // Alt başlık
    ctx.fillStyle = '#00d4ff';
    ctx.font = 'bold 28px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('BACK TO BLUE · GEDİZ DELTASI & İZMİR KÖRFEZİ', 110, 230);

    // Ana Başlık
    ctx.fillStyle = '#f0f7ff';
    ctx.font = '800 76px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('Maviye Dönüş', 110, 340);
    ctx.fillText('Elçisi', 110, 425);

    // İsim kutusu
    ctx.fillStyle = 'rgba(3, 11, 23, 0.65)';
    ctx.fillRect(110, 490, 860, 115);
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.5)';
    ctx.lineWidth = 3;
    ctx.strokeRect(110, 490, 860, 115);

    ctx.fillStyle = '#38ef7d';
    ctx.font = '800 46px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(holderName || 'İzmir Kentlisi', 142, 563);

    // Açıklama metni
    ctx.fillStyle = '#dbeafe';
    ctx.font = '400 30px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('Bilimsel farkındalık testindeki 4 sorunun tamamını', 110, 690);
    ctx.fillText('doğru yanıtlayarak İzmir Körfezi ve Gediz Deltası’nın', 110, 738);
    ctx.fillText('2050 mavi dönüşüm vizyonuna katıldı.', 110, 786);

    // Alt bilgi
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(110, 885);
    ctx.lineTo(970, 885);
    ctx.stroke();

    ctx.fillStyle = '#9fb9d6';
    ctx.font = '600 26px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('#BackToBlueİzmir  ·  İzmir Kent Konseyi İş Birliğiyle', 110, 945);

    return canvas.toDataURL('image/png');
  }

  function initKnowledgeQuiz() {
    const questions = CAMPAIGN_DATA.quizQuestions;
    const stepLabel = document.getElementById('quizStepLabel');
    const scoreLabel = document.getElementById('quizScoreLabel');
    const barFill = document.getElementById('quizBarFill');
    const questionBody = document.getElementById('quizQuestionBody');
    const questionText = document.getElementById('quizQuestionText');
    const optionsGrid = document.getElementById('quizOptionsGrid');
    const feedbackBox = document.getElementById('quizFeedbackBox');
    const feedbackText = document.getElementById('quizFeedbackText');
    const nextBtn = document.getElementById('quizNextBtn');

    const resultBody = document.getElementById('quizResultBody');
    const badgeUnlockedView = document.getElementById('badgeUnlockedView');
    const badgeLockedView = document.getElementById('badgeLockedView');
    const lockedScoreBadge = document.getElementById('lockedScoreBadge');
    const lockedReasonText = document.getElementById('lockedReasonText');

    const nameInput = document.getElementById('ambassadorNameInput');
    const applyNameBtn = document.getElementById('applyBadgeNameBtn');
    const displayName = document.getElementById('ambassadorDisplayName');
    const downloadBadgeBtn = document.getElementById('downloadBadgeBtn');
    const shareNativeBtn = document.getElementById('shareNativeBtn');
    const shareWhatsappBtn = document.getElementById('shareWhatsappBtn');
    const shareLinkedinBtn = document.getElementById('shareLinkedinBtn');
    const shareXBtn = document.getElementById('shareXBtn');
    const copyBadgeTextBtn = document.getElementById('copyBadgeTextBtn');
    const restartBtn = document.getElementById('quizRestartBtn');

    if (!questionText || !optionsGrid) return;

    let currentIndex = 0;
    let score = 0;
    let answered = false;

    function getHolderName() {
      const val = nameInput?.value.trim();
      return val || 'İzmir Kentlisi';
    }

    function updateShareLinks() {
      const holder = getHolderName();
      const pageUrl = window.location.href;
      const shareText = `Gediz Deltası & İzmir Körfezi Bilimsel Farkındalık Testi'nde 4/4 tam puan alarak "${holder}" adına Back to Blue Maviye Dönüş Elçisi rozetini kazandım! Sen de test et: ${pageUrl}`;
      const encodedText = encodeURIComponent(shareText);
      const encodedUrl = encodeURIComponent(pageUrl);

      if (shareWhatsappBtn) {
        shareWhatsappBtn.href = `https://api.whatsapp.com/send?text=${encodedText}`;
      }
      if (shareLinkedinBtn) {
        shareLinkedinBtn.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
      }
      if (shareXBtn) {
        shareXBtn.href = `https://twitter.com/intent/tweet?text=${encodedText}`;
      }
    }

    function renderQuestion() {
      const q = questions[currentIndex];
      answered = false;

      if (stepLabel) stepLabel.textContent = `Soru ${currentIndex + 1} / ${questions.length}`;
      if (scoreLabel) scoreLabel.textContent = `Doğru: ${score} / ${questions.length}`;
      if (barFill) barFill.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;

      questionText.textContent = q.question;
      optionsGrid.innerHTML = '';
      if (feedbackBox) feedbackBox.hidden = true;

      q.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option-btn';
        btn.textContent = optText;

        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;

          const allBtns = optionsGrid.querySelectorAll('.quiz-option-btn');
          allBtns.forEach((b, bIdx) => {
            b.disabled = true;
            if (bIdx === q.correctIndex) {
              b.classList.add('is-correct');
            } else if (bIdx === idx) {
              b.classList.add('is-wrong');
            }
          });

          if (idx === q.correctIndex) {
            score++;
            if (scoreLabel) scoreLabel.textContent = `Doğru: ${score} / ${questions.length}`;
          }

          if (feedbackText) feedbackText.textContent = q.explanation;
          if (nextBtn) {
            nextBtn.textContent = currentIndex === questions.length - 1 ? 'Sonucu Gör →' : 'Sonraki Soru →';
          }
          if (feedbackBox) feedbackBox.hidden = false;
        });

        optionsGrid.appendChild(btn);
      });
    }

    nextBtn?.addEventListener('click', () => {
      if (currentIndex < questions.length - 1) {
        currentIndex++;
        renderQuestion();
      } else {
        if (questionBody) questionBody.hidden = true;
        if (resultBody) resultBody.hidden = false;

        // SADECE 4/4 DOĞRU YAPANLAR ROZETİ ALABİLİR
        if (score === questions.length) {
          if (badgeUnlockedView) badgeUnlockedView.hidden = false;
          if (badgeLockedView) badgeLockedView.hidden = true;
          if (displayName) displayName.textContent = getHolderName();
          updateShareLinks();
          showGlobalToast('Tebrikler! 4/4 tam puanla rozet kilidi açıldı.');
        } else {
          if (badgeUnlockedView) badgeUnlockedView.hidden = true;
          if (badgeLockedView) badgeLockedView.hidden = false;
          if (lockedScoreBadge) lockedScoreBadge.textContent = `Skorun: ${score} / ${questions.length}`;
          if (lockedReasonText) {
            lockedReasonText.textContent = `${questions.length} sorudan ${score} tanesini doğru yanıtladın. Maviye Dönüş Elçisi rozetini kazanmak ve paylaşabilmek için 4 sorunun tamamını (4/4) doğru yanıtlaman gerekiyor.`;
          }
        }
      }
    });

    applyNameBtn?.addEventListener('click', () => {
      const holder = getHolderName();
      if (displayName) displayName.textContent = holder;
      updateShareLinks();
      showGlobalToast(`Rozet "${holder}" adına güncellendi.`);
    });

    nameInput?.addEventListener('input', () => {
      if (displayName) displayName.textContent = getHolderName();
      updateShareLinks();
    });

    downloadBadgeBtn?.addEventListener('click', () => {
      const holder = getHolderName();
      const dataUrl = generateBadgePngDataUrl(holder);
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'back-to-blue-elci-rozeti.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      showGlobalToast('Rozet görseli (PNG) indirildi! Instagram Hikâye’de paylaşabilirsin.');
    });

    shareNativeBtn?.addEventListener('click', async () => {
      const holder = getHolderName();
      const shareText = `Gediz Deltası & İzmir Körfezi Bilimsel Farkındalık Testi'nde 4/4 tam puan alarak "${holder}" adına Back to Blue Maviye Dönüş Elçisi rozetini kazandım!`;
      try {
        const dataUrl = generateBadgePngDataUrl(holder);
        const blob = await (await fetch(dataUrl)).blob();
        const file = new File([blob], 'back-to-blue-rozet.png', { type: 'image/png' });

        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: 'Back to Blue — Maviye Dönüş Elçisi',
            text: shareText,
            files: [file]
          });
          return;
        }
        if (navigator.share) {
          await navigator.share({
            title: 'Back to Blue — Maviye Dönüş Elçisi',
            text: shareText,
            url: window.location.href
          });
          return;
        }
      } catch {
        // Kullanıcı paylaşımı iptal ederse veya tarayıcı desteklemiyorsa
      }

      // Masaüstü tarayıcıda otomatik PNG indir ve bilgi ver
      const a = document.createElement('a');
      a.href = generateBadgePngDataUrl(holder);
      a.download = 'back-to-blue-elci-rozeti.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      showGlobalToast('Rozet görseli indirildi; Instagram veya sosyal medyada paylaşabilirsin.');
    });

    copyBadgeTextBtn?.addEventListener('click', async () => {
      const holder = getHolderName();
      const shareText = `Gediz Deltası & İzmir Körfezi Bilimsel Farkındalık Testi'nde 4/4 tam puan alarak "${holder}" adına Back to Blue Maviye Dönüş Elçisi rozetini kazandım! #BackToBlueİzmir ${window.location.href}`;
      try {
        await navigator.clipboard.writeText(shareText);
        showGlobalToast('Paylaşım metni panoya kopyalandı!');
      } catch {
        showGlobalToast('Metin kopyalanamadı');
      }
    });

    restartBtn?.addEventListener('click', () => {
      currentIndex = 0;
      score = 0;
      if (resultBody) resultBody.hidden = true;
      if (badgeUnlockedView) badgeUnlockedView.hidden = true;
      if (badgeLockedView) badgeLockedView.hidden = true;
      if (questionBody) questionBody.hidden = false;
      renderQuestion();
    });

    renderQuestion();
  }

  /* ========================================================================
     7. Dinamik Bölümler & Etkileşimler
     ======================================================================== */
  function renderCampaignSections() {
    const pillarsGrid = document.getElementById('pillarsGrid');
    if (pillarsGrid) {
      pillarsGrid.innerHTML = '';
      CAMPAIGN_DATA.pillars.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'pillar-card glass-card reveal';

        const num = document.createElement('span');
        num.className = 'pillar-num';
        num.textContent = item.num;

        const h3 = document.createElement('h3');
        h3.textContent = item.title;

        const p = document.createElement('p');
        p.textContent = item.desc;

        card.append(num, h3, p);
        pillarsGrid.appendChild(card);
      });
    }

    const stakeholderGrid = document.getElementById('stakeholderGrid');
    if (stakeholderGrid) {
      stakeholderGrid.innerHTML = '';
      CAMPAIGN_DATA.stakeholders.forEach((st) => {
        const card = document.createElement('article');
        card.className = `stakeholder-card glass-card reveal${st.featured ? ' stakeholder-card--featured' : ''}`;

        const role = document.createElement('span');
        role.className = 'stakeholder-role';
        role.textContent = st.role;

        const h3 = document.createElement('h3');
        h3.textContent = st.name;

        const p = document.createElement('p');
        p.textContent = st.desc;

        card.append(role, h3, p);
        stakeholderGrid.appendChild(card);
      });
    }

    const councilEventsGrid = document.getElementById('councilEventsGrid');
    if (councilEventsGrid) {
      councilEventsGrid.innerHTML = '';
      CAMPAIGN_DATA.councilEvents.forEach((ev) => {
        const card = document.createElement('article');
        card.className = 'council-event-card';
        card.innerHTML = `
          <span class="news-badge">${ev.badge}</span>
          <h4>${ev.title}</h4>
          <p class="council-event-meta">${ev.meta}</p>
          <span class="council-event-note">${ev.note}</span>
        `;
        councilEventsGrid.appendChild(card);
      });
    }

    const { surveyUrl, instagramUrl, linkedinUrl } = CAMPAIGN_DATA.links;
    const surveyLink = document.getElementById('surveyCtaLink');
    const igLink = document.getElementById('footerInstagram');
    const liLink = document.getElementById('footerLinkedin');

    if (surveyLink) surveyLink.href = surveyUrl;
    if (igLink) igLink.href = instagramUrl;
    if (liLink) liLink.href = linkedinUrl;
  }

  function initInteractions() {
    document.querySelectorAll('.glass-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });

    const header = document.getElementById('siteHeader');
    const waterBar = document.getElementById('scrollWaterBar');

    function onScroll() {
      const y = window.scrollY;
      header?.classList.toggle('is-scrolled', y > 24);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (waterBar && maxScroll > 0) {
        waterBar.style.width = `${Math.min(100, (y / maxScroll) * 100)}%`;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const menuToggle = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');

    menuToggle?.addEventListener('click', () => {
      const open = !mobileNav.hidden;
      mobileNav.hidden = open;
      menuToggle.setAttribute('aria-expanded', String(!open));
    });

    mobileNav?.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileNav.hidden = true;
        menuToggle?.setAttribute('aria-expanded', 'false');
      });
    });

    document.getElementById('shareLinkBtn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showGlobalToast('Kampanya bağlantısı kopyalandı');
      } catch {
        showGlobalToast('Bağlantı kopyalanamadı');
      }
    });

    document.getElementById('footerEmailBtn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CAMPAIGN_DATA.links.email);
        showGlobalToast(`E-posta kopyalandı: ${CAMPAIGN_DATA.links.email}`);
      } catch {
        showGlobalToast(CAMPAIGN_DATA.links.email);
      }
    });

    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
      );
      reveals.forEach((el) => obs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }
  }

  renderNewsCarousel();
  renderCampaignSections();
  initOceanCanvas();
  initClarityExperience();
  initDistrictExplorer();
  initKnowledgeQuiz();
  initInteractions();
  renderSurveyCount(417, 'Güncel veri seti: 417 onamlı katılımcı · 384 tam analiz');
})();

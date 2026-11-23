document.addEventListener("DOMContentLoaded", () => {
    // 1. Tema Yönetimi (Açık / Koyu Mod)
    const themeToggle = document.getElementById("theme-toggle");
    const rootElement = document.documentElement;
    
    // Kullanıcının sistem tercihini veya kayıtlı temasını kontrol et
    const savedTheme = localStorage.getItem("portfolio-theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (savedTheme) {
        rootElement.setAttribute("data-theme", savedTheme);
    } else if (systemPrefersDark) {
        rootElement.setAttribute("data-theme", "dark");
    }

    themeToggle.addEventListener("click", () => {
        const currentTheme = rootElement.getAttribute("data-theme");
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        rootElement.setAttribute("data-theme", nextTheme);
        localStorage.setItem("portfolio-theme", nextTheme);
    });

    // 2. Segmented Control (Kategori Filtreleme)
    const segments = document.querySelectorAll(".segment");
    const projectCards = document.querySelectorAll(".project-card");

    segments.forEach(segment => {
        segment.addEventListener("click", () => {
            // Aktif sekme görünümünü güncelle
            segments.forEach(s => s.classList.remove("active"));
            segment.classList.add("active");

            const filter = segment.getAttribute("data-filter");

            projectCards.forEach(card => {
                const category = card.getAttribute("data-category");
                if (filter === "all" || filter === category) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // 3. Proje Detay Modalı (Apple Sheet Etkileşimi)
    const projectDetails = {
        gediz: {
            tag: "Bitirme Projesi • Veri İletişimi",
            title: "Gediz Deltası Çevre İletişimi",
            desc: "Gediz Deltası'ndaki endüstriyel ve deniz kirliliğinin Çiğli, Foça, Menemen ve Karşıyaka hattındaki yerel halk üzerindeki etkilerini inceleyen dijital iletişim kampanyası. Bilimsel verilerin anlaşılır görselleştirmelerle sunulduğu ve yerel gözlemlerin anonim web formu aracılığıyla toplandığı katılımcı bir iletişim modeli kurgulandı.",
            tools: "Veri Görselleştirme, Dijital Kampanya Stratejisi, Web Form Tasarımı, Topluluk İletişimi"
        },
        karacadan: {
            tag: "Kurumsal Kimlik & SEO/GEO",
            title: "Karacadan Danışmanlık Bilişim Mühendislik",
            desc: "Bilişim ve mühendislik alanında faaliyet gösteren kurum için modern ve ölçeklenebilir vektörel logo sistemlerinin oluşturulması. Bunun yanı sıra kurumsal web sitesi hizmet sayfalarının hem geleneksel arama motorları (SEO) hem de üretken yapay zeka motorları (GEO) için optimize edilmesi.",
            tools: "Figma, Vektör Tasarım, SEO & GEO İçerik Mimarisi, Kurumsal Metin Yazarlığı"
        },
        framer: {
            tag: "Etkileşimli Web & Arayüz",
            title: "Kültürel & Turistik Rotalar Platformu",
            desc: "Kullanıcıların tarihi ve turistik destinasyonları ülke ve şehir bazlı basamaklı (cascading) filtreleme menüleriyle keşfetmesini sağlayan etkileşimli web uygulaması. Akıcı geçişler ve yüksek okunabilirlik odaklı arayüz tasarımı.",
            tools: "Framer, Etkileşim Tasarımı (UI/UX), Bilgi Mimarisi"
        },
        imc: {
            tag: "Bütünleşik Pazarlama",
            title: "Mobil Uygulama Lansman Kampanyası",
            desc: "Kullanıcı deneyimi prototipi tamamlanmış bir mobil uygulama için hazırlanan bütünleşik pazarlama iletişimi (IMC) planı. Hedef kitle segmentasyonu, değer önerisi konumlandırması ve çok kanallı lansman stratejisi.",
            tools: "Bütünleşik Pazarlama İletişimi, Marka Konumlandırma, Prototip Sunumu"
        }
    };

    const modal = document.getElementById("project-modal");
    const modalClose = document.getElementById("modal-close");
    const modalTag = document.getElementById("modal-tag");
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const modalTools = document.getElementById("modal-tools");

    projectCards.forEach(card => {
        card.addEventListener("click", () => {
            const key = card.getAttribute("data-project");
            const data = projectDetails[key];
            if (!data) return;

            modalTag.textContent = data.tag;
            modalTitle.textContent = data.title;
            modalDesc.textContent = data.desc;
            modalTools.textContent = data.tools;

            modal.classList.add("open");
            modal.setAttribute("aria-hidden", "false");
        });
    });

    const closeModal = () => {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
    };

    modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
});
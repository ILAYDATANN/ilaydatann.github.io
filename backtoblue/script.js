document.addEventListener("DOMContentLoaded", () => {
    // 1. Tema Değiştirme
    const themeToggle = document.getElementById("theme-toggle");
    const root = document.documentElement;

    const savedTheme = localStorage.getItem("btb-theme");
    if (savedTheme) {
        root.setAttribute("data-theme", savedTheme);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        root.setAttribute("data-theme", "dark");
    }

    themeToggle.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem("btb-theme", next);
    });

    // 2. İnteraktif Harita Noktaları
    const mapData = {
        cigli: {
            badge: "Yüksek Hassasiyet",
            badgeClass: "warning",
            title: "Çiğli Lagün ve Sulak Alanı",
            desc: "Tatlı ve tuzlu suyun buluştuğu delta kalbi; endüstriyel ve kentsel deşarj baskısı altında.",
            pressure: 84,
            oxygen: 32,
            impact: "290+ Kuş Türü & Lagün Beslenme Alanı"
        },
        menemen: {
            badge: "Havza Taşınım Kapısı",
            badgeClass: "warning",
            title: "Menemen Gediz Nehri Mansabı",
            desc: "Nehir havzası boyunca taşınan tarımsal ve endüstriyel yükün körfeze giriş noktası.",
            pressure: 88,
            oxygen: 28,
            impact: "Alüvyal Tarım & Delta Sediman Dengesi"
        },
        karsiyaka: {
            badge: "Yoğun Kentsel Baskı",
            badgeClass: "warning",
            title: "Karşıyaka İç Körfez Kıyısı",
            desc: "Sınırlı su sirkülasyonu ve yoğun kentsel yüzey akışının doğrudan hissedildiği kıyı hattı.",
            pressure: 78,
            oxygen: 38,
            impact: "Kentsel Kıyı Kullanımı & Denizel Yaşam"
        },
        foca: {
            badge: "Koruma Sınırı",
            badgeClass: "moderate",
            title: "Foça Dış Körfez Kıyıları",
            desc: "Açık deniz akıntılarıyla beslenen, ancak körfez taşınımına açık hassas kıyı ekosistemi.",
            pressure: 52,
            oxygen: 74,
            impact: "Posidonia Deniz Çayırları & Kıyı Habitatı"
        }
    };

    const pins = document.querySelectorAll(".map-pin");
    const mapBadge = document.getElementById("map-badge");
    const mapTitle = document.getElementById("map-title");
    const mapDesc = document.getElementById("map-desc");
    const statPressure = document.getElementById("stat-pressure");
    const barPressure = document.getElementById("bar-pressure");
    const statOxygen = document.getElementById("stat-oxygen");
    const barOxygen = document.getElementById("bar-oxygen");
    const statImpact = document.getElementById("stat-impact");

    pins.forEach(pin => {
        pin.addEventListener("click", () => {
            pins.forEach(p => p.classList.remove("active"));
            pin.classList.add("active");

            const d = mapData[pin.getAttribute("data-region")];
            if (!d) return;

            mapBadge.textContent = d.badge;
            mapBadge.className = `status-pill ${d.badgeClass}`;
            mapTitle.textContent = d.title;
            mapDesc.textContent = d.desc;

            statPressure.textContent = `%${d.pressure}`;
            barPressure.style.width = `${d.pressure}%`;

            statOxygen.textContent = `%${d.oxygen}`;
            barOxygen.style.width = `${d.oxygen}%`;

            statImpact.textContent = d.impact;
        });
    });

    // 3. Önce / Şimdi Karşılaştırma Slider'ı (Fare & Dokunmatik)
    const stage = document.getElementById("comparison-stage");
    const layerBefore = document.getElementById("layer-before");
    const divider = document.getElementById("slider-divider");
    let isDragging = false;

    const updateSlider = (clientX) => {
        const rect = stage.getBoundingClientRect();
        let pos = ((clientX - rect.left) / rect.width) * 100;
        pos = Math.max(5, Math.min(95, pos));
        layerBefore.style.clipPath = `inset(0 ${100 - pos}% 0 0)`;
        divider.style.left = `${pos}%`;
    };

    stage.addEventListener("mousedown", (e) => {
        isDragging = true;
        updateSlider(e.clientX);
    });

    window.addEventListener("mousemove", (e) => {
        if (isDragging) updateSlider(e.clientX);
    });

    window.addEventListener("mouseup", () => {
        isDragging = false;
    });

    stage.addEventListener("touchstart", (e) => {
        isDragging = true;
        updateSlider(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener("touchmove", (e) => {
        if (isDragging) updateSlider(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener("touchend", () => {
        isDragging = false;
    });

    // 4. Zaman Tüneli Etkileşimi
    const timelineData = {
        "1960": {
            year: "1960'lar",
            title: "Doğal Nehir Rejimi ve Geniş Sulak Alanlar",
            desc: "Gediz Nehri'nin doğal taşkın döngüsü deltayı beslerken, kıyı şeridi zengin deniz çayırları ve berrak sularla çevriliydi."
        },
        "1990": {
            year: "1990'lar",
            title: "Hızlı Sanayileşme ve Kentsel Büyüme",
            desc: "Havza boyunca artan endüstriyel üretim ve kıyı yerleşimlerindeki nüfus artışı su kalitesi üzerindeki ilk ciddi baskıyı yarattı."
        },
        "2010": {
            year: "2010'lar",
            title: "Koruma Statüleri ve İklim Baskısı",
            desc: "Ramsar koruma alanlarına rağmen kuraklık, tatlı su azalması ve körfez içi sirkülasyon sorunları belirginleşti."
        },
        "2026": {
            year: "2026 — Bugün",
            title: "Veri Odaklı Topluluk Farkındalığı",
            desc: "Çiğli, Foça, Menemen ve Karşıyaka hattında bilimsel verilerin şeffaf paylaşımıyla ekolojik restorasyon ve maviye dönüş arayışı."
        }
    };

    const timeTabs = document.querySelectorAll(".time-tab");
    const tlYear = document.getElementById("tl-year");
    const tlTitle = document.getElementById("tl-title");
    const tlDesc = document.getElementById("tl-desc");

    timeTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            timeTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");

            const item = timelineData[tab.dataset.year];
            if (!item) return;

            tlYear.textContent = item.year;
            tlTitle.textContent = item.title;
            tlDesc.textContent = item.desc;
        });
    });
});
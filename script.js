/**
 * iStore Uzbekistan — Premium Apple E-Commerce Store
 * Pure Vanilla JavaScript (ES6+)
 */

'use strict';

/* ==========================================================================
   1. PRODUCT DATABASE (14 Realistic Apple Products in UZS)
   ========================================================================== */
const PRODUCTS = [
    {
        id: 1,
        name: "iPhone 16 Pro Max",
        model: "A3296",
        category: "iPhone",
        basePrice: 17490000,
        oldPrice: 18600000,
        isNew: true,
        isBestSeller: true,
        releaseOrder: 14,
        defaultStorage: "256 GB",
        storages: [
            { label: "256 GB", priceDiff: 0 },
            { label: "512 GB", priceDiff: 2600000 },
            { label: "1 TB", priceDiff: 5200000 }
        ],
        colors: [
            { name: "Sahro Titani", hex: "#C2A98E" },
            { name: "Tabiiy Titan", hex: "#9A9893" },
            { name: "Qora Titan", hex: "#2C2C2E" },
            { name: "Oq Titan", hex: "#F2F2F7" }
        ],
        image: "https://images.unsplash.com/photo-1726587912121-ea21fcc57ff8?auto=format&fit=crop&w=800&q=85",
        description: "Eng katta 6.9 dyuymli Super Retina XDR displey, yangi Camera Control tugmasi, 4K 120 kadrli Dolby Vision video yozish va mislsiz A18 Pro protsessori.",
        specs: {
            "Displey": "6.9\" Super Retina XDR OLED, 120Hz ProMotion",
            "Protsessor": "Apple A18 Pro (3 nm)",
            "Asosiy kamera": "48 MP Fusion + 48 MP Ultra Wide + 12 MP 5x Telephoto",
            "Korpus": "5-darajali Titan va Ceramic Shield",
            "Batareya": "33 soatgacha video ijro etish"
        }
    },
    {
        id: 2,
        name: "iPhone 16 Pro",
        model: "A3293",
        category: "iPhone",
        basePrice: 15290000,
        oldPrice: 16100000,
        isNew: true,
        isBestSeller: true,
        releaseOrder: 13,
        defaultStorage: "128 GB",
        storages: [
            { label: "128 GB", priceDiff: 0 },
            { label: "256 GB", priceDiff: 1400000 },
            { label: "512 GB", priceDiff: 3900000 }
        ],
        colors: [
            { name: "Tabiiy Titan", hex: "#9A9893" },
            { name: "Sahro Titani", hex: "#C2A98E" },
            { name: "Qora Titan", hex: "#2C2C2E" }
        ],
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=85",
        description: "Ixcham 6.3 dyuymli korpusda Pro darajasidagi barcha imkoniyatlar. Studio sifatidagi 4 ta mikrofon va 5 karra optik yaqinlashtirish.",
        specs: {
            "Displey": "6.3\" Super Retina XDR OLED, 120Hz",
            "Protsessor": "Apple A18 Pro",
            "Kamera": "48 MP Pro kamera tizimi (5x Zoom)",
            "Ulanish": "USB-C (USB 3 tezligi 10 Gbit/s)",
            "Himoya": "IP68 suv va changdan himoya"
        }
    },
    {
        id: 3,
        name: "iPhone 16",
        model: "A3287",
        category: "iPhone",
        basePrice: 11890000,
        oldPrice: null,
        isNew: true,
        isBestSeller: false,
        releaseOrder: 12,
        defaultStorage: "128 GB",
        storages: [
            { label: "128 GB", priceDiff: 0 },
            { label: "256 GB", priceDiff: 1350000 },
            { label: "512 GB", priceDiff: 3800000 }
        ],
        colors: [
            { name: "Ultramarin", hex: "#5B7CFA" },
            { name: "Feruza", hex: "#64B6AC" },
            { name: "Pushti", hex: "#F4A6C8" },
            { name: "Qora", hex: "#1D1D1F" }
        ],
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=85",
        description: "Yangi A18 chipi, Action Button, Camera Control tugmasi va yorqin ranglardagi alyuminiy korpus. Apple Intelligence uchun maxsus yaratilgan.",
        specs: {
            "Displey": "6.1\" Super Retina XDR OLED",
            "Protsessor": "Apple A18 (5 yadroli GPU)",
            "Kamera": "48 MP Fusion + 12 MP Ultra Wide (Makro)",
            "Quvvatlash": "MagSafe 25W gacha tezkor quvvatlash",
            "OS": "iOS 18"
        }
    },
    {
        id: 4,
        name: "MacBook Air 13\" M3",
        model: "MRXN3",
        category: "MacBook",
        basePrice: 14490000,
        oldPrice: 15990000,
        isNew: false,
        isBestSeller: true,
        releaseOrder: 9,
        defaultStorage: "256 GB SSD",
        storages: [
            { label: "256 GB SSD", priceDiff: 0 },
            { label: "512 GB SSD", priceDiff: 2500000 }
        ],
        colors: [
            { name: "Yarim tun (Midnight)", hex: "#1E242B" },
            { name: "Yulduz nuri (Starlight)", hex: "#E3DCD2" },
            { name: "Kosmik kulrang", hex: "#7D7E80" }
        ],
        image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=85",
        description: "Atigi 1.13 sm qalinlikdagi o‘ta yengil va shovqinsiz noutbuk. Apple M3 chipi bilan 18 soatgacha batareya quvvati va ikkita tashqi monitorni qo‘llab-quvvatlash.",
        specs: {
            "Displey": "13.6\" Liquid Retina (2560x1664), 500 nit",
            "Protsessor": "Apple M3 (8 yadroli CPU, 8 yadroli GPU)",
            "Operativ xotira": "16 GB Unified Memory",
            "Vazni": "1.24 kg",
            "Portlar": "MagSafe 3, 2x Thunderbolt / USB 4"
        }
    },
    {
        id: 5,
        name: "MacBook Pro 14\" M4 Pro",
        model: "MX2H3",
        category: "MacBook",
        basePrice: 25990000,
        oldPrice: 27400000,
        isNew: true,
        isBestSeller: true,
        releaseOrder: 15,
        defaultStorage: "512 GB SSD",
        storages: [
            { label: "512 GB SSD", priceDiff: 0 },
            { label: "1 TB SSD", priceDiff: 3200000 }
        ],
        colors: [
            { name: "Kosmik qora (Space Black)", hex: "#202022" },
            { name: "Kumushrang (Silver)", hex: "#E3E4E6" }
        ],
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=85",
        description: "Murakkab 3D render, dasturlash va 8K video montaj uchun yaratilgan professional ish stansiyasi. Liquid Retina XDR displeyi 1600 nit yorqinlikka ega.",
        specs: {
            "Displey": "14.2\" Liquid Retina XDR, ProMotion 120Hz",
            "Protsessor": "Apple M4 Pro (12 yadroli CPU, 16 yadroli GPU)",
            "Operativ xotira": "24 GB Unified Memory",
            "Portlar": "3x Thunderbolt 5, HDMI, SDXC, MagSafe 3",
            "Batareya": "22 soatgacha avtonom ishlash"
        }
    },
    {
        id: 6,
        name: "MacBook Pro 16\" M4 Max",
        model: "MX313",
        category: "MacBook",
        basePrice: 42900000,
        oldPrice: null,
        isNew: true,
        isBestSeller: false,
        releaseOrder: 16,
        defaultStorage: "1 TB SSD",
        storages: [
            { label: "1 TB SSD", priceDiff: 0 },
            { label: "2 TB SSD", priceDiff: 5800000 }
        ],
        colors: [
            { name: "Kosmik qora (Space Black)", hex: "#202022" },
            { name: "Kumushrang (Silver)", hex: "#E3E4E6" }
        ],
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=85",
        description: "Apple tarixidagi eng kuchli noutbuk. 36 GB tezkor xotira va M4 Max grafik protsessori eng og‘ir loyihalarni soniyalar ichida bajaradi.",
        specs: {
            "Displey": "16.2\" Liquid Retina XDR (3456x2234)",
            "Protsessor": "Apple M4 Max (14 yadroli CPU, 32 yadroli GPU)",
            "Operativ xotira": "36 GB Unified Memory",
            "Audio": "6 ta dinamikli Hi-Fi ovoz tizimi",
            "Quvvatlagich": "140W USB-C Power Adapter"
        }
    },
    {
        id: 7,
        name: "iPad Pro 13\" M4",
        model: "MVX23",
        category: "iPad",
        basePrice: 16890000,
        oldPrice: 17900000,
        isNew: true,
        isBestSeller: false,
        releaseOrder: 11,
        defaultStorage: "256 GB",
        storages: [
            { label: "256 GB", priceDiff: 0 },
            { label: "512 GB", priceDiff: 2600000 },
            { label: "1 TB", priceDiff: 5900000 }
        ],
        colors: [
            { name: "Kosmik qora", hex: "#232325" },
            { name: "Kumushrang", hex: "#E2E3E5" }
        ],
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=85",
        description: "Atigi 5.1 mm qalinlikdagi dunyodagi eng ingichka Apple qurilmasi. Tandem OLED texnologiyasiga ega Ultra Retina XDR displeyi va M4 chipi.",
        specs: {
            "Displey": "13\" Ultra Retina XDR Tandem OLED, 120Hz",
            "Protsessor": "Apple M4 chipi",
            "Qalinligi": "5.1 mm (579 gramm)",
            "Moslik": "Apple Pencil Pro va Magic Keyboard",
            "Kamera": "12 MP Wide + LiDAR skaner"
        }
    },
    {
        id: 8,
        name: "iPad Air 11\" M2",
        model: "MUWC3",
        category: "iPad",
        basePrice: 8290000,
        oldPrice: 8900000,
        isNew: false,
        isBestSeller: false,
        releaseOrder: 8,
        defaultStorage: "128 GB",
        storages: [
            { label: "128 GB", priceDiff: 0 },
            { label: "256 GB", priceDiff: 1300000 }
        ],
        colors: [
            { name: "Moviy (Blue)", hex: "#9EB7C9" },
            { name: "Binafsha (Purple)", hex: "#B9B2C8" },
            { name: "Kosmik kulrang", hex: "#6E6E73" }
        ],
        image: "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?auto=format&fit=crop&w=800&q=85",
        description: "O‘qish, dizayn va kundalik vazifalar uchun ideal muvozanat. M2 chipi va gorizontal joylashgan 12 MP old kamera.",
        specs: {
            "Displey": "11\" Liquid Retina True Tone",
            "Protsessor": "Apple M2 (8 yadroli CPU)",
            "Xavfsizlik": "Yuqori tugmadagi Touch ID",
            "Wi-Fi": "Wi-Fi 6E tezkor simsiz aloqa",
            "Moslik": "Apple Pencil Pro"
        }
    },
    {
        id: 9,
        name: "Apple Watch Ultra 2",
        model: "MX4P3",
        category: "Apple Watch",
        basePrice: 10490000,
        oldPrice: 11200000,
        isNew: true,
        isBestSeller: false,
        releaseOrder: 10,
        defaultStorage: "64 GB",
        storages: [
            { label: "64 GB (49 mm)", priceDiff: 0 }
        ],
        colors: [
            { name: "Qora Titan (Black Titanium)", hex: "#242426" },
            { name: "Tabiiy Titan", hex: "#B8B4AC" }
        ],
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=85",
        description: "Ekstremal sport va sarguzashtlar uchun 49 mm titan korpus, 3000 nit yorqinlikdagi sapfir oyna va 72 soatgacha batareya ishlashi.",
        specs: {
            "Korpus": "49 mm aerokosmik titan, 100m suvga chidamli",
            "Displey": "Always-On Retina LTPO OLED (3000 nit)",
            "Protsessor": "S9 SiP (Double Tap imo-ishorasi)",
            "GPS": "Ikki chastotali aniq L1 va L5 GPS",
            "Batareya": "36 soat (kam quvvat rejimida 72 soat)"
        }
    },
    {
        id: 10,
        name: "Apple Watch Series 10",
        model: "MWWE3",
        category: "Apple Watch",
        basePrice: 5690000,
        oldPrice: 6150000,
        isNew: true,
        isBestSeller: false,
        releaseOrder: 10,
        defaultStorage: "64 GB",
        storages: [
            { label: "42 mm", priceDiff: 0 },
            { label: "46 mm", priceDiff: 450000 }
        ],
        colors: [
            { name: "Jet Black Alyuminiy", hex: "#141416" },
            { name: "Pushti oltin (Rose Gold)", hex: "#E5C1B5" },
            { name: "Kumushrang", hex: "#E3E4E6" }
        ],
        image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=85",
        description: "Eng ingichka va eng katta ekranli Apple Watch. Suv harorati va chuqurligi datchigi, uyqu apnoesini kuzatish hamda 30 daqiqada 80% quvvatlanish.",
        specs: {
            "Displey": "Keng burchakli OLED Retina (40% yorqinroq)",
            "Qalinligi": "Atigi 9.7 mm",
            "Salomatlik": "EKG, yurak urishi, uyqu tahlili",
            "Chip": "S10 SiP",
            "Suvdan himoya": "WR50 (suzish uchun mos)"
        }
    },
    {
        id: 11,
        name: "AirPods Pro 2 (USB-C)",
        model: "MTJV3",
        category: "AirPods",
        basePrice: 3190000,
        oldPrice: 3550000,
        isNew: false,
        isBestSeller: true,
        releaseOrder: 7,
        defaultStorage: "MagSafe USB-C",
        storages: [
            { label: "MagSafe USB-C", priceDiff: 0 }
        ],
        colors: [
            { name: "Oq (White)", hex: "#F5F5F7" }
        ],
        image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=800&q=85",
        description: "H2 chipi bilan 2 barobar kuchliroq faol shovqinni kamaytirish (ANC), Adaptive Audio va chang hamda terdan IP54 himoyasi.",
        specs: {
            "Protsessor": "Apple H2 quloqchin chipi + U1 keys chipi",
            "Shovqin nazorati": "Active Noise Cancellation + Transparency",
            "Ishlash vaqti": "Bir quvvatda 6 soat (keys bilan 30 soat)",
            "Quvvatlash": "USB-C, MagSafe, Apple Watch quvvatlagichi",
            "Komplekt": "4 o‘lchamdagi silikon uchliklar (XS, S, M, L)"
        }
    },
    {
        id: 12,
        name: "AirPods Max (USB-C)",
        model: "MWW43",
        category: "AirPods",
        basePrice: 7390000,
        oldPrice: null,
        isNew: true,
        isBestSeller: false,
        releaseOrder: 9,
        defaultStorage: "USB-C 2024",
        storages: [
            { label: "USB-C 2024", priceDiff: 0 }
        ],
        colors: [
            { name: "Yarim tun (Midnight)", hex: "#23272E" },
            { name: "Yulduz nuri", hex: "#E5DFD5" },
            { name: "Moviy", hex: "#7695B3" },
            { name: "Apelsin", hex: "#E88B68" }
        ],
        image: "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?auto=format&fit=crop&w=800&q=85",
        description: "High-Fidelity studio ovozi, bosh harakatini kuzatuvchi fazoviy audio (Spatial Audio) va xotira ko‘pikli yumshoq yostiqchalar.",
        specs: {
            "Drayver": "Apple maxsus 40 mm dinamik drayveri",
            "Protsessor": "Har bir quloqchinda Apple H1 chipi",
            "Boshqaruv": "Digital Crown ovoz va trek boshqaruvi",
            "Batareya": "20 soatgacha ANC bilan tinglash",
            "Port": "USB-C (Lossless audio qo‘llab-quvvatlaydi)"
        }
    },
    {
        id: 13,
        name: "Apple MagSafe Battery Pack & Charger",
        model: "MHXH3",
        category: "Aksessuarlar",
        basePrice: 690000,
        oldPrice: 820000,
        isNew: false,
        isBestSeller: false,
        releaseOrder: 5,
        defaultStorage: "1 metr (25W)",
        storages: [
            { label: "1 metr (25W)", priceDiff: 0 },
            { label: "2 metr (25W)", priceDiff: 180000 }
        ],
        colors: [
            { name: "Kumushrang / Oq", hex: "#EBEBF0" }
        ],
        image: "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?auto=format&fit=crop&w=800&q=85",
        description: "iPhone 12 dan iPhone 16 Pro Max gacha barcha modellarga magnit orqali aniq yopishuvchi tezkor simsiz quvvatlash qurilmasi.",
        specs: {
            "Quvvat": "25W gacha tezkor simsiz quvvatlash",
            "Ulagich": "USB-C to‘qilgan mustahkam kabel",
            "Moslik": "iPhone 12–16 seriyalari va AirPods",
            "Material": "Anodlangan alyuminiy korpus"
        }
    },
    {
        id: 14,
        name: "Apple Pencil Pro",
        model: "MX2D3",
        category: "Aksessuarlar",
        basePrice: 1790000,
        oldPrice: 1950000,
        isNew: true,
        isBestSeller: false,
        releaseOrder: 8,
        defaultStorage: "Standart",
        storages: [
            { label: "Standart", priceDiff: 0 }
        ],
        colors: [
            { name: "Oq mat", hex: "#F5F5F7" }
        ],
        image: "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?auto=format&fit=crop&w=800&q=85",
        description: "Siqish (Squeeze), aylantirish (Barrel Roll) datchiklari va haptik tebranish qayta aloqasi bilan rassom va dizaynerlar uchun mukammal vosita.",
        specs: {
            "Yangi funksiyalar": "Squeeze, Barrel Roll, Hover, Find My",
            "Quvvatlash": "iPad yoniga magnit orqali ulanadi",
            "Moslik": "iPad Pro (M4) va iPad Air (M2)",
            "Vazni": "19.15 gramm"
        }
    }
];

/* ==========================================================================
   2. APPLICATION STATE & LOCALSTORAGE
   ========================================================================== */
const STORAGE_KEYS = {
    CART: 'istore_uz_cart_v1',
    FAVORITES: 'istore_uz_favs_v1',
    PROMO: 'istore_uz_promo_v1'
};

let state = {
    selectedCategory: 'all',
    searchQuery: '',
    sortBy: 'featured',
    cart: loadFromStorage(STORAGE_KEYS.CART, []),
    favorites: loadFromStorage(STORAGE_KEYS.FAVORITES, []),
    promoApplied: loadFromStorage(STORAGE_KEYS.PROMO, false)
};

function loadFromStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
        console.warn('LocalStorage o‘qishda xatolik:', error);
        return fallback;
    }
}

function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.warn('LocalStorage yozishda xatolik:', error);
    }
}

/* ==========================================================================
   3. FORMATTING & HELPER UTILITIES
   ========================================================================== */
function formatUZS(amount) {
    return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so‘m';
}

function calculateDiscountPercent(oldPrice, currentPrice) {
    if (!oldPrice || oldPrice <= currentPrice) return null;
    return Math.round(((oldPrice - currentPrice) / oldPrice) * 100);
}

function getFallbackSVG(productName) {
    const encoded = encodeURIComponent(productName);
    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='450' viewBox='0 0 600 450'%3E%3Crect width='600' height='450' fill='%23F5F5F7'/%3E%3Ctext x='300' y='225' fill='%2386868B' font-family='sans-serif' font-size='20' font-weight='600' text-anchor='middle'%3E${encoded}%3C/text%3E%3C/svg%3E`;
}

function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#32D74B" stroke-width="2.5">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.style.transition = 'all 0.25s ease';
        setTimeout(() => toast.remove(), 250);
    }, 3000);
}

/* ==========================================================================
   4. PRODUCT CARD & CATALOG RENDERING
   ========================================================================== */
function createProductCardHTML(product) {
    const isFav = state.favorites.includes(product.id);
    const discount = calculateDiscountPercent(product.oldPrice, product.basePrice);

    const colorDotsHTML = product.colors
        .map(c => `<span class="color-dot" style="background-color: ${c.hex};" title="${c.name}"></span>`)
        .join('');

    return `
        <article class="product-card" data-product-id="${product.id}">
            <div class="card-badges">
                ${discount ? `<span class="badge badge-discount">-${discount}%</span>` : ''}
                ${product.isNew ? `<span class="badge badge-new">Yangi</span>` : ''}
            </div>

            <button type="button" class="fav-toggle-btn ${isFav ? 'active' : ''}" data-fav-id="${product.id}" aria-label="Sevimlilarga qo‘shish" title="Sevimlilar">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
            </button>

            <div class="product-img-container" data-open-modal="${product.id}">
                <img 
                    src="${product.image}" 
                    alt="${product.name}" 
                    loading="lazy"
                    onerror="this.onerror=null; this.src='${getFallbackSVG(product.name)}';"
                >
            </div>

            <div>
                <div class="product-meta">
                    <span>${product.category}</span>
                    <span>Model: ${product.model}</span>
                </div>

                <h3 class="product-title" data-open-modal="${product.id}">${product.name}</h3>
                <p class="product-specs-line">${product.defaultStorage} • ${product.colors[0].name}</p>

                <div class="color-dots" aria-label="Mavjud ranglar">
                    ${colorDotsHTML}
                </div>

                <div class="product-price-block">
                    ${product.oldPrice ? `<span class="old-price">${formatUZS(product.oldPrice)}</span>` : ''}
                    <span class="current-price">${formatUZS(product.basePrice)}</span>
                </div>

                <div class="product-card-actions">
                    <button type="button" class="btn btn-primary" data-quick-add="${product.id}">Savatga qo‘shish</button>
                    <button type="button" class="btn btn-outline" data-open-modal="${product.id}">Batafsil</button>
                </div>
            </div>
        </article>
    `;
}

function getFilteredAndSortedProducts() {
    let list = [...PRODUCTS];

    // Filter by category
    if (state.selectedCategory !== 'all') {
        list = list.filter(item => item.category.toLowerCase() === state.selectedCategory.toLowerCase());
    }

    // Filter by search query (name, model, category)
    if (state.searchQuery.trim() !== '') {
        const q = state.searchQuery.trim().toLowerCase();
        list = list.filter(item =>
            item.name.toLowerCase().includes(q) ||
            item.model.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q)
        );
    }

    // Sorting
    switch (state.sortBy) {
        case 'price-asc':
            list.sort((a, b) => a.basePrice - b.basePrice);
            break;
        case 'price-desc':
            list.sort((a, b) => b.basePrice - a.basePrice);
            break;
        case 'name-asc':
            list.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'newest':
            list.sort((a, b) => b.releaseOrder - a.releaseOrder);
            break;
        default:
            // Featured order
            break;
    }

    return list;
}

function renderCatalog() {
    const grid = document.getElementById('productsGrid');
    const countText = document.getElementById('resultsCountText');
    const resetBtn = document.getElementById('resetFiltersBtn');
    if (!grid) return;

    const filtered = getFilteredAndSortedProducts();

    countText.textContent = `${filtered.length} ta mahsulot ko‘rsatilmoqda`;
    const isFiltered = state.selectedCategory !== 'all' || state.searchQuery.trim() !== '' || state.sortBy !== 'featured';
    resetBtn.hidden = !isFiltered;

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-catalog">
                <h3>Hech qanday mahsulot topilmadi</h3>
                <p>“${state.searchQuery}” so‘rovi yoki tanlangan toifa bo‘yicha natija mavjud emas.</p>
                <button type="button" class="btn btn-primary" id="emptyResetBtn">Barcha mahsulotlarni ko‘rsatish</button>
            </div>
        `;
        const emptyReset = document.getElementById('emptyResetBtn');
        if (emptyReset) {
            emptyReset.addEventListener('click', resetAllFilters);
        }
        return;
    }

    grid.innerHTML = filtered.map(createProductCardHTML).join('');
}

function renderFeaturedSections() {
    const bestSellersGrid = document.getElementById('bestSellersGrid');
    const newArrivalsGrid = document.getElementById('newArrivalsGrid');

    if (bestSellersGrid) {
        const bestSellers = PRODUCTS.filter(p => p.isBestSeller).slice(0, 4);
        bestSellersGrid.innerHTML = bestSellers.map(createProductCardHTML).join('');
    }

    if (newArrivalsGrid) {
        const newArrivals = PRODUCTS.filter(p => p.isNew).slice(0, 4);
        newArrivalsGrid.innerHTML = newArrivals.map(createProductCardHTML).join('');
    }
}

function setCategoryFilter(category) {
    state.selectedCategory = category;

    // Sync category pills
    document.querySelectorAll('#categoryPills .pill-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category.toLowerCase() === category.toLowerCase());
    });

    // Sync desktop nav links
    document.querySelectorAll('.desktop-nav .nav-link').forEach(link => {
        if (link.dataset.category) {
            link.classList.toggle('active', link.dataset.category.toLowerCase() === category.toLowerCase());
        }
    });

    renderCatalog();
}

function resetAllFilters() {
    state.selectedCategory = 'all';
    state.searchQuery = '';
    state.sortBy = 'featured';

    const catalogInput = document.getElementById('catalogSearchInput');
    const clearBtn = document.getElementById('clearCatalogSearch');
    const sortSelect = document.getElementById('sortSelect');

    if (catalogInput) catalogInput.value = '';
    if (clearBtn) clearBtn.hidden = true;
    if (sortSelect) sortSelect.value = 'featured';

    setCategoryFilter('all');
}

/* ==========================================================================
   5. PRODUCT DETAILS MODAL (DYNAMIC STORAGE & COLOR SELECTION)
   ========================================================================== */
function openProductModal(productId) {
    const product = PRODUCTS.find(p => p.id === Number(productId));
    if (!product) return;

    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('productModalBody');

    let selectedStorageIndex = 0;
    let selectedColorIndex = 0;
    let quantity = 1;

    function renderModalContent() {
        const currentStorage = product.storages[selectedStorageIndex];
        const currentColor = product.colors[selectedColorIndex];
        const finalUnitPrice = product.basePrice + currentStorage.priceDiff;
        const oldUnitPrice = product.oldPrice ? product.oldPrice + currentStorage.priceDiff : null;

        const storageChips = product.storages.map((st, idx) => `
            <button type="button" class="option-chip ${idx === selectedStorageIndex ? 'active' : ''}" data-storage-idx="${idx}">
                ${st.label}
            </button>
        `).join('');

        const colorChips = product.colors.map((col, idx) => `
            <button type="button" class="option-chip ${idx === selectedColorIndex ? 'active' : ''}" data-color-idx="${idx}" style="display:inline-flex; align-items:center; gap:6px;">
                <span class="color-dot" style="background-color:${col.hex}; width:12px; height:12px;"></span>
                ${col.name}
            </button>
        `).join('');

        const specsRows = Object.entries(product.specs).map(([key, val]) => `
            <tr>
                <td>${key}</td>
                <td>${val}</td>
            </tr>
        `).join('');

        modalBody.innerHTML = `
            <div class="modal-product-grid">
                <div class="modal-image-box">
                    <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null; this.src='${getFallbackSVG(product.name)}';">
                </div>

                <div class="modal-info-box">
                    <span class="section-eyebrow">${product.category} • Model: ${product.model}</span>
                    <h2>${product.name}</h2>
                    <p class="modal-description">${product.description}</p>

                    <div class="product-price-block">
                        ${oldUnitPrice ? `<span class="old-price">${formatUZS(oldUnitPrice)}</span>` : ''}
                        <span class="current-price" style="font-size:1.55rem;">${formatUZS(finalUnitPrice)}</span>
                    </div>

                    <div class="modal-option-group">
                        <span class="modal-option-label">Rangni tanlang: <strong>${currentColor.name}</strong></span>
                        <div class="option-pills">${colorChips}</div>
                    </div>

                    <div class="modal-option-group">
                        <span class="modal-option-label">Xotira hajmi / Versiya:</span>
                        <div class="option-pills">${storageChips}</div>
                    </div>

                    <table class="modal-specs-table">
                        <tbody>${specsRows}</tbody>
                    </table>

                    <div class="modal-purchase-bar">
                        <div class="qty-selector">
                            <button type="button" id="modalDecQty" aria-label="Kamaytirish">&minus;</button>
                            <span id="modalQtyValue">${quantity}</span>
                            <button type="button" id="modalIncQty" aria-label="Oshirish">+</button>
                        </div>
                        <button type="button" class="btn btn-primary btn-lg" style="flex:1;" id="modalAddToCartBtn">
                            Savatga qo‘shish
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Attach internal modal listeners
        modalBody.querySelectorAll('[data-storage-idx]').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedStorageIndex = Number(btn.dataset.storageIdx);
                renderModalContent();
            });
        });

        modalBody.querySelectorAll('[data-color-idx]').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedColorIndex = Number(btn.dataset.colorIdx);
                renderModalContent();
            });
        });

        document.getElementById('modalDecQty').addEventListener('click', () => {
            if (quantity > 1) {
                quantity--;
                document.getElementById('modalQtyValue').textContent = quantity;
            }
        });

        document.getElementById('modalIncQty').addEventListener('click', () => {
            if (quantity < 10) {
                quantity++;
                document.getElementById('modalQtyValue').textContent = quantity;
            }
        });

        document.getElementById('modalAddToCartBtn').addEventListener('click', () => {
            addToCart({
                productId: product.id,
                name: product.name,
                image: product.image,
                color: currentColor.name,
                storage: currentStorage.label,
                unitPrice: finalUnitPrice,
                quantity: quantity
            });
            closeAllModalsAndDrawers();
            openCartDrawer();
        });
    }

    renderModalContent();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
}

/* ==========================================================================
   6. SHOPPING CART SYSTEM (PERSISTENT WITH LOCALSTORAGE)
   ========================================================================== */
function addToCart({ productId, name, image, color, storage, unitPrice, quantity = 1 }) {
    const variantKey = `${productId}-${color}-${storage}`;
    const existing = state.cart.find(item => item.variantKey === variantKey);

    if (existing) {
        existing.quantity += quantity;
    } else {
        state.cart.push({
            variantKey,
            productId,
            name,
            image,
            color,
            storage,
            unitPrice,
            quantity
        });
    }

    saveToStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI();
    showToast(`“${name}” savatga qo‘shildi`);
}

function quickAddToCart(productId) {
    const product = PRODUCTS.find(p => p.id === Number(productId));
    if (!product) return;

    addToCart({
        productId: product.id,
        name: product.name,
        image: product.image,
        color: product.colors[0].name,
        storage: product.storages[0].label,
        unitPrice: product.basePrice,
        quantity: 1
    });
}

function updateCartItemQuantity(variantKey, delta) {
    const item = state.cart.find(i => i.variantKey === variantKey);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        state.cart = state.cart.filter(i => i.variantKey !== variantKey);
    }

    saveToStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI();
}

function removeCartItem(variantKey) {
    state.cart = state.cart.filter(i => i.variantKey !== variantKey);
    saveToStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI();
    showToast('Mahsulot savatdan o‘chirildi');
}

function calculateCartTotals() {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const discount = state.promoApplied ? Math.round(subtotal * 0.05) : 0;
    const total = subtotal - discount;

    return { totalItems, subtotal, discount, total };
}

function updateCartUI() {
    const badge = document.getElementById('cartCount');
    const drawerCount = document.getElementById('cartDrawerCount');
    const container = document.getElementById('cartItemsContainer');
    const footer = document.getElementById('cartFooter');

    const { totalItems, subtotal, discount, total } = calculateCartTotals();

    if (badge) badge.textContent = totalItems;
    if (drawerCount) drawerCount.textContent = `(${totalItems})`;

    if (!container) return;

    if (state.cart.length === 0) {
        footer.hidden = true;
        container.innerHTML = `
            <div class="drawer-empty-state">
                <svg viewBox="0 0 24 24" width="54" height="54" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
                <h4>Savatingiz hozircha bo‘sh</h4>
                <p>Katalogdan o‘zingizga yoqqan Apple qurilmasini tanlang.</p>
            </div>
        `;
        return;
    }

    footer.hidden = false;
    container.innerHTML = state.cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.onerror=null; this.src='${getFallbackSVG(item.name)}';">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <p class="cart-item-variant">${item.color} • ${item.storage}</p>
                <span class="cart-item-price">${formatUZS(item.unitPrice * item.quantity)}</span>
                <div class="cart-item-controls">
                    <div class="mini-qty">
                        <button type="button" data-cart-dec="${item.variantKey}" aria-label="Kamaytirish">&minus;</button>
                        <span>${item.quantity}</span>
                        <button type="button" data-cart-inc="${item.variantKey}" aria-label="Oshirish">+</button>
                    </div>
                    <button type="button" class="remove-item-btn" data-cart-remove="${item.variantKey}">O‘chirish</button>
                </div>
            </div>
        </div>
    `).join('');

    document.getElementById('cartSubtotal').textContent = formatUZS(subtotal);
    const discountRow = document.getElementById('cartDiscountRow');
    if (state.promoApplied && discount > 0) {
        discountRow.hidden = false;
        document.getElementById('cartDiscountAmount').textContent = `-${formatUZS(discount)}`;
    } else {
        discountRow.hidden = true;
    }
    document.getElementById('cartTotal').textContent = formatUZS(total);
}

/* ==========================================================================
   7. FAVORITES SYSTEM (PERSISTENT WITH LOCALSTORAGE)
   ========================================================================== */
function toggleFavorite(productId) {
    const id = Number(productId);
    const index = state.favorites.indexOf(id);
    const product = PRODUCTS.find(p => p.id === id);

    if (index === -1) {
        state.favorites.push(id);
        if (product) showToast(`“${product.name}” sevimlilarga qo‘shildi`);
    } else {
        state.favorites.splice(index, 1);
        if (product) showToast(`“${product.name}” sevimlilardan olib tashlandi`);
    }

    saveToStorage(STORAGE_KEYS.FAVORITES, state.favorites);
    updateFavoritesUI();
    renderCatalog();
    renderFeaturedSections();
}

function updateFavoritesUI() {
    const badge = document.getElementById('favoritesCount');
    const drawerCount = document.getElementById('favDrawerCount');
    const container = document.getElementById('favoritesItemsContainer');

    if (badge) badge.textContent = state.favorites.length;
    if (drawerCount) drawerCount.textContent = `(${state.favorites.length})`;
    if (!container) return;

    const favProducts = PRODUCTS.filter(p => state.favorites.includes(p.id));

    if (favProducts.length === 0) {
        container.innerHTML = `
            <div class="drawer-empty-state">
                <svg viewBox="0 0 24 24" width="54" height="54" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                <h4>Sevimlilar ro‘yxati bo‘sh</h4>
                <p>Mahsulot kartochkasidagi yurakcha belgisini bosib saqlab qo‘ying.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = favProducts.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.onerror=null; this.src='${getFallbackSVG(item.name)}';">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <p class="cart-item-variant">${item.category} • ${item.defaultStorage}</p>
                <span class="cart-item-price">${formatUZS(item.basePrice)}</span>
                <div class="cart-item-controls">
                    <button type="button" class="btn btn-primary btn-sm" data-quick-add="${item.id}">Savatga</button>
                    <button type="button" class="remove-item-btn" data-fav-id="${item.id}">O‘chirish</button>
                </div>
            </div>
        </div>
    `).join('');
}

/* ==========================================================================
   8. GLOBAL SEARCH OVERLAY
   ========================================================================== */
function openSearchOverlay() {
    const overlay = document.getElementById('searchOverlay');
    const input = document.getElementById('globalSearchInput');
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    setTimeout(() => input.focus(), 100);
    renderGlobalSearchResults(input.value);
}

function closeSearchOverlay() {
    const overlay = document.getElementById('searchOverlay');
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
}

function renderGlobalSearchResults(query) {
    const resultsArea = document.getElementById('searchResultsArea');
    const q = query.trim().toLowerCase();

    if (!q) {
        resultsArea.innerHTML = '';
        return;
    }

    const matches = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.model.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
        resultsArea.innerHTML = `
            <div class="search-empty-state">
                <h3>“${query}” bo‘yicha natija topilmadi</h3>
                <p>Boshqa kalit so‘z kiritib ko‘ring (masalan: iPhone, MacBook, AirPods).</p>
            </div>
        `;
        return;
    }

    resultsArea.innerHTML = matches.map(item => `
        <div class="search-result-card">
            <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null; this.src='${getFallbackSVG(item.name)}';">
            <span style="font-size:0.75rem; color:var(--color-muted);">${item.category} • ${item.model}</span>
            <h4 style="font-size:1rem;">${item.name}</h4>
            <strong style="color:var(--color-accent);">${formatUZS(item.basePrice)}</strong>
            <div style="display:flex; gap:8px; margin-top:auto;">
                <button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-quick-add="${item.id}">Savatga</button>
                <button type="button" class="btn btn-outline btn-sm" data-search-modal="${item.id}">Ko‘rish</button>
            </div>
        </div>
    `).join('');
}

/* ==========================================================================
   9. DRAWERS & MODALS MANAGEMENT
   ========================================================================== */
function openCartDrawer() {
    closeAllModalsAndDrawers();
    document.getElementById('cartBackdrop').classList.add('open');
    document.getElementById('cartDrawer').classList.add('open');
    document.getElementById('cartDrawer').setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
}

function openFavoritesDrawer() {
    closeAllModalsAndDrawers();
    document.getElementById('cartBackdrop').classList.add('open');
    document.getElementById('favoritesDrawer').classList.add('open');
    document.getElementById('favoritesDrawer').setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
}

function openCheckoutModal() {
    const { total } = calculateCartTotals();
    if (total <= 0) return;

    closeAllModalsAndDrawers();
    document.getElementById('checkoutFinalTotal').textContent = formatUZS(total);
    const checkoutModal = document.getElementById('checkoutModal');
    checkoutModal.classList.add('open');
    checkoutModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
}

function closeAllModalsAndDrawers() {
    document.getElementById('cartBackdrop').classList.remove('open');
    document.getElementById('cartDrawer').classList.remove('open');
    document.getElementById('favoritesDrawer').classList.remove('open');
    document.getElementById('productModal').classList.remove('open');
    document.getElementById('checkoutModal').classList.remove('open');
    document.getElementById('mobileDrawer').classList.remove('open');
    document.getElementById('mobileMenuBtn').classList.remove('active');
    document.body.classList.remove('no-scroll');
}

/* ==========================================================================
   10. EVENT LISTENERS & INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    // Initial Render
    renderCatalog();
    renderFeaturedSections();
    updateCartUI();
    updateFavoritesUI();

    // Global Event Delegation for Dynamic Buttons
    document.addEventListener('click', (e) => {
        // Open Product Modal
        const openModalBtn = e.target.closest('[data-open-modal]');
        if (openModalBtn) {
            openProductModal(openModalBtn.dataset.openModal);
            return;
        }

        // Open Product Modal from Hero or Promo
        const directProductBtn = e.target.closest('[data-product-id]');
        if (directProductBtn && directProductBtn.tagName === 'BUTTON') {
            openProductModal(directProductBtn.dataset.productId);
            return;
        }

        // Open Product Modal from Search Overlay
        const searchModalBtn = e.target.closest('[data-search-modal]');
        if (searchModalBtn) {
            closeSearchOverlay();
            openProductModal(searchModalBtn.dataset.searchModal);
            return;
        }

        // Quick Add to Cart
        const quickAddBtn = e.target.closest('[data-quick-add]');
        if (quickAddBtn) {
            quickAddToCart(quickAddBtn.dataset.quickAdd);
            return;
        }

        // Toggle Favorite
        const favBtn = e.target.closest('[data-fav-id]');
        if (favBtn) {
            toggleFavorite(favBtn.dataset.favId);
            return;
        }

        // Cart Quantity & Remove
        const incBtn = e.target.closest('[data-cart-inc]');
        if (incBtn) {
            updateCartItemQuantity(incBtn.dataset.cartInc, 1);
            return;
        }

        const decBtn = e.target.closest('[data-cart-dec]');
        if (decBtn) {
            updateCartItemQuantity(decBtn.dataset.cartDec, -1);
            return;
        }

        const remBtn = e.target.closest('[data-cart-remove]');
        if (remBtn) {
            removeCartItem(remBtn.dataset.cartRemove);
            return;
        }

        // Category Cards or Nav Links
        const catTrigger = e.target.closest('[data-category]');
        if (catTrigger && !catTrigger.classList.contains('pill-btn')) {
            const cat = catTrigger.dataset.category;
            setCategoryFilter(cat);
            if (catTrigger.classList.contains('mobile-nav-link')) {
                closeAllModalsAndDrawers();
            }
            if (cat !== 'all') {
                const catalogEl = document.getElementById('katalog');
                if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
            }
        }

        // Dropdown Specific Model Links
        const modelTrigger = e.target.closest('[data-filter-model]');
        if (modelTrigger) {
            const modelName = modelTrigger.dataset.filterModel;
            state.selectedCategory = 'all';
            state.searchQuery = modelName;
            const catalogInput = document.getElementById('catalogSearchInput');
            if (catalogInput) catalogInput.value = modelName;
            document.getElementById('clearCatalogSearch').hidden = false;
            setCategoryFilter('all');
        }
    });

    // Category Filter Pills
    document.querySelectorAll('#categoryPills .pill-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            setCategoryFilter(btn.dataset.category);
        });
    });

    // Inline Catalog Search
    const catalogSearchInput = document.getElementById('catalogSearchInput');
    const clearCatalogSearch = document.getElementById('clearCatalogSearch');

    if (catalogSearchInput) {
        catalogSearchInput.addEventListener('input', (e) => {
            state.searchQuery = e.target.value;
            clearCatalogSearch.hidden = state.searchQuery.length === 0;
            renderCatalog();
        });
    }

    if (clearCatalogSearch) {
        clearCatalogSearch.addEventListener('click', () => {
            catalogSearchInput.value = '';
            state.searchQuery = '';
            clearCatalogSearch.hidden = true;
            renderCatalog();
        });
    }

    // Sort Select
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            state.sortBy = e.target.value;
            renderCatalog();
        });
    }

    // Reset Filters Button
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', resetAllFilters);
    }

    // Sort Newest Trigger from New Arrivals Section
    const sortNewestTrigger = document.getElementById('sortNewestTrigger');
    if (sortNewestTrigger) {
        sortNewestTrigger.addEventListener('click', () => {
            state.sortBy = 'newest';
            if (sortSelect) sortSelect.value = 'newest';
            renderCatalog();
            document.getElementById('katalog').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Header Actions (Search, Cart, Favorites, Mobile Menu)
    document.getElementById('openSearchBtn').addEventListener('click', openSearchOverlay);
    document.getElementById('closeSearchBtn').addEventListener('click', closeSearchOverlay);
    document.getElementById('openCartBtn').addEventListener('click', openCartDrawer);
    document.getElementById('closeCartBtn').addEventListener('click', closeAllModalsAndDrawers);
    document.getElementById('openFavoritesBtn').addEventListener('click', openFavoritesDrawer);
    document.getElementById('closeFavoritesBtn').addEventListener('click', closeAllModalsAndDrawers);
    document.getElementById('cartBackdrop').addEventListener('click', closeAllModalsAndDrawers);
    document.getElementById('closeProductModal').addEventListener('click', closeAllModalsAndDrawers);
    document.getElementById('closeCheckoutModal').addEventListener('click', closeAllModalsAndDrawers);

    // Close modals when clicking backdrop outside dialog
    ['productModal', 'checkoutModal'].forEach(id => {
        const el = document.getElementById(id);
        el.addEventListener('click', (e) => {
            if (e.target === el) closeAllModalsAndDrawers();
        });
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.toggle('open');
        mobileMenuBtn.classList.toggle('active', isOpen);
        mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
        document.body.classList.toggle('no-scroll', isOpen);
    });

    // Global Search Input & Suggestions
    const globalSearchInput = document.getElementById('globalSearchInput');
    globalSearchInput.addEventListener('input', (e) => {
        renderGlobalSearchResults(e.target.value);
    });

    document.querySelectorAll('.suggestion-tag').forEach(tag => {
        tag.addEventListener('click', () => {
            globalSearchInput.value = tag.dataset.query;
            renderGlobalSearchResults(tag.dataset.query);
        });
    });

    // Keyboard Shortcuts (ESC to close overlays/modals, Ctrl+K for search)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSearchOverlay();
            closeAllModalsAndDrawers();
        }
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            openSearchOverlay();
        }
    });

    // Promo Code Application in Cart
    const applyPromoBtn = document.getElementById('applyPromoBtn');
    const promoCodeInput = document.getElementById('promoCodeInput');
    const promoStatusText = document.getElementById('promoStatusText');

    if (state.promoApplied && promoStatusText) {
        promoStatusText.textContent = 'APPLE2026 promo-kodi faol (5% chegirma)';
        promoStatusText.style.color = 'var(--color-success)';
    }

    applyPromoBtn.addEventListener('click', () => {
        const code = promoCodeInput.value.trim().toUpperCase();
        if (code === 'APPLE2026' || code === 'APPLE10') {
            state.promoApplied = true;
            saveToStorage(STORAGE_KEYS.PROMO, true);
            promoStatusText.textContent = 'Tabriklaymiz! 5% chegirma qo‘llanildi.';
            promoStatusText.style.color = 'var(--color-success)';
            updateCartUI();
            showToast('Promo-kod muvaffaqiyatli qo‘llanildi!');
        } else {
            promoStatusText.textContent = 'Noto‘g‘ri promo-kod. APPLE2026 kodini sinab ko‘ring.';
            promoStatusText.style.color = 'var(--color-danger)';
        }
    });

    // Proceed to Checkout
    document.getElementById('proceedCheckoutBtn').addEventListener('click', openCheckoutModal);

    // Checkout Form Submission
    const checkoutForm = document.getElementById('checkoutForm');
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('customerName').value.trim();
        const phone = document.getElementById('customerPhone').value.trim();
        const address = document.getElementById('customerAddress').value.trim();

        if (!name || phone.length < 7 || !address) {
            showToast('Iltimos, barcha majburiy maydonlarni to‘g‘ri to‘ldiring.');
            return;
        }

        // Clear cart after successful order
        state.cart = [];
        state.promoApplied = false;
        saveToStorage(STORAGE_KEYS.CART, []);
        saveToStorage(STORAGE_KEYS.PROMO, false);
        updateCartUI();
        checkoutForm.reset();
        closeAllModalsAndDrawers();
        showToast(`Rahmat, ${name}! Buyurtmangiz qabul qilindi.`);
    });

    // FAQ Accordion
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const body = item.querySelector('.accordion-body');
            const isOpen = item.classList.contains('active');

            // Close all other items
            document.querySelectorAll('.accordion-item').forEach(other => {
                other.classList.remove('active');
                other.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
                other.querySelector('.accordion-body').style.maxHeight = null;
            });

            if (!isOpen) {
                item.classList.add('active');
                header.setAttribute('aria-expanded', 'true');
                body.style.maxHeight = body.scrollHeight + 'px';
            }
        });
    });

    // Newsletter Form Validation
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterEmail = document.getElementById('newsletterEmail');
    const newsletterFeedback = document.getElementById('newsletterFeedback');

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterEmail.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            newsletterFeedback.textContent = 'Iltimos, to‘g‘ri elektron pochta manzilini kiriting.';
            newsletterFeedback.className = 'form-feedback error';
            return;
        }

        newsletterFeedback.textContent = 'Muvaffaqiyatli obuna bo‘ldingiz! Maxsus takliflar pochtangizga yuboriladi.';
        newsletterFeedback.className = 'form-feedback success';
        newsletterEmail.value = '';
        showToast('Yangiliklarga obuna bo‘ldingiz!');
    });

    // Scroll Effects: Header Shadow, Back to Top & Reveal Animations
    const siteHeader = document.getElementById('siteHeader');
    const backToTopBtn = document.getElementById('backToTopBtn');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        siteHeader.classList.toggle('scrolled', scrollY > 20);
        backToTopBtn.classList.toggle('visible', scrollY > 500);
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // IntersectionObserver for Smooth Scroll Reveal
    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach(el => observer.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('visible'));
    }
});
// TEMPAT PENYIMPANAN DATA PRODUK
let savedProducts = JSON.parse(
    localStorage.getItem("savedProducts")
) || [];
const pageTitles = {
    dashboard: "Dashboard",
    research: "Product Research",
    analyzer: "Product Analyzer",
    creator: "Content Creator",
    script: "Script Generator",
    visual: "Visual Studio",
    voice: "Voice Studio",
    tracker: "Affiliate Tracker",
    settings: "Settings"
};

const mainContent = document.querySelector(".main-content");
const menuButtons = document.querySelectorAll("nav button");

function openPage(page) {
    menuButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === page
        );
    });

    if (page === "analyzer") {
        showAnalyzer();
        return;
    }
    if (page === "library") {
    showLibrary();
    return;
}
if (page === "creator") {
    showCreator();
    return;
}
if (page === "script") {
    showScript();
    return;
}
if (page === "visual") {
    showVisual();
    return;
}
if (page === "voice") {
    showVoice();
    return;
}
if (page === "tracker") {
    showTracker();
    return;
}
if (page === "settings") {
    showSettings();
    return;
}

    mainContent.innerHTML = `
        <header>
            <div>
                <h1>${pageTitles[page]}</h1>
                <p>AI Affiliate Studio Workspace</p>
            </div>
            <span class="status">● Personal Mode</span>
        </header>

        <section class="welcome">
            <h2>Welcome to ${pageTitles[page]}!</h2>
            <p>Modul ini akan dikembangkan selanjutnya.</p>
        </section>
    `;
}

function showAnalyzer() {
    mainContent.innerHTML = `
        <header>
            <div>
                <h1>Product Analyzer</h1>
                <p>Analisis produk affiliate sebelum dipromosikan.</p>
            </div>
            <span class="status">● Personal Mode</span>
        </header>

        <section class="welcome">
            <h2>Product Information</h2>
            <p>Masukkan link produk atau informasi produk secara manual.</p>

            <label>Link Produk</label>
            <input id="productLink" type="url"
                placeholder="Masukkan link Shopee / TikTok / Tokopedia">

            <label>Nama Produk</label>
            <input id="productName"
                placeholder="Contoh: Kipas Mini Portable">

            <label>Harga Produk (Rp)</label>
            <input id="productPrice" type="number"
                placeholder="Contoh: 50000">

            <label>Kategori</label>
            <input id="productCategory"
                placeholder="Contoh: Elektronik">

            <label>Deskripsi Produk</label>
            <textarea id="productDescription"
                placeholder="Masukkan informasi dan keunggulan produk..."></textarea>

            <button class="primary-btn" id="analyzeButton">
    Analisis Data
</button>

<button class="primary-btn" id="aiButton">
    ✨ Generate AI Analysis
</button>
<button class="primary-btn" id="saveProductButton">
    💾 Simpan Produk
</button>
        </section>

        <section class="card" id="analysisResult">
            <h3>Hasil Analisis</h3>
            <p>Hasil analisis akan muncul di sini.</p>
        </section>
    `;

    document.getElementById("analyzeButton")
        .addEventListener("click", analyzeProduct);
        document.getElementById("aiButton")
    .addEventListener("click", generateAIPrompt);
    document.getElementById("saveProductButton")
    .addEventListener("click", saveProduct);
}

function analyzeProduct() {
    const name = document.getElementById("productName").value;
    const price = document.getElementById("productPrice").value;
    const category = document.getElementById("productCategory").value;
    const description = document.getElementById("productDescription").value;
    const link = document.getElementById("productLink").value;

    if (!name && !link) {
        alert("Masukkan nama atau link produk terlebih dahulu!");
        return;
    }

    const result = document.getElementById("analysisResult");

    result.innerHTML = `
        <h3>Data Produk Berhasil Dikumpulkan</h3>
        <p><b>Nama:</b> ${escapeHTML(name || "Belum diisi")}</p>
        <p><b>Harga:</b> ${escapeHTML(price || "Belum diisi")}</p>
        <p><b>Kategori:</b> ${escapeHTML(category || "Belum diisi")}</p>
        <p><b>Deskripsi:</b> ${escapeHTML(description || "Belum diisi")}</p>
        <p><b>Link:</b> ${escapeHTML(link || "Belum diisi")}</p>
        <br>
        <p>Data berhasil disiapkan. Integrasi AI akan ditambahkan pada tahap berikutnya.</p>
    `;

    result.scrollIntoView({ behavior: "smooth" });
}

function saveProduct() {
    const name = document.getElementById("productName").value;
    const price = document.getElementById("productPrice").value;
    const category = document.getElementById("productCategory").value;
    const description = document.getElementById("productDescription").value;
    const link = document.getElementById("productLink").value;

    if (!name) {
        alert("Masukkan nama produk terlebih dahulu!");
        return;
    }

    const product = {
        id: Date.now(),
        name: name,
        price: price,
        category: category,
        description: description,
        link: link,
        savedAt: new Date().toLocaleString("id-ID")
    };

    savedProducts.push(product);

    localStorage.setItem(
        "savedProducts",
        JSON.stringify(savedProducts)
    );

    alert("Produk berhasil disimpan!");
}
async function generateAIPrompt() {

    const name = document.getElementById("productName").value;
    const price = document.getElementById("productPrice").value;
    const category = document.getElementById("productCategory").value;
    const description = document.getElementById("productDescription").value;
    const link = document.getElementById("productLink").value;

    if (!name && !link) {
        alert("Masukkan informasi produk terlebih dahulu!");
        return;
    }

    const prompt = `
Kamu adalah AI Product Research Specialist
yang ahli dalam strategi affiliate marketing.

ANALISIS PRODUK BERIKUT:

Nama Produk: ${name || "Tidak diketahui"}
Harga: ${price || "Tidak diketahui"}
Kategori: ${category || "Tidak diketahui"}
Deskripsi: ${description || "Tidak tersedia"}
Link: ${link || "Tidak tersedia"}

TUGAS:

1. Analisis karakteristik produk.
2. Tentukan target pembeli.
3. Identifikasi masalah yang diselesaikan produk.
4. Analisis kelebihan dan kekurangan.
5. Evaluasi potensi pemasaran.
6. Tentukan alasan orang ingin membeli.
7. Buat 5 ide konten affiliate.
8. Buat 3 hook video yang menarik.
9. Rekomendasikan konsep video terbaik.
10. Berikan penilaian kelayakan produk.

PENTING:
- Jangan mengarang spesifikasi produk.
- Bedakan fakta dan asumsi.
- Jika informasi kurang, sebutkan informasi yang dibutuhkan.
- Gunakan bahasa Indonesia.
- Berikan analisis yang realistis.

Susun hasil dengan rapi dan mudah dipahami.
`;

    try {
        await navigator.clipboard.writeText(prompt);

        alert(
            "Prompt berhasil disalin! Silakan buka ChatGPT dan tempelkan."
        );

        window.open("https://chatgpt.com/", "_blank");

    } catch (error) {
        alert("Gagal menyalin prompt. Coba jalankan melalui Chrome.");
    }
}
   function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

menuButtons.forEach(button => {
    button.addEventListener("click", () => {
        openPage(button.dataset.page);
    });
});

console.log("AI Affiliate Studio berhasil dijalankan!");
function showLibrary() {
    mainContent.innerHTML = `
        <header>
            <div>
                <h1>Product Library</h1>
                <p>Daftar produk affiliate yang tersimpan.</p>
            </div>
            <span class="status">● Personal Mode</span>
        </header>

        <section class="card">
            <h2>Produk Tersimpan (${savedProducts.length})</h2>

            ${
                savedProducts.length === 0
                ? "<p>Belum ada produk yang disimpan.</p>"
                : savedProducts.map(product => `
                    <div class="product-item">
                        <h3>${escapeHTML(product.name)}</h3>
                        <p>Harga: Rp${escapeHTML(product.price || "-")}</p>
                        <p>Kategori: ${escapeHTML(product.category || "-")}</p>
                        <p>Disimpan: ${escapeHTML(product.savedAt)}</p>
                        <button onclick="editProduct(${product.id})">
    ✏️ Edit Produk
</button>
                        <button onclick="deleteProduct(${product.id})">
    🗑️ Hapus Produk
</button>
                    </div>
                `).join("")
            }
        </section>
    `;
}
function deleteProduct(id) {
    const confirmDelete = confirm(
        "Yakin ingin menghapus produk ini?"
    );

    if (!confirmDelete) return;

    savedProducts = savedProducts.filter(
        product => product.id !== id
    );

    localStorage.setItem(
        "savedProducts",
        JSON.stringify(savedProducts)
    );

    showLibrary();

    alert("Produk berhasil dihapus!");
}
function editProduct(id) {
    const product = savedProducts.find(
        item => item.id === id
    );

    if (!product) return;

    const newName = prompt("Nama produk:", product.name);
    if (newName === null || !newName.trim()) return;

    const newPrice = prompt("Harga produk:", product.price);
    if (newPrice === null) return;

    const newCategory = prompt("Kategori:", product.category);
    if (newCategory === null) return;

    const newDescription = prompt(
        "Deskripsi produk:",
        product.description
    );
    if (newDescription === null) return;

    product.name = newName.trim();
    product.price = newPrice;
    product.category = newCategory;
    product.description = newDescription;

    localStorage.setItem(
        "savedProducts",
        JSON.stringify(savedProducts)
    );

    showLibrary();

    alert("Produk berhasil diperbarui!");
}
function showCreator() {
    mainContent.innerHTML = `
        <header>
            <div>
                <h1>Content Creator</h1>
                <p>Buat konten affiliate dengan bantuan AI.</p>
            </div>
            <span class="status">● Personal Mode</span>
        </header>

        <section class="welcome">
            <h2>🎬 Create Your Content</h2>
            <p>Pilih produk dan tentukan konsep kontenmu.</p>

            <label>Pilih Produk</label>
            <select id="creatorProduct">
                <option value="">-- Pilih Produk --</option>
                ${savedProducts.map(product => `
                    <option value="${product.id}">
                        ${escapeHTML(product.name)}
                    </option>
                `).join("")}
            </select>

            <label>Jenis Konten</label>
            <select id="contentType">
                <option value="Promosi produk">Promosi Produk</option>
                <option value="Storytelling">Storytelling</option>
                <option value="Fakta unik produk">Fakta Unik Produk</option>
                <option value="Edukasi produk">Edukasi Produk</option>
            </select>

            <label>Gaya Visual</label>
            <select id="visualStyle">
                <option value="Animasi 2D">Animasi 2D</option>
                <option value="Semi realistis">Semi Realistis</option>
                <option value="Realistis">Realistis</option>
            </select>

            <label>Durasi Video</label>
            <select id="videoDuration">
                <option value="15 detik">15 Detik</option>
                <option value="30 detik">30 Detik</option>
                <option value="45 detik">45 Detik</option>
                <option value="60 detik">60 Detik</option>
            </select>

            <button class="primary-btn" id="generateContentButton">
                ✨ Generate Content
            </button>
        </section>

        <section class="card" id="contentResult">
            <h3>Hasil Konten</h3>
            <p>Hasil pembuatan konten akan muncul di sini.</p>
        </section>
    `;

    document.getElementById("generateContentButton")
        .addEventListener("click", generateContent);
}

function generateContent() {
    const productId = Number(
        document.getElementById("creatorProduct").value
    );

    const contentType =
        document.getElementById("contentType").value;

    const visualStyle =
        document.getElementById("visualStyle").value;

    const duration =
        document.getElementById("videoDuration").value;

    const product = savedProducts.find(
        item => item.id === productId
    );

    if (!product) {
        alert("Pilih produk terlebih dahulu!");
        return;
    }

    const prompt = `
Kamu adalah AI Affiliate Content Creator profesional.

Buatkan konten video affiliate berdasarkan data berikut.

DATA PRODUK:
Nama: ${product.name}
Harga: ${product.price}
Kategori: ${product.category}
Deskripsi: ${product.description}
Link: ${product.link}

PENGATURAN KONTEN:
Jenis konten: ${contentType}
Gaya visual: ${visualStyle}
Durasi: ${duration}
Platform: TikTok, Shopee Video, dan Reels
Rasio video: 9:16

TUGAS:
1. Buat ide dan konsep video yang menarik.
2. Buat hook yang membuat penonton penasaran.
3. Buat naskah narasi lengkap.
4. Buat storyboard setiap adegan.
5. Buat prompt gambar untuk setiap adegan.
6. Berikan arahan gerakan animasi atau kamera.
7. Buat CTA yang mendorong pembelian.
8. Buat caption dan hashtag.

ATURAN:
- Gunakan bahasa Indonesia yang natural.
- Sesuaikan naskah dengan durasi video.
- Jangan mengarang spesifikasi atau manfaat produk.
- Buat konten kreatif dan tidak terasa seperti iklan kaku.
- Pastikan setiap adegan saling terhubung.
`;

    navigator.clipboard.writeText(prompt)
        .then(() => {
            alert(
                "Prompt berhasil disalin! Silakan tempelkan di ChatGPT."
            );

            window.open("https://chatgpt.com/", "_blank");
        })
        .catch(() => {
            alert(
                "Gagal menyalin prompt. Coba jalankan aplikasi melalui VS Code."
            );
        });
}

function showScript() {
    mainContent.innerHTML = `
        <header>
            <div>
                <h1>Script Generator</h1>
                <p>Buat naskah video affiliate dengan mudah.</p>
            </div>
            <span class="status">● Personal Mode</span>
        </header>

        <section class="welcome">
            <h2>📝 Buat Naskah Video</h2>

            <label>Pilih Produk</label>
            <select id="scriptProduct">
                <option value="">-- Pilih Produk --</option>
                ${savedProducts.map(product => `
                    <option value="${product.id}">
                        ${escapeHTML(product.name)}
                    </option>
                `).join("")}
            </select>

            <label>Gaya Naskah</label>
            <select id="scriptStyle">
                <option value="Promosi santai">Promosi Santai</option>
                <option value="Storytelling">Storytelling</option>
                <option value="Review produk">Review Produk</option>
                <option value="Fakta unik">Fakta Unik</option>
                <option value="Problem dan solusi">Problem dan Solusi</option>
            </select>

            <label>Durasi Video</label>
            <select id="scriptDuration">
                <option value="15 detik">15 Detik</option>
                <option value="30 detik">30 Detik</option>
                <option value="45 detik">45 Detik</option>
                <option value="60 detik">60 Detik</option>
            </select>

            <button class="primary-btn" id="generateScriptButton">
                ✨ Buat Naskah
            </button>
        </section>

        <section class="card" id="scriptResult">
            <h3>Hasil Naskah</h3>
            <p>Naskah yang dibuat akan muncul di sini.</p>
        </section>
    `;

    document.getElementById("generateScriptButton")
        .addEventListener("click", generateScript);
}

function generateScript() {
    const productId = Number(
        document.getElementById("scriptProduct").value
    );

    const style = document.getElementById("scriptStyle").value;
    const duration = document.getElementById("scriptDuration").value;

    const product = savedProducts.find(
        item => item.id === productId
    );

    if (!product) {
        alert("Pilih produk terlebih dahulu!");
        return;
    }

    const prompt = `
Kamu adalah penulis naskah video affiliate profesional.

Buat naskah video berdasarkan data berikut.

DATA PRODUK:
Nama: ${product.name}
Harga: ${product.price}
Kategori: ${product.category}
Deskripsi: ${product.description}
Link: ${product.link}

PENGATURAN:
Gaya naskah: ${style}
Durasi: ${duration}
Platform: TikTok, Shopee Video, Reels

TUGAS:
1. Buat hook yang menarik perhatian.
2. Buat naskah narasi lengkap.
3. Bagi naskah sesuai urutan adegan.
4. Berikan arahan visual setiap adegan.
5. Buat CTA yang menarik.
6. Buat caption dan hashtag.

ATURAN:
- Bahasa Indonesia natural.
- Sesuaikan jumlah kata dengan durasi.
- Jangan mengarang spesifikasi produk.
- Hindari kalimat promosi yang berlebihan.
- Buat naskah terasa menarik dan tidak kaku.
`;

    navigator.clipboard.writeText(prompt)
        .then(() => {
            alert("Prompt naskah berhasil disalin!");

            window.open("https://chatgpt.com/", "_blank");
        })
        .catch(() => {
            alert("Gagal menyalin. Silakan coba lagi.");
        });
}

function showVisual() {
    mainContent.innerHTML = `
        <header>
            <div>
                <h1>Visual Studio</h1>
                <p>Buat prompt gambar untuk setiap adegan video.</p>
            </div>
            <span class="status">● Personal Mode</span>
        </header>

        <section class="welcome">
            <h2>🎨 Visual Content Studio</h2>

            <label>Pilih Produk</label>
            <select id="visualProduct">
                <option value="">-- Pilih Produk --</option>
                ${savedProducts.map(product => `
                    <option value="${product.id}">
                        ${escapeHTML(product.name)}
                    </option>
                `).join("")}
            </select>

            <label>Gaya Gambar</label>
            <select id="imageStyle">
                <option value="Animasi 2D">Animasi 2D</option>
                <option value="Semi realistis">Semi Realistis</option>
                <option value="Realistis">Realistis</option>
                <option value="3D animation">Animasi 3D</option>
            </select>

            <label>Jumlah Adegan</label>
            <select id="sceneCount">
                <option value="3">3 Adegan</option>
                <option value="5">5 Adegan</option>
                <option value="6" selected>6 Adegan</option>
                <option value="8">8 Adegan</option>
            </select>

            <label>Deskripsi Tambahan (Opsional)</label>
            <textarea id="visualDescription"
                placeholder="Contoh: karakter laki-laki muda sedang belajar di kamar..."></textarea>

            <button class="primary-btn" id="generateVisualButton">
                ✨ Generate Visual Prompt
            </button>
        </section>

        <section class="card" id="visualResult">
            <h3>Hasil Visual Prompt</h3>
            <p>Prompt gambar akan muncul setelah dibuat.</p>
        </section>
    `;

    document.getElementById("generateVisualButton")
        .addEventListener("click", generateVisual);
}

function generateVisual() {
    const productId = Number(
        document.getElementById("visualProduct").value
    );

    const style = document.getElementById("imageStyle").value;
    const sceneCount = Number(
        document.getElementById("sceneCount").value
    );

    const description =
        document.getElementById("visualDescription").value;

    const product = savedProducts.find(
        item => item.id === productId
    );

    if (!product) {
        alert("Pilih produk terlebih dahulu!");
        return;
    }

    const prompt = `
Kamu adalah AI Visual Director profesional untuk video affiliate.

DATA PRODUK:
Nama: ${product.name}
Harga: ${product.price}
Kategori: ${product.category}
Deskripsi: ${product.description}

PENGATURAN:
Gaya gambar: ${style}
Jumlah adegan: ${sceneCount}
Deskripsi tambahan: ${description || "Tidak ada"}

TUGAS:
Buat prompt gambar untuk setiap adegan video affiliate.

Untuk setiap adegan, berikan:
1. Nomor dan judul adegan.
2. Deskripsi visual.
3. Prompt gambar yang detail.
4. Posisi kamera dan pencahayaan.
5. Arahan komposisi gambar.
6. Gerakan karakter atau objek jika diperlukan.

ATURAN KONSISTENSI:
- Gunakan gaya visual yang sama pada semua adegan.
- Jika menggunakan karakter, pertahankan wajah, pakaian,
  rambut, dan ciri fisiknya.
- Pertahankan bentuk dan warna produk.
- Jangan mengubah desain produk tanpa referensi.
- Gunakan rasio vertikal 9:16.
- Jangan memasukkan teks atau watermark ke dalam gambar.
- Setiap adegan harus saling terhubung.
- Jangan mengarang detail produk yang tidak diketahui.

Buat hasil yang siap disalin ke AI image generator.
`;

    navigator.clipboard.writeText(prompt)
        .then(() => {
            alert("Visual prompt berhasil disalin!");

            window.open("https://chatgpt.com/", "_blank");
        })
        .catch(() => {
            alert("Gagal menyalin prompt. Coba lagi.");
        });
}

function showVoice() {
    mainContent.innerHTML = `
        <header>
            <div>
                <h1>Voice Studio</h1>
                <p>Siapkan narasi suara untuk video affiliate.</p>
            </div>
            <span class="status">● Personal Mode</span>
        </header>

        <section class="welcome">
            <h2>🎙️ Voice Generator</h2>

            <label>Pilih Produk</label>
            <select id="voiceProduct">
                <option value="">-- Pilih Produk --</option>
                ${savedProducts.map(product => `
                    <option value="${product.id}">
                        ${escapeHTML(product.name)}
                    </option>
                `).join("")}
            </select>

            <label>Jenis Suara</label>
            <select id="voiceGender">
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
            </select>

            <label>Gaya Narator</label>
            <select id="voiceStyle">
                <option value="Santai dan natural">Santai dan Natural</option>
                <option value="Enerjik dan antusias">Enerjik dan Antusias</option>
                <option value="Tenang dan profesional">Tenang dan Profesional</option>
                <option value="Storytelling dan ekspresif">Storytelling dan Ekspresif</option>
                <option value="Persuasif dan meyakinkan">Persuasif dan Meyakinkan</option>
            </select>

            <label>Teks Narasi</label>
            <textarea id="voiceText"
                placeholder="Masukkan teks narasi yang ingin dijadikan suara..."></textarea>

            <button class="primary-btn" id="generateVoiceButton">
                ✨ Siapkan Voice Prompt
            </button>
        </section>

        <section class="card" id="voiceResult">
            <h3>Hasil Voice Prompt</h3>
            <p>Prompt suara akan muncul setelah dibuat.</p>
        </section>
    `;

    document.getElementById("generateVoiceButton")
        .addEventListener("click", generateVoice);
}

function generateVoice() {
    const productId = Number(
        document.getElementById("voiceProduct").value
    );

    const gender =
        document.getElementById("voiceGender").value;

    const style =
        document.getElementById("voiceStyle").value;

    const narration =
        document.getElementById("voiceText").value.trim();

    const product = savedProducts.find(
        item => item.id === productId
    );

    if (!product) {
        alert("Pilih produk terlebih dahulu!");
        return;
    }

    if (!narration) {
        alert("Masukkan teks narasi terlebih dahulu!");
        return;
    }

    const prompt = `
Kamu adalah Voice Director profesional.

Buat arahan voice over untuk video affiliate berikut.

PRODUK:
${product.name}

KARAKTER SUARA:
Jenis suara: ${gender}
Gaya narator: ${style}

TEKS NARASI:
${narration}

ARAHAN:
1. Gunakan suara ${gender.toLowerCase()}.
2. Terapkan gaya bicara ${style.toLowerCase()}.
3. Ucapkan bahasa Indonesia dengan jelas dan natural.
4. Berikan intonasi yang sesuai dengan isi kalimat.
5. Gunakan jeda pada bagian yang tepat.
6. Jangan mengubah kata-kata dalam naskah.
7. Hindari suara robotik dan monoton.

Buat voice direction yang siap digunakan
pada AI Text-to-Speech.
`;

    navigator.clipboard.writeText(prompt)
        .then(() => {
            alert("Voice prompt berhasil disalin!");

            window.open("https://chatgpt.com/", "_blank");
        })
        .catch(() => {
            alert("Gagal menyalin prompt. Coba lagi.");
        });
}

function showTracker() {
    const trackerRecords = JSON.parse(
        localStorage.getItem("trackerRecords")
    ) || [];

    const totalClicks = trackerRecords.reduce(
        (sum, item) => sum + item.clicks, 0
    );

    const totalSales = trackerRecords.reduce(
        (sum, item) => sum + item.sales, 0
    );

    const totalCommission = trackerRecords.reduce(
        (sum, item) => sum + item.commission, 0
    );

    mainContent.innerHTML = `
        <header>
            <div>
                <h1>Affiliate Tracker</h1>
                <p>Pantau perkembangan penjualan affiliate.</p>
            </div>
            <span class="status">● Personal Mode</span>
        </header>

        <section class="welcome">
            <h2>📊 Ringkasan Performa</h2>

            <div class="stats-grid">
                <div class="card">
                    <h3>Total Klik</h3>
                    <h2>${totalClicks}</h2>
                </div>

                <div class="card">
                    <h3>Total Penjualan</h3>
                    <h2>${totalSales}</h2>
                </div>

                <div class="card">
                    <h3>Total Komisi</h3>
                    <h2>Rp${totalCommission.toLocaleString("id-ID")}</h2>
                </div>
            </div>
        </section>

        <section class="card">
            <h2>Tambah Data Affiliate</h2>

            <label>Nama Produk</label>
            <input id="trackerName" placeholder="Contoh: Kipas mini">

            <label>Jumlah Klik</label>
            <input id="trackerClicks" type="number" min="0" value="0">

            <label>Jumlah Penjualan</label>
            <input id="trackerSales" type="number" min="0" value="0">

            <label>Total Komisi (Rp)</label>
            <input id="trackerCommission" type="number" min="0" value="0">

            <button class="primary-btn" id="addTrackerButton">
                + Simpan Data
            </button>
        </section>

        <section class="card">
            <h2>Riwayat Affiliate</h2>
            <div id="trackerHistory">
                ${
                    trackerRecords.length === 0
                    ? "<p>Belum ada data affiliate.</p>"
                    : trackerRecords.map(item => `
                        <div class="product-item">
                            <h3>${escapeHTML(item.name)}</h3>
                            <p>Klik: ${item.clicks}</p>
                            <p>Penjualan: ${item.sales}</p>
                            <p>Komisi: Rp${item.commission.toLocaleString("id-ID")}</p>
                        </div>
                    `).join("")
                }
            </div>
                </section>
    `;

    document.getElementById("addTrackerButton")
        .addEventListener("click", addTracker);
}

function addTracker() {
    const name = document.getElementById("trackerName").value.trim();

    const clicks = Number(
        document.getElementById("trackerClicks").value
    );

    const sales = Number(
        document.getElementById("trackerSales").value
    );

    const commission = Number(
        document.getElementById("trackerCommission").value
    );

    if (!name) {
        alert("Masukkan nama produk!");
        return;
    }

    if (
        !Number.isInteger(clicks) || clicks < 0 ||
        !Number.isInteger(sales) || sales < 0 ||
        !Number.isFinite(commission) || commission < 0
    ) {
        alert("Masukkan angka yang valid!");
        return;
    }

    const trackerRecords = JSON.parse(
        localStorage.getItem("trackerRecords")
    ) || [];

    trackerRecords.push({
        id: Date.now(),
        name: name,
        clicks: clicks,
        sales: sales,
        commission: commission
    });

    localStorage.setItem(
        "trackerRecords",
        JSON.stringify(trackerRecords)
    );

    alert("Data affiliate berhasil disimpan!");

    showTracker();
}

function showSettings() {
    const trackerRecords = JSON.parse(
        localStorage.getItem("trackerRecords")
    ) || [];

    mainContent.innerHTML = `
        <header>
            <div>
                <h1>Settings</h1>
                <p>Pengaturan AI Affiliate Studio.</p>
            </div>
            <span class="status">● Personal Mode</span>
        </header>

        <section class="welcome">
            <h2>⚙️ Pengaturan Aplikasi</h2>

            <label>Nama Aplikasi</label>
            <input
                id="appName"
                value="AI Affiliate Studio"
            >

            <label>Mode Aplikasi</label>
            <input
                value="Personal Mode"
                disabled
            >

            <button class="primary-btn" id="saveSettingsButton">
                Simpan Pengaturan
            </button>
        </section>

        <section class="card">
            <h2>📊 Informasi Penyimpanan</h2>

            <p>Produk tersimpan: ${savedProducts.length}</p>

            <p>Data affiliate: ${trackerRecords.length}</p>

            <p>Penyimpanan: Browser Local Storage</p>
        </section>

        <section class="card">
            <h2>⚠️ Zona Berbahaya</h2>

            <p>
                Hapus seluruh data produk dan affiliate
                yang tersimpan di aplikasi.
            </p>

            <button id="clearDataButton">
                Hapus Semua Data
            </button>
        </section>
        `;

    document.getElementById("saveSettingsButton")
        .addEventListener("click", () => saveSettings());

    document.getElementById("clearDataButton")
        .addEventListener("click", () => clearAllData());
}

function saveSettings() {
    const appName = document.getElementById("appName").value.trim();

    if (!appName) {
        alert("Nama aplikasi tidak boleh kosong!");
        return;
    }

    localStorage.setItem("appName", appName);

    alert("Pengaturan berhasil disimpan!");
}

function clearAllData() {
    const confirmation = confirm(
        "Yakin ingin menghapus semua produk dan data affiliate? Data yang dihapus tidak bisa dikembalikan!"
    );

    if (!confirmation) return;

    savedProducts = [];

    localStorage.removeItem("savedProducts");
    localStorage.removeItem("trackerRecords");

    alert("Semua data produk dan affiliate berhasil dihapus!");

    showSettings();
}

// Mengaktifkan Service Worker
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then(() => {
                console.log("Service Worker berhasil didaftarkan.");
            })
            .catch(error => {
                console.error("Service Worker gagal:", error);
            });
    });
}

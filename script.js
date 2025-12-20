// --- DATA MATERI DETAIL ---
const materiDetailData = {
    "limit": {
        name: "Limit Fungsi",
        intro: "Limit menjelaskan perilaku sebuah fungsi ketika input $x$ mendekati titik spesifik $a$. Konsep ini menghindari masalah pembagian dengan nol.",
        body: `<div class="space-y-8 text-slate-700"><section><h4 class="text-blue-600 font-bold text-lg mb-4 flex items-center">Strategi Aljabar</h4><p class="mb-4 text-slate-600">Jika substitusi langsung menghasilkan $\\frac{0}{0}$, kita harus memanipulasi bentuk aljabar pembilang dan penyebut agar faktor pembuat nol dapat dihilangkan.</p></section></div>`,
        formula: "$$\\lim_{x \\to a} f(x) = L$$",
        easy: {
            q: "Selesaikan nilai dari: $\\displaystyle\\lim_{x \\to 5} (x^2 - 4x + 10)$",
            ans: `<div class="space-y-4"><p><b>Langkah 1:</b> Karena fungsi polinomial bersifat kontinu, ganti variabel $x$ dengan angka $5$.</p><div class="math-container text-center bg-slate-50 p-4 rounded-xl border italic">$5^2 - 4(5) + 10 = 25 - 20 + 10$</div><p><b>Langkah 2:</b> Lakukan operasi aritmatika biasa: $5 + 10 = \\mathbf{15}$.</p></div>`
        },
        hard: {
            q: "Tentukan nilai dari: $\\displaystyle\\lim_{x \\to 2} \\frac{x^2 - 5x + 6}{x - 2}$",
            ans: `<div class="space-y-4"><p><b>Langkah 1:</b> Substitusi langsung $x=2$ menghasilkan $\\frac{0}{0}$. Kita perlu melakukan faktorisasi.</p><p><b>Langkah 2:</b> Faktorkan pembilang $x^2 - 5x + 6$ menjadi $(x-2)(x-3)$.</p><div class="math-container bg-white p-4 rounded-xl border border-rose-100 italic">$\\frac{(x-2)(x-3)}{x-2} = x-3$</div><p><b>Langkah 3:</b> Substitusi ulang ke fungsi sisa: $\\lim_{x \\to 2} (x-3) = 2-3 = \\mathbf{-1}$.</p></div>`
        }
    },
    "kekontinuan": {
        name: "Kekontinuan Fungsi",
        intro: "Sebuah fungsi kontinu jika grafiknya tidak memiliki lompatan, lubang, atau asimtot vertikal pada titik yang diuji.",
        body: `<p class="text-slate-600">Kontinuitas memerlukan keselarasan antara nilai limit kiri, limit kanan, dan nilai eksak fungsi di satu titik.</p>`,
        formula: "$$\\lim_{x \\to c} f(x) = f(c)$$",
        easy: {
            q: "Uji apakah fungsi $f(x) = 2x + 5$ kontinu di $x = 1$.",
            ans: `1. $f(1) = 2(1) + 5 = 7$.<br>2. $\\lim_{x \\to 1} (2x+5) = 7$.<br>Karena nilai fungsi = limit, maka **Kontinu**.`
        },
        hard: {
            q: "Cari nilai $a$ agar $f(x) = \\begin{cases} ax+2, & x < 2 \\\\ x^2, & x \\ge 2 \\end{cases}$ kontinu.",
            ans: `<div class="space-y-4"><p>Agar kontinu di $x=2$, limit kiri harus sama dengan nilai fungsi di $x=2$.</p><p><b>Limit Kanan ($x=2$):</b> $2^2 = 4$.</p><p><b>Limit Kiri:</b> $a(2) + 2 = 2a + 2$.</p><p><b>Penyelesaian:</b> $2a+2 = 4 \\implies 2a = 2 \\implies \\mathbf{a=1}$.</p></div>`
        }
    },
    "turunan-dasar": {
        name: "Turunan Dasar",
        intro: "Turunan mengukur laju perubahan suatu variabel. Secara geometris, ini adalah gradien garis singgung kurva.",
        body: `<p class="text-slate-600">Gunakan Aturan Pangkat (Power Rule) sebagai fondasi utama pendiferensialan.</p>`,
        formula: "$$\\frac{d}{dx} [ax^n] = anx^{n-1}$$",
        easy: {
            q: "Tentukan turunan dari $f(x) = 3x^6$.",
            ans: "Gunakan aturan pangkat: Kalikan koefisien dengan eksponen, lalu kurangi eksponen sebesar satu.<br>$3 \\cdot 6 \\cdot x^{6-1} = \\mathbf{18x^5}$."
        },
        hard: {
            q: "Cari turunan dari $f(x) = \\frac{2}{x^3} + \\sqrt{x}$.",
            ans: `<div class="space-y-4"><p><b>Langkah 1:</b> Ubah bentuk ke pangkat standar: $f(x) = 2x^{-3} + x^{1/2}$.</p><p><b>Langkah 2:</b> Turunkan masing-masing suku:</p><div class="math-container italic text-center">$-6x^{-4} + \\frac{1}{2}x^{-1/2} = -\\frac{6}{x^4} + \\frac{1}{2\\sqrt{x}}$</div></div>`
        }
    },
    "aturan-rantai": {
        name: "Aturan Rantai",
        intro: "Teknik krusial untuk menurunkan fungsi komposisi dengan mengalikan turunan fungsi luar dan fungsi dalam.",
        body: `<p class="text-slate-600">Jika $y$ tergantung pada $u$ dan $u$ tergantung pada $x$, maka perubahan $y$ dialirkan melalui $u$.</p>`,
        formula: "$$\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$$",
        easy: {
            q: "Cari turunan dari $y = (2x + 1)^4$.",
            ans: "Misal $u = 2x+1$. Turunan luar $4u^3$, turunan dalam $2$.<br>$y' = 4(2x+1)^3 \\cdot 2 = \\mathbf{8(2x+1)^3}$."
        },
        hard: {
            q: "Tentukan turunan dari $f(x) = \\sin(x^2 + 5)$.",
            ans: `<div class="space-y-4"><p><b>Fungsi Luar:</b> $\\sin(u) \\to \\cos(u)$.</p><p><b>Fungsi Dalam:</b> $x^2 + 5 \\to 2x$.</p><p><b>Hasil:</b> $\\cos(x^2+5) \\cdot 2x = \\mathbf{2x \\cos(x^2+5)}$.</p></div>`
        }
    },
    "aplikasi-turunan": {
        name: "Aplikasi Turunan",
        intro: "Mencakup optimasi nilai ekstrem dan analisis kemonotonan fungsi melalui titik stasioner.",
        body: `<p class="text-slate-600">Titik balik atau puncak terjadi ketika gradien kurva nol ($f'(x) = 0$).</p>`,
        formula: "$$f'(x) = 0 \\implies \\text{Stasioner}$$",
        easy: {
            q: "Cari gradien garis singgung $y = x^2 - 4x$ pada $x = 3$.",
            ans: "Turunan $y' = 2x - 4$. Pada $x=3$, gradien $m = 2(3) - 4 = \\mathbf{2}$."
        },
        hard: {
            q: "Tentukan nilai maksimum lokal dari $f(x) = -x^2 + 6x - 1$.",
            ans: `<div class="space-y-4"><p><b>Langkah 1:</b> Cari turunan pertama $f'(x) = -2x + 6$.</p><p><b>Langkah 2:</b> Set $f'(x)=0$ untuk cari titik puncak: $-2x = -6 \\implies x = 3$.</p><p><b>Langkah 3:</b> Masukkan ke fungsi asal: $-(3)^2 + 6(3) - 1 = -9 + 18 - 1 = \\mathbf{8}$.</p></div>`
        }
    },
    "integral-tak-tentu": {
        name: "Integral Tak Tentu",
        intro: "Anti-turunan yang menghasilkan fungsi umum dengan menyertakan konstanta integrasi $C$.",
        body: `<p class="text-slate-600">Integrasi menambah derajat pangkat variabel sebesar satu.</p>`,
        formula: "$$\\int x^n dx = \\frac{x^{n+1}}{n+1} + C$$",
        easy: {
            q: "Selesaikan $\\int 6x^2 dx$.",
            ans: "Gunakan aturan integral standar: $\\frac{6}{3}x^3 + C = \\mathbf{2x^3 + C}$."
        },
        hard: {
            q: "Tentukan hasil $\\int (e^x + \\frac{1}{x}) dx$.",
            ans: "Integralkan per suku: $\\int e^x dx = e^x$ dan $\\int \\frac{1}{x} dx = \\ln|x|$.<br>Hasil Akhir: $\\mathbf{e^x + \\ln|x| + C}$."
        }
    },
    "integral-tentu": {
        name: "Integral Tentu",
        intro: "Integral yang memiliki batas evaluasi numerik, merepresentasikan akumulasi luas daerah di bawah kurva.",
        body: `<p class="text-slate-600">Dihitung melalui selisih nilai fungsi anti-turunan pada batas atas dan bawah.</p>`,
        formula: "$$\\int_a^b f(x) dx = F(b) - F(a)$$",
        easy: {
            q: "Hitung $\\int_0^2 3x^2 dx$.",
            ans: "Anti-turunan: $x^3$. Masukkan batas: $2^3 - 0^3 = 8 - 0 = \\mathbf{8}$."
        },
        hard: {
            q: "Tentukan nilai $\\int_1^2 (4x - 1) dx$.",
            ans: "Anti-turunan: $2x^2 - x$.<br>Evaluasi batas: $(2(2)^2 - 2) - (2(1)^2 - 1) = (8-2) - (2-1) = \\mathbf{5}$."
        }
    },
    "teknik-substitusi": {
        name: "Substitusi Aljabar",
        intro: "Teknik menyederhanakan integral dengan mengganti variabel kompleks menjadi bentuk tunggal $u$.",
        body: `<p class="text-slate-600 italic">Sangat efektif jika integran memuat fungsi dan turunannya sekaligus.</p>`,
        formula: "$$\\int f(u) du$$",
        easy: {
            q: "Selesaikan $\\int 2x(x^2 + 1)^3 dx$.",
            ans: "Misal $u = x^2+1 \\implies du = 2xdx$.<br>Integral menjadi $\\int u^3 du = \\frac{1}{4}u^4 = \\mathbf{\\frac{1}{4}(x^2+1)^4 + C}$."
        },
        hard: {
            q: "Hitung $\\int \\frac{\\ln x}{x} dx$.",
            ans: `<div class="space-y-4"><p><b>Pilih:</b> $u = \\ln x \\implies du = \\frac{1}{x} dx$.</p><p><b>Hasil:</b> $\\int u \\, du = \\frac{1}{2}u^2 = \\mathbf{\\frac{1}{2}(\\ln x)^2 + C}$.</p></div>`
        }
    },
    "integral-parsial": {
        name: "Integral Parsial",
        intro: "Digunakan untuk mengintegralkan perkalian dua fungsi berbeda jenis yang tidak berkaitan.",
        body: `<p class="text-slate-600">Prinsip ini didasarkan pada kebalikan dari aturan perkalian turunan.</p>`,
        formula: "$$\\int u dv = uv - \\int v du$$",
        easy: {
            q: "Kapan menggunakan integral parsial?",
            ans: "Ketika metode substitusi biasa gagal menyelesaikan perkalian fungsi, contohnya $\\int x \\sin x dx$."
        },
        hard: {
            q: "Tentukan $\\int x e^x dx$.",
            ans: `<div class="space-y-4"><p><b>Pilih:</b> $u = x, dv = e^xdx$. Maka $du = dx, v = e^x$.</p><p><b>Rumus:</b> $x e^x - \\int e^x dx = \\mathbf{e^x(x-1) + C}$.</p></div>`
        }
    },
    "luas-volume": {
        name: "Geometri Integral",
        intro: "Aplikasi nyata kalkulus untuk menghitung luas bidang dan volume benda padat hasil rotasi.",
        body: `<p class="text-slate-600">Volume benda putar diperoleh dengan mengintegralkan luas irisan cakram atau cincin.</p>`,
        formula: "$$V = \\pi \\int_a^b [f(x)]^2 dx$$",
        easy: {
            q: "Cari luas di bawah $y = 4$ dari $x=0$ ke $x=2$.",
            ans: "Integral $\\int_0^2 4 dx = [4x]_0^2 = 8 - 0 = \\mathbf{8}$ satuan luas."
        },
        hard: {
            q: "Hitung volume benda putar $y = x^2$ pada sumbu X dari 0 ke 1.",
            ans: `<div class="space-y-4"><p><b>Langkah:</b> $V = \\pi \\int_0^1 (x^2)^2 dx = \\pi \\int_0^1 x^4 dx$.</p><p><b>Penyelesaian:</b> $\\pi [\\frac{1}{5}x^5]_0^1 = \\mathbf{\\frac{1}{5}\\pi}$ satuan volume.</p></div>`
        }
    }
};

// --- DATA LATIHAN SOAL ---
const calculusQuizData = {
    "limit": {
        name: "Limit Fungsi",
        questions: [
            { q: "$\\lim_{x \\to 3} (x^2 - 4)$ adalah...", options: ["3", "5", "9", "0"], correct: 1 },
            { q: "$\\lim_{x \\to 0} \\frac{\\sin x}{x}$ adalah...", options: ["0", "1", "x", "Inf"], correct: 1 },
            { q: "$\\lim_{x \\to 2} \\frac{x-2}{x^2-4}$ adalah...", options: ["1/4", "1/2", "0", "1"], correct: 0 },
            { q: "$\\lim_{x \\to \\infty} \\frac{1}{x}$ adalah...", options: ["1", "0", "Inf", "-1"], correct: 1 },
            { q: "$\\lim_{x \\to 1} (4x + 3)$ adalah...", options: ["1", "7", "4", "3"], correct: 1 },
            { q: "$\\lim_{x \\to 0} \\cos x$ adalah...", options: ["0", "1", "-1", "Inf"], correct: 1 },
            { q: "$\\lim_{x \\to \\infty} \\frac{5x}{2x+1}$ adalah...", options: ["0", "2.5", "5", "Inf"], correct: 1 },
            { q: "Berapakah $\\lim_{x \\to 2} 10$?", options: ["2", "20", "10", "0"], correct: 2 },
            { q: "$\\lim_{x \\to 4} \\sqrt{x}$ adalah...", options: ["1", "2", "4", "16"], correct: 1 },
            { q: "$\\lim_{x \\to 0} \\frac{e^x - 1}{x}$ adalah...", options: ["0", "1", "e", "Inf"], correct: 1 }
        ]
    },
    "kekontinuan": {
        name: "Kekontinuan",
        questions: [
            { q: "Syarat kontinu adalah $f(a)$ harus...", options: ["Nol", "Ada/Terdefinisi", "Satu", "Inf"], correct: 1 },
            { q: "Fungsi $1/x$ diskontinu di $x = $", options: ["1", "0", "-1", "Tak hingga"], correct: 1 },
            { q: "Grafik polinomial bersifat...", options: ["Terputus", "Selalu kontinu", "Banyak lubang", "Lurus saja"], correct: 1 },
            { q: "Jika limit kiri $\\neq$ limit kanan, maka limit...", options: ["Bernilai nol", "Tidak ada", "Tetap ada", "Satu"], correct: 1 },
            { q: "Fungsi $|x|$ kontinu di nol?", options: ["Ya", "Tidak", "Mungkin", "Tidak tahu"], correct: 0 },
            { q: "Lubang pada grafik disebut diskontinu...", options: ["Jump", "Removable", "Infinite", "Asimtot"], correct: 1 },
            { q: "Jika $f$ kontinu, maka $\\lim f = f(c)$?", options: ["Benar", "Salah", "Hanya jika x positif", "Tergantung limit"], correct: 0 },
            { q: "Fungsi $f(x)=10$ kontinu di seluruh $\\mathbb{R}$?", options: ["Ya", "Tidak", "Hanya di 10", "Hanya di 0"], correct: 0 },
            { q: "Fungsi $\\tan x$ diskontinu di $\\pi/2$?", options: ["Benar", "Salah", "Hanya jika x negatif", "Tergantung"], correct: 0 },
            { q: "Penjumlahan dua fungsi kontinu adalah...", options: ["Kontinu", "Diskontinu", "Tak tentu", "Nol"], correct: 0 }
        ]
    },
    "turunan-dasar": {
        name: "Turunan Dasar",
        questions: [
            { q: "Turunan dari $x^2$ adalah...", options: ["x", "2x", "1", "0"], correct: 1 },
            { q: "Turunan dari konstanta $5$ adalah...", options: ["5", "1", "0", "x"], correct: 2 },
            { q: "Turunan dari $\\sin x$ adalah...", options: ["\\sin x", "\\cos x", "-\\cos x", "1"], correct: 1 },
            { q: "Turunan dari $x^3$ adalah...", options: ["3x", "3x^2", "x^2", "2x"], correct: 1 },
            { q: "Turunan dari $e^x$ adalah...", options: ["e", "e^x", "xe^x", "1"], correct: 1 },
            { q: "Simbol turunan pertama adalah...", options: ["f'", "f2", "\\int f", "\\Delta f"], correct: 0 },
            { q: "Turunan dari $4x$ adalah...", options: ["x", "0", "4", "4x"], correct: 2 },
            { q: "Turunan dari $\\ln x$ adalah...", options: ["x", "1/x", "e^x", "1"], correct: 1 },
            { q: "Turunan dari $\\cos x$ adalah...", options: ["\\cos x", "\\sin x", "-\\sin x", "0"], correct: 2 },
            { q: "Turunan dari $x^{-1}$ adalah...", options: ["-x^{-2}", "x", "1", "0"], correct: 0 }
        ]
    },
    "aturan-rantai": {
        name: "Aturan Rantai",
        questions: [
            { q: "Aturan rantai untuk fungsi...", options: ["Jumlah", "Komposisi", "Konstan", "Linear"], correct: 1 },
            { q: "Turunan $(x^2)^3$?", options: ["3x^2", "6x^5", "x^6", "3x^5"], correct: 1 },
            { q: "Turunan $\\sin(2x)$?", options: ["\\cos 2x", "2\\cos 2x", "-2\\cos 2x", "2\\sin 2x"], correct: 1 },
            { q: "Turunan $(x+1)^2$?", options: ["1", "2x+1", "2(x+1)", "2"], correct: 2 },
            { q: "Rumus: $dy/dx = dy/du \\times ...$", options: ["dx/du", "du/dx", "du/dy", "dx/dy"], correct: 1 },
            { q: "Turunan $e^{3x}$?", options: ["e^{3x}", "3e^{3x}", "3e^x", "e^x"], correct: 1 },
            { q: "Turunan $\\cos(x^2)$?", options: ["-\\sin(x^2)", "-2x\\sin(x^2)", "2x\\cos(x^2)", "-\\sin 2x"], correct: 1 },
            { q: "Turunan $\\ln(2x)$?", options: ["1/x", "2/x", "1/2x", "x"], correct: 0 },
            { q: "Turunan $(4x-1)^{1/2}$?", options: ["2(4x-1)^{-1/2}", "1/2(4x-1)", "2", "4"], correct: 0 },
            { q: "Aturan rantai disebut juga...", options: ["Power Rule", "Chain Rule", "Product Rule", "Sum Rule"], correct: 1 }
        ]
    },
    "aplikasi-turunan": {
        name: "Aplikasi Turunan",
        questions: [
            { q: "Titik balik saat $f'(x)$ bernilai...", options: ["1", "0", "-1", "Inf"], correct: 1 },
            { q: "Gradien garis singgung adalah nilai...", options: ["Limit", "Turunan", "Integral", "Fungsi"], correct: 1 },
            { q: "Fungsi naik jika $f'(x)$ bernilai...", options: ["Nol", "Negatif", "Positif", "Konstan"], correct: 2 },
            { q: "Kecepatan adalah turunan dari...", options: ["Waktu", "Posisi", "Percepatan", "Massa"], correct: 1 },
            { q: "Titik belok terjadi saat $f''(x) = $", options: ["1", "0", "-1", "Positif"], correct: 1 },
            { q: "Garis normal tegak lurus dengan...", options: ["Sumbu X", "Sumbu Y", "Garis Singgung", "Asimtot"], correct: 2 },
            { q: "Laju terkait bervariasi terhadap...", options: ["x", "y", "t (waktu)", "z"], correct: 2 },
            { q: "Turunan kedua $>0$ artinya kurva...", options: ["Cekung bawah", "Cekung atas", "Garis lurus", "Menurun"], correct: 1 },
            { q: "Maksimum lokal saat $f'$ berubah dari...", options: ["+ ke -", "- ke +", "0 ke +", "+ ke 0"], correct: 0 },
            { q: "Percepatan adalah turunan kedua dari...", options: ["Waktu", "Posisi", "Kecepatan", "Gaya"], correct: 1 }
        ]
    },
    "integral-tak-tentu": {
        name: "Integral Tak Tentu",
        questions: [
            { q: "$\\int x \\, dx = $", options: ["x^2", "1/2 x^2 + C", "1", "x+C"], correct: 1 },
            { q: "Simbol C melambangkan konstanta...", options: ["Integrasi", "Limit", "Diferensial", "Variabel"], correct: 0 },
            { q: "$\\int 4 \\, dx = $", options: ["0", "4", "4x + C", "x^4"], correct: 2 },
            { q: "$\\int x^2 \\, dx = $", options: ["2x", "1/3 x^3 + C", "x^3", "1/2 x^2"], correct: 1 },
            { q: "$\\int \\cos x \\, dx = $", options: ["\\sin x + C", "-\\sin x + C", "\\cos x", "0"], correct: 0 },
            { q: "$\\int e^x \\, dx = $", options: ["xe^x", "e^x + C", "e", "1"], correct: 1 },
            { q: "$\\int \\frac{1}{x} \\, dx = $", options: ["x", "1/x", "\\ln|x| + C", "e^x"], correct: 2 },
            { q: "Anti-turunan dari $3x^2$ adalah...", options: ["x^3 + C", "6x", "3x^3", "x^2"], correct: 0 },
            { q: "$\\int \\sin x \\, dx = $", options: ["\\cos x", "-\\cos x + C", "\\sin x", "C"], correct: 1 },
            { q: "Integral dari $x^{-1}$ adalah...", options: ["\\ln|x|+C", "0", "1", "-x^{-2}"], correct: 0 }
        ]
    },
    "integral-tentu": {
        name: "Integral Tentu",
        questions: [
            { q: "Integral tentu menghasilkan nilai...", options: ["Fungsi", "Numerik/Angka", "C", "Tak hingga"], correct: 1 },
            { q: "$\\int_0^1 x \\, dx = $", options: ["1", "0.5", "0", "2"], correct: 1 },
            { q: "Teorema Dasar Kalkulus: $F(b) - ...$", options: ["F(0)", "F(a)", "f(b)", "f(a)"], correct: 1 },
            { q: "$\\int_a^a f(x) \\, dx$ bernilai...", options: ["1", "f(a)", "0", "Inf"], correct: 2 },
            { q: "$\\int_1^2 4 \\, dx = $", options: ["1", "4", "8", "0"], correct: 1 },
            { q: "Jika batas ditukar, tanda integral...", options: ["Tetap", "Nol", "Berlawanan", "Positif"], correct: 2 },
            { q: "$\\int_0^{\\pi} \\sin x \\, dx = $", options: ["0", "1", "2", "-1"], correct: 2 },
            { q: "Integral tentu menghitung...", options: ["Gradien", "Luas daerah", "Limit", "Garis"], correct: 1 },
            { q: "$\\int_0^2 x^2 \\, dx$ adalah...", options: ["8/3", "4/3", "2", "8"], correct: 0 },
            { q: "Satuan hasil integral tentu adalah...", options: ["Variabel", "Bilangan Real", "Fungsi baru", "Tak terdefinisi"], correct: 1 }
        ]
    },
    "teknik-substitusi": {
        name: "Teknik Substitusi",
        questions: [
            { q: "Substitusi sering memisalkan variabel...", options: ["x", "y", "u", "z"], correct: 2 },
            { q: "Jika $u = 2x$, maka $du = $", options: ["dx", "2 dx", "x dx", "2"], correct: 1 },
            { q: "$\\int 2x e^{x^2} dx$ menggunakan $u = $", options: ["2x", "e^x", "x^2", "dx"], correct: 2 },
            { q: "Substitusi menyederhanakan integral menjadi...", options: ["Rumit", "Lebih pendek", "Bentuk dasar", "Nol"], correct: 2 },
            { q: "$\\int \\cos(3x) dx$ menggunakan $u = $", options: ["x", "3x", "\\cos x", "dx"], correct: 1 },
            { q: "Teknik ini adalah kebalikan aturan...", options: ["Jumlah", "Rantai", "Perkalian", "Pangkat"], correct: 1 },
            { q: "Jika $u = x^2$, maka $x dx = $", options: ["du", "2 du", "1/2 du", "dx"], correct: 2 },
            { q: "Hasil akhir harus dikembalikan ke...", options: ["u", "C", "x", "y"], correct: 2 },
            { q: "$\\int \\frac{f'(x)}{f(x)} dx = \\ln|...| + C$", options: ["x", "f(x)", "f'(x)", "C"], correct: 1 },
            { q: "$\\int (2x+1)^3 dx$ lebih mudah dengan...", options: ["Parsial", "Substitusi", "Limit", "Logaritma"], correct: 1 }
        ]
    },
    "integral-parsial": {
        name: "Integral Parsial",
        questions: [
            { q: "Rumus: $\\int u \\, dv = uv - \\int ...$", options: ["u du", "v du", "du dv", "v dv"], correct: 1 },
            { q: "Singkatan LIATE, L adalah...", options: ["Limit", "Linear", "Logaritma", "Luas"], correct: 2 },
            { q: "Singkatan LIATE, T adalah...", options: ["Tentu", "Turunan", "Trigonometri", "Tabel"], correct: 2 },
            { q: "$\\int x e^x dx$ diselesaikan dengan...", options: ["Substitusi", "Parsial", "Pangkat", "Limit"], correct: 1 },
            { q: "Jika $u = x$, maka $du = $", options: ["0", "1", "dx", "x"], correct: 2 },
            { q: "Jika $dv = e^x dx$, maka $v = $", options: ["x", "e^x", "1", "e"], correct: 1 },
            { q: "Metode tabel sering disebut...", options: ["Matrix", "Tabular", "Linear", "Chain"], correct: 1 },
            { q: "$\\int \\ln x dx$ diselesaikan dengan...", options: ["Substitusi", "Parsial", "Langsung", "Limit"], correct: 1 },
            { q: "Integral parsial berasal dari aturan...", options: ["Rantai", "Perkalian", "Pembagian", "Jumlah"], correct: 1 },
            { q: "LIATE membantu memilih variabel...", options: ["v", "du", "u", "dx"], correct: 2 }
        ]
    },
    "luas-volume": {
        name: "Geometri Integral",
        questions: [
            { q: "Luas di bawah kurva dihitung dengan...", options: ["Turunan", "Limit", "Integral Tentu", "Garis"], correct: 2 },
            { q: "Rumus volume benda putar menggunakan...", options: ["\\pi", "2\\pi", "\\pi^2", "1/2"], correct: 0 },
            { q: "Metode Cakram untuk benda yang...", options: ["Berlubang", "Padat", "Sangat tipis", "Besar"], correct: 1 },
            { q: "Metode Cincin untuk benda yang...", options: ["Padat", "Berlubang", "Melengkung", "Lurus"], correct: 1 },
            { q: "Luas antara $y=x$ dan sumbu X dari 0 ke 2?", options: ["1", "2", "4", "0"], correct: 1 },
            { q: "Volume bola menggunakan kurva...", options: ["Kotak", "Garis", "Setengah lingkaran", "Segitiga"], correct: 2 },
            { q: "Satuan luas adalah satuan...", options: ["Panjang", "Persegi", "Kubik", "Nol"], correct: 1 },
            { q: "Satuan volume adalah satuan...", options: ["Panjang", "Persegi", "Kubik", "Nol"], correct: 2 },
            { q: "Luas antara kurva $f$ dan $g$ adalah $\\int (f - ...)$", options: ["x", "a", "g", "C"], correct: 2 },
            { q: "Benda putar diputar sebesar...", options: ["90 deg", "180 deg", "360 deg", "45 deg"], correct: 2 }
        ]
    }
};

const developers = [
    {
        name: "Dimastoro Nasywan Faiz",
        job: "Pengembang Website",
        ig: "_faiz_kalem",
        image: "img/dimas.png"
    },
    {
        name: "Rio Anjani",
        job: "Pencarian materi dasar",
        ig: "yoyyyyy69_",
        image: "img/rio.png"
    },
    {
        name: "Antony Bharbu",
        job: "Pencarian soal-soal latihan",
        image: "img/toni.png"
    },
    {
        name: "Fani Mei Ana",
        job: "Perangkum materi agar ringkas",
        ig: "fani_simanjuntak25",
        image: "img/fani.png"
    }
];

let currentTopic = null, currentQuestionIdx = 0, score = 0, selectedOption = null;

// --- APP INITIALIZATION ---
function initApp() {
    renderMateriGrid();
    renderQuizMenu();
    renderDevs();
}

function renderMateriGrid() {
    const grid = document.getElementById('materi-grid');
    if(!grid) return;
    grid.innerHTML = '';
    Object.keys(materiDetailData).forEach((key, idx) => {
        const data = materiDetailData[key];
        grid.innerHTML += `
        <div class="bg-white p-10 rounded-[40px] border border-slate-100 card-hover group cursor-pointer shadow-sm hover:border-blue-200" onclick="openMateriDetail('${key}')">
            <div class="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 font-black text-xl">${(idx+1).toString().padStart(2, '0')}</div>
            <h3 class="text-2xl font-bold mb-4 group-hover:text-blue-600 transition">${data.name}</h3>
            <p class="text-slate-500 mb-8 leading-relaxed text-sm">${data.intro.substring(0, 110)}...</p>
            <div class="flex items-center text-blue-600 font-bold text-xs uppercase tracking-widest">
                <span>Pelajari Analisis</span>
                <svg class="w-4 h-4 ml-3 group-hover:translate-x-2 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </div>
        </div>`;
    });
}

function renderQuizMenu() {
    const grid = document.getElementById('quiz-menu-grid');
    if(!grid) return;
    grid.innerHTML = '';
    Object.keys(calculusQuizData).forEach(key => {
        const topic = calculusQuizData[key];
        grid.innerHTML += `
        <div class="bg-white p-8 rounded-[36px] border border-slate-100 card-hover cursor-pointer text-center group shadow-sm hover:border-blue-300" onclick="startQuiz('${key}')">
            <div class="w-14 h-14 bg-slate-900 text-white rounded-2xl mx-auto mb-5 flex items-center justify-center font-bold group-hover:bg-blue-600 transition shadow-lg">Q</div>
            <h4 class="font-bold text-lg mb-2">${topic.name}</h4>
            <p class="text-[10px] text-slate-400 uppercase tracking-widest font-black">10 Soal Evaluasi</p>
        </div>`;
    });
}

function renderDevs() {
    const grid = document.getElementById('dev-grid');
    if(!grid) return;
    grid.innerHTML = '';
    
    developers.forEach(d => {
        grid.innerHTML += `
        <div class="bg-white p-10 rounded-[48px] shadow-sm border border-slate-100 text-center card-hover group">
            <div class="relative w-32 h-32 mx-auto mb-6">
                <div class="absolute -inset-2 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[40px] opacity-20 group-hover:opacity-100 transition duration-500"></div>
                <div class="relative w-full h-full bg-slate-50 rounded-[40px] overflow-hidden border-4 border-white shadow-inner flex items-center justify-center">
                    <img src="${d.image}" alt="${d.name}" class="w-full h-full object-cover" onerror="this.style.display='none'">
                </div>
            </div>
            
            <h3 class="font-bold text-xl mb-1 text-slate-900">${d.name}</h3>
            <p class="text-blue-600 text-[10px] font-black uppercase tracking-widest mb-8">${d.job}</p>
            
            <div class="flex justify-center">
                ${d.ig ? `
                <a href="https://instagram.com/${d.ig}" 
                   target="_blank" 
                   class="flex items-center justify-center w-12 h-12 bg-slate-900 text-white rounded-2xl hover:bg-blue-600 transition-all duration-300 shadow-lg hover:-translate-y-1"
                   title="Follow @${d.ig}">
                    <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                </a>
                ` : ''}
            </div>
        </div>`;
    });
}

function openMateriDetail(topicKey) {
    const data = materiDetailData[topicKey];
    const content = document.getElementById('detail-content');
    content.innerHTML = `
        <div class="mb-8 inline-block px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-100">Standard Academic Review</div>
        <h2 class="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">${data.name}</h2>
        <div class="bg-slate-50 p-8 lg:p-12 rounded-[40px] border border-slate-200 mb-12 shadow-inner">
            <h4 class="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Pengenalan Konsep</h4>
            <p class="text-slate-700 leading-relaxed text-xl lg:text-2xl font-light italic">${data.intro}</p>
        </div>
        <div class="mb-12">${data.body}</div>
        <div class="bg-slate-900 p-8 lg:p-12 rounded-[40px] text-center mb-16 shadow-2xl overflow-hidden">
            <h4 class="text-[10px] font-black uppercase tracking-widest text-blue-400 mb-6">Teorema Fundamental</h4>
            <div class="math-container text-white text-2xl lg:text-3xl">${data.formula}</div>
        </div>
        <div class="grid lg:grid-cols-2 gap-8">
            <div class="bg-white p-8 lg:p-10 rounded-[48px] border-2 border-slate-50 shadow-sm hover:border-emerald-100 transition overflow-hidden">
                <div class="flex items-center mb-6">
                    <span class="w-2 h-2 bg-emerald-500 rounded-full mr-3"></span>
                    <h4 class="font-black text-[10px] uppercase tracking-widest text-slate-400">Kasus Dasar</h4>
                </div>
                <div class="math-container text-xl font-bold mb-6 text-slate-900 leading-relaxed">${data.easy.q}</div>
                <div class="text-sm text-slate-600 leading-relaxed bg-emerald-50/20 p-6 lg:p-8 rounded-[32px] border border-emerald-50 math-container">
                    <b class="text-emerald-700 block mb-3 uppercase text-[10px]">Langkah Penyelesaian:</b>${data.easy.ans}
                </div>
            </div>
            <div class="bg-white p-8 lg:p-10 rounded-[48px] border-2 border-slate-50 shadow-sm hover:border-rose-100 transition overflow-hidden">
                <div class="flex items-center mb-6">
                    <span class="w-2 h-2 bg-rose-500 rounded-full mr-3"></span>
                    <h4 class="font-black text-[10px] uppercase tracking-widest text-slate-400">Analisis Lanjut</h4>
                </div>
                <div class="math-container text-xl font-bold mb-6 text-slate-900 leading-relaxed">${data.hard.q}</div>
                <div class="text-sm text-slate-600 leading-relaxed bg-rose-50/20 p-6 lg:p-8 rounded-[32px] border border-rose-50 math-container">
                    <b class="text-rose-700 block mb-3 uppercase text-[10px]">Strategi Solusi:</b>${data.hard.ans}
                </div>
            </div>
        </div>`;
    
    document.getElementById('go-to-quiz-btn').onclick = () => { showTab('latihan'); startQuiz(topicKey); };
    document.getElementById('materi-list-view').classList.add('hidden');
    document.getElementById('materi-detail-view').classList.remove('hidden');
    
    if (window.MathJax) window.MathJax.typesetPromise();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeMateriDetail() {
    document.getElementById('materi-list-view').classList.remove('hidden');
    document.getElementById('materi-detail-view').classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showTab(tabId) {
    document.getElementById('mobile-menu').classList.remove('open');
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(btn => btn.classList.remove('text-blue-600', 'bg-blue-50/50'));
    const target = document.getElementById(tabId);
    if(target) target.classList.add('active');
    const btn = document.getElementById('btn-' + tabId);
    if(btn) btn.classList.add('text-blue-600', 'bg-blue-50/50');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startQuiz(topicKey) {
    currentTopic = topicKey; currentQuestionIdx = 0; score = 0;
    document.getElementById('quiz-selection').classList.add('hidden');
    document.getElementById('quiz-active').classList.remove('hidden');
    document.getElementById('question-area').classList.remove('hidden');
    document.getElementById('quiz-result-area').classList.add('hidden');
    document.getElementById('quiz-nav').classList.remove('hidden');
    loadQuestion();
}

function loadQuestion() {
    const topic = calculusQuizData[currentTopic] || { questions: [{q: "Bank soal sedang disiapkan.", options: ["OK", "Siap"], correct: 0}] };
    const qData = topic.questions[currentQuestionIdx];
    document.getElementById('quiz-progress').innerText = `Question ${currentQuestionIdx + 1}/10`;
    document.getElementById('question-text').innerHTML = qData.q;
    const grid = document.getElementById('options-grid');
    grid.innerHTML = '';
    qData.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = "quiz-option text-left p-6 rounded-3xl border-2 border-slate-100 hover:border-blue-200 font-bold flex items-center transition-all";
        btn.onclick = () => selectOption(idx, btn);
        btn.innerHTML = `<span class="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center mr-5 text-slate-400 font-black text-sm">${String.fromCharCode(65 + idx)}</span>${opt}`;
        grid.appendChild(btn);
    });
    selectedOption = null;
    document.getElementById('next-btn').disabled = true;
    document.getElementById('next-btn').innerText = currentQuestionIdx === 9 ? "Selesaikan & Lihat Skor" : "Simpan & Lanjut";
    if (window.MathJax) window.MathJax.typesetPromise();
}

function selectOption(idx, btn) {
    if (selectedOption !== null) return;
    selectedOption = idx;
    const topic = calculusQuizData[currentTopic];
    const correctIdx = topic.questions[currentQuestionIdx].correct;
    const all = document.querySelectorAll('.quiz-option');
    if (idx === correctIdx) { btn.classList.add('correct'); score++; } 
    else { btn.classList.add('wrong'); all[correctIdx].classList.add('correct'); }
    document.getElementById('next-btn').disabled = false;
}

function nextQuestion() {
    if (currentQuestionIdx < 9) { 
        currentQuestionIdx++; loadQuestion(); 
    } else { showResult(); }
}

function showResult() {
    document.getElementById('question-area').classList.add('hidden');
    document.getElementById('quiz-nav').classList.add('hidden');
    document.getElementById('quiz-result-area').classList.remove('hidden');
    document.getElementById('result-score').innerText = `${score} / 10`;
}

function exitQuiz() {
    document.getElementById('quiz-selection').classList.remove('hidden');
    document.getElementById('quiz-active').classList.add('hidden');
    currentTopic = null;
}

// --- UNIVERSAL CALCULUS SOLVER (10 MATERI) ---
function comprehensiveCalculate() {
    const input = document.getElementById('calc-input').value.toLowerCase().replace(/\s/g, '');
    const mode = document.getElementById('calc-mode').value;
    const resultBox = document.getElementById('calc-result');
    const resultText = document.getElementById('result-text');
    
    if (!input) return;

    let solution = "";

    // Library aturan matematika berdasarkan 10 materi
    const mathLibrary = {
        "sin(x)": { limit: "0", derive: "cos(x)", integrate: "-\\cos(x) + C", parsial: "-\\cos(x)", geometri: "\\pi [\\frac{x}{2} - \\frac{\\sin(2x)}{4}]" },
        "cos(x)": { limit: "1", derive: "-sin(x)", integrate: "\\sin(x) + C", parsial: "\\sin(x)", geometri: "\\pi [\\frac{x}{2} + \\frac{\\sin(2x)}{4}]" },
        "tan(x)": { limit: "0", derive: "sec^2(x)", integrate: "\\ln|sec(x)| + C", parsial: "\\text{N/A}", geometri: "\\text{N/A}" },
        "e^x": { limit: "1", derive: "e^x", integrate: "e^x + C", parsial: "e^x", geometri: "\\frac{\\pi}{2} e^{2x}" },
        "ln(x)": { limit: "undefined", derive: "1/x", integrate: "x\\ln(x) - x + C", parsial: "\\text{Analisis Lanjut}", geometri: "\\text{Analisis Lanjut}" }
    };

    if (mathLibrary[input]) {
        solution = mathLibrary[input][mode];
    } 
    // Logika Polinomial (Aturan Pangkat & Geometri)
    else if (input.includes('x')) {
        solution = solveByMateriMode(input, mode);
    } else {
        solution = "\\text{Format tidak dikenali. Gunakan x^n, sin(x), atau e^x}";
    }

    resultText.innerHTML = `$$ ${solution} $$`;
    resultBox.classList.remove('hidden');
    if (window.MathJax) window.MathJax.typesetPromise();
}

function solveByMateriMode(input, mode) {
    const terms = input.match(/[+-]?[^+-]+/g);
    let results = [];

    terms.forEach(term => {
        let match = term.match(/([+-]?\d*)?x(?:\^(\d+))?/);
        if (match) {
            let a = match[1] === "" || match[1] === "+" ? 1 : (match[1] === "-" ? -1 : parseFloat(match[1]));
            let n = match[2] ? parseInt(match[2]) : (term.includes('x') ? 1 : 0);

            switch (mode) {
                case "limit": 
                    results.push(n > 0 ? "0" : a.toString()); 
                    break;
                case "derive": 
                    if (n === 0) return;
                    let da = a * n;
                    let dn = n - 1;
                    results.push(dn === 0 ? `${da}` : (dn === 1 ? `${da}x` : `${da}x^{${dn}}`));
                    break;
                case "integrate":
                case "parsial":
                    let ia = a;
                    let inew = n + 1;
                    results.push(`\\frac{${ia}}{${inew}}x^{${inew}}`);
                    break;
                case "geometri": // Volume Benda Putar V = PI * Integral f(x)^2
                    let gn = (n * 2) + 1;
                    let ga = Math.pow(a, 2);
                    results.push(`\\pi \\frac{${ga}}{${gn}}x^{${gn}}`);
                    break;
            }
        } else {
            let c = parseFloat(term);
            if (mode === "integrate") results.push(`${c}x`);
            if (mode === "derive") results.push("0");
            if (mode === "limit") results.push(`${c}`);
        }
    });

    let res = results.join(' + ').replace(/\+ -/g, '- ');
    if (mode === "integrate" || mode === "parsial") res += " + C";
    return res;
}

// Menu Mobile
document.getElementById('mobile-menu-btn').onclick = () => document.getElementById('mobile-menu').classList.toggle('open');
window.onload = initApp;
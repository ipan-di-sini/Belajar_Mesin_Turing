// Fungsi untuk menambahkan pesan ke log
function log(msg) {
    const logBox = document.getElementById("log");
    logBox.innerHTML += msg + "<br>";
    logBox.scrollTop = logBox.scrollHeight; // Auto-scroll ke bawah
}

// Fungsi untuk memperbarui tampilan pita
function updateTapeDisplay(tape, head) {
    const box = document.getElementById("tapeBox");
    box.innerHTML = ""; // Kosongkan konten sebelumnya

    // Buat sel untuk setiap simbol di pita
    tape.forEach((sym, i) => {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.textContent = sym;

        // Tandai sel aktif jika indeks sama dengan posisi head
        if (i === head) cell.classList.add("active");

        box.appendChild(cell);
    });
}

// Fungsi untuk menunda eksekusi (untuk animasi)
function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
}

// Fungsi utama untuk menjalankan mesin Turing
async function runMachine() {
    // Reset log
    document.getElementById("log").innerHTML = "";

    // Ambil nilai input dari pengguna
    let input = document.getElementById("tapeInput").value.trim();
    let target = document.getElementById("targetSymbol").value.trim();

    // Validasi input
    if (!input || !target) {
        alert("Input dan target simbol tidak boleh kosong.");
        return;
    }

    if (target.length !== 1) {
        alert("Target simbol harus tepat 1 karakter.");
        return;
    }

    // Konstanta untuk simbol blank
    const BLANK = "B";

    // Siapkan pita: konversi string ke array dan tambahkan blank di akhir
    let tape = input.split("");
    tape.push(BLANK);

    // Buat state dinamis sesuai panjang pita
    let states = [];
    for (let i = 0; i < tape.length; i++) {
        states.push(`q${i}`);
    }
    let qaccept = "qaccept"; // State akhir/penerima

    // Inisialisasi variabel mesin
    let state = states[0]; // State awal: q0
    let head = 0; // Head mulai dari posisi 0
    let step = 0; // Counter langkah

    // Tampilkan pita awal
    updateTapeDisplay(tape, head);

    // Tampilkan informasi awal di log
    log("Daftar State: " + states.join(", ") + ", " + qaccept);
    log("Pita awal: " + tape.join(""));
    log("--------------------------------------------------------------");

    // Loop utama mesin Turing
    while (state !== qaccept) {
        await sleep(800); // Delay untuk animasi visual
        step++;

        // Baca simbol di posisi head saat ini
        let symbol = tape[head];

        // Ekstrak nomor dari state (misal: "q3" → 3)
        let idx = parseInt(state.substring(1));

        // Log informasi langkah saat ini
        log(
            `Step ${step} | State: ${state} | Head: ${head} | Read: '${symbol}'`,
        );
        log("Tape: " + tape.join(""));

        // Tentukan aksi berdasarkan simbol yang dibaca
        let action = "";
        if (symbol === target) {
            // Hapus simbol target: ganti dengan blank
            tape[head] = BLANK;
            action = `hapus '${target}' → tulis 'B'`;
        } else if (symbol === BLANK) {
            // Ketemu blank: mesin berhenti
            action = "ketemu 'B' → STOP";
            state = qaccept;
            log("Aksi: " + action + ", pindah ke " + state);
            log(
                "--------------------------------------------------------------",
            );
            break;
        } else {
            // Simbol lain: biarkan apa adanya
            action = `biarkan '${symbol}'`;
        }

        // Tentukan state berikutnya
        let next_state = qaccept;
        if (state !== qaccept && idx + 1 < states.length) {
            next_state = states[idx + 1];
        }

        // Geser head ke kanan
        head++;

        // Log aksi dan transisi state
        log("Aksi: " + action + ", pindah ke " + next_state);
        log("--------------------------------------------------------------");

        // Update state
        state = next_state;

        // Perbarui tampilan pita
        updateTapeDisplay(tape, head);
    }

    // Tampilkan hasil akhir
    log("\nMESIN BERHENTI DI STATE: " + state);
    log("HASIL AKHIR: " + tape.join(""));
    log("HASIL tanpa B: " + tape.join("").replace(/B/g, ""));
    log("--------------------------------------------------------------");
}
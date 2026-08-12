const fs = require('fs');

const xmlPath = './public/blogger-theme.xml';
let xml = fs.readFileSync(xmlPath, 'utf8');

// Target HTML block to replace
const oldCardTarget = `<!-- Right Quick Tariff Card -->
        <div class='lg:col-span-5 bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-4 shadow-2xl relative overflow-hidden'>
          <div class='absolute -right-10 -top-10 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl pointer-events-none'/>
          
          <div class='flex items-center justify-between pb-3 border-b border-slate-800'>
            <div>
              <span class='text-[10px] font-bold uppercase tracking-widest text-amber-400 block'>Sentul Tower Price List</span>
              <h3 class='font-serif-display font-bold text-lg text-white'>Ringkasan Tarif Transit &amp; Harian</h3>
            </div>
            <span class='bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2.5 py-1 rounded-full'>Ready 24 Jam</span>
          </div>

          <div class='space-y-2 text-xs'>
            <div class='flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800/80'>
              <div>
                <span class='text-white font-bold block'>Transit 3 Jam</span>
                <span class='text-[10px] text-slate-400'>Studio / 1BR Unit</span>
              </div>
              <span class='text-amber-400 font-serif-display font-extrabold text-base'>Rp 150.000</span>
            </div>

            <div class='flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800/80'>
              <div>
                <span class='text-white font-bold block'>Transit 4 Jam</span>
                <span class='text-[10px] text-slate-400'>Studio / 1BR Unit</span>
              </div>
              <span class='text-amber-400 font-serif-display font-extrabold text-base'>Rp 180.000</span>
            </div>

            <div class='flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800/80'>
              <div>
                <span class='text-white font-bold block'>Transit 6 Jam</span>
                <span class='text-[10px] text-slate-400'>Studio / 1BR Unit</span>
              </div>
              <span class='text-amber-400 font-serif-display font-extrabold text-base'>Rp 200.000</span>
            </div>

            <div class='flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800/80'>
              <div>
                <span class='text-white font-bold block'>Menginap Harian (Weekday)</span>
                <span class='text-[10px] text-slate-400'>Senin - Kamis (Check-in 14:00)</span>
              </div>
              <span class='text-amber-400 font-serif-display font-extrabold text-base'>Rp 300.000</span>
            </div>

            <div class='flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800/80'>
              <div>
                <span class='text-white font-bold block'>Menginap Harian (Weekend)</span>
                <span class='text-[10px] text-slate-400'>Jumat - Minggu / Libur</span>
              </div>
              <span class='text-amber-400 font-serif-display font-extrabold text-base'>Rp 350.000</span>
            </div>
          </div>

          <a class='flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs border border-slate-700 transition-all' href='#tarif'>
            <span>LIHAT RINCIAN DENGAN PACKETING LENGKAP</span>
            <i class='fa-solid fa-arrow-right text-xs'/>
          </a>
        </div>`;

const newCardReplacement = `<!-- Right Cek Ketersediaan Kamar Card -->
        <div class='lg:col-span-5 bg-slate-900/95 border border-slate-800 p-5 sm:p-6 rounded-2xl space-y-4 shadow-2xl relative overflow-hidden text-left'>
          <div class='absolute -right-10 -top-10 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl pointer-events-none'/>
          
          <!-- Card Header -->
          <div class='flex items-center gap-3 pb-3 border-b border-slate-800/80'>
            <div class='w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0 shadow-sm'>
              <i class='fa-solid fa-magnifying-glass text-base'/>
            </div>
            <div>
              <h3 class='font-serif-display font-bold text-base sm:text-lg text-white leading-tight'>
                Cek Ketersediaan Kamar
              </h3>
              <p class='text-[11px] text-slate-400'>Sentul Tower Apartemen</p>
            </div>
          </div>

          <!-- Form Inputs -->
          <div class='space-y-3.5 text-xs'>
            <!-- Pilih Tipe Kamar -->
            <div class='space-y-1'>
              <label class='font-bold text-slate-300 text-[11px] block'>
                Pilih Tipe Kamar
              </label>
              <select class='w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 font-medium focus:border-amber-400 focus:outline-none transition-all' id='hero-select-type'>
                <option value='Studio Deluxe Tower A'>Studio (24 m²)</option>
                <option value='1 Bedroom Executive Suite'>1 Bedroom (36 m²)</option>
                <option value='2 Bedroom Family Residence'>2 Bedroom (48 m²)</option>
              </select>
            </div>

            <!-- Pilih Jenis Sewa -->
            <div class='space-y-1'>
              <label class='font-bold text-slate-300 text-[11px] block'>
                Pilih Jenis Sewa
              </label>
              <select class='w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 font-medium focus:border-amber-400 focus:outline-none transition-all' id='hero-select-sewa'>
                <option value='Transit 3 Jam'>Transit 3 Jam (Mulai 150rb)</option>
                <option value='Transit 4 Jam'>Transit 4 Jam (Mulai 180rb)</option>
                <option value='Transit 6 Jam'>Transit 6 Jam (Mulai 200rb)</option>
                <option value='Harian'>Menginap Harian (Mulai 300rb)</option>
              </select>
            </div>

            <!-- Check-in & Jumlah Tamu Grid -->
            <div class='grid grid-cols-2 gap-3'>
              <div class='space-y-1'>
                <label class='font-bold text-slate-300 text-[11px] block'>
                  Check-in
                </label>
                <input class='w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 font-medium focus:border-amber-400 focus:outline-none transition-all' id='hero-input-checkin' type='date'/>
              </div>
              <div class='space-y-1'>
                <label class='font-bold text-slate-300 text-[11px] block'>
                  Jumlah Tamu
                </label>
                <select class='w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 font-medium focus:border-amber-400 focus:outline-none transition-all' id='hero-select-guests'>
                  <option value='1 Orang'>1 Orang</option>
                  <option selected='selected' value='2 Orang'>2 Orang</option>
                  <option value='3 Orang'>3 Orang</option>
                  <option value='4 Orang'>4 Orang</option>
                  <option value='5+ Orang'>5+ Orang</option>
                </select>
              </div>
            </div>

            <!-- Submit Cek Ketersediaan Button -->
            <button class='w-full py-3.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-400/20 transition-all cursor-pointer active:scale-95 mt-1' onclick='handleHeroCekKetersediaan()'>
              <i class='fa-solid fa-magnifying-glass text-sm'/>
              <span>CEK KETERSEDIAAN</span>
            </button>
          </div>
        </div>`;

if (xml.includes(oldCardTarget)) {
  xml = xml.replace(oldCardTarget, newCardReplacement);
  console.log('Hero right card HTML replaced successfully!');
} else {
  console.log('Old card target not found!');
}

// Add JS handler function
const heroJsCode = `
    function handleHeroCekKetersediaan() {
      const typeSelect = document.getElementById('hero-select-type');
      const sewaSelect = document.getElementById('hero-select-sewa');
      const checkinInput = document.getElementById('hero-input-checkin');
      const guestsSelect = document.getElementById('hero-select-guests');

      const roomType = typeSelect ? typeSelect.value : 'Studio Deluxe Tower A';
      const sewaType = sewaSelect ? sewaSelect.value : 'Harian';
      const checkinDate = checkinInput && checkinInput.value ? checkinInput.value : '';
      const guests = guestsSelect ? guestsSelect.value : '2 Orang';

      // Open booking modal pre-filled
      openBookingModal(roomType);

      // Set values inside modal
      const modalSewa = document.getElementById('modal-select-sewa');
      const modalCheckin = document.getElementById('modal-input-checkin');
      const modalNotes = document.getElementById('modal-input-notes');

      if (modalSewa) {
        if (sewaType.includes('Transit 3 Jam')) {
          modalSewa.value = 'Transit 3 Jam';
        } else if (sewaType.includes('Transit 4 Jam') || sewaType.includes('Transit 6 Jam')) {
          modalSewa.value = 'Transit 6 Jam';
        } else {
          modalSewa.value = 'Harian';
        }
      }

      if (modalCheckin && checkinDate) {
        modalCheckin.value = checkinDate;
      }

      if (modalNotes) {
        modalNotes.value = 'Jumlah Tamu: ' + guests;
      }

      calculateBookingTotal();
    }

    // Set hero checkin default date on DOM load
    document.addEventListener('DOMContentLoaded', function() {
      const heroCheckin = document.getElementById('hero-input-checkin');
      if (heroCheckin && !heroCheckin.value) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        heroCheckin.value = \`\${yyyy}-\${mm}-\${dd}\`;
      }
    });
`;

if (!xml.includes('function handleHeroCekKetersediaan')) {
  xml = xml.replace('// Category Filter Function', heroJsCode + '\n    // Category Filter Function');
}

// Fix ampersands
xml = xml.replace(/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;');

fs.writeFileSync(xmlPath, xml, 'utf8');
console.log('Successfully updated public/blogger-theme.xml with Cek Ketersediaan Kamar widget!');

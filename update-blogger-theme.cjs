const fs = require('fs');

const filePath = 'public/blogger-theme.xml';
let xml = fs.readFileSync(filePath, 'utf8');

// 1. Add "Kalkulator & Booking" button in Header Navigation (before WA button in Header)
const headerWaPattern = `<a class='px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-emerald-500/20' href='https://wa.me/6281234567890?text=Halo%20Admin%20Milenial%20Room,%20saya%20mau%20tanya%20unit%20siap%20huni' target='_blank'>
        <i class='fa-brands fa-whatsapp text-sm'/>
        <span>Hubungi Admin WhatsApp</span>
      </a>`;

const headerReplacement = `<button class='hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-all cursor-pointer shadow-md shadow-amber-400/20' onclick='openBookingModal()'>
        <i class='fa-solid fa-calculator text-sm'/>
        <span>Kalkulator &amp; Booking</span>
      </button>
      ` + headerWaPattern;

if (xml.includes(headerWaPattern)) {
  xml = xml.replace(headerWaPattern, headerReplacement);
  console.log('1. Header Navigation button updated.');
} else {
  console.log('1. Header pattern not found, skipping or already modified.');
}

// 2. Add Booking button in Hero section
const heroCtaPattern = `<a class='px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-400/20 transition-all' href='#katalog'>
                <i class='fa-solid fa-building text-base'/>
                <span>Pilih Unit Kamar</span>
              </a>`;

const heroCtaReplacement = `<button class='px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-400/20 transition-all cursor-pointer' onclick='openBookingModal()'>
                <i class='fa-solid fa-calculator text-base'/>
                <span>Form Kalkulator &amp; Booking</span>
              </button>
              <a class='px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all border border-slate-700' href='#katalog'>
                <i class='fa-solid fa-building text-base'/>
                <span>Lihat Unit Kamar</span>
              </a>`;

if (xml.includes(heroCtaPattern)) {
  xml = xml.replace(heroCtaPattern, heroCtaReplacement);
  console.log('2. Hero Section CTA buttons updated.');
} else {
  console.log('2. Hero CTA pattern not found.');
}

// 3. Update Room Cards buttons
const roomCardsUpdates = [
  {
    target: `<a class='px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all' href='https://wa.me/6281234567890?text=Halo%20Admin,%20saya%20mau%20booking%20Studio%20Deluxe' target='_blank'>
            <i class='fa-brands fa-whatsapp'/>
            <span>Booking WA</span>
          </a>`,
    replacement: `<button class='px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-amber-400/20 cursor-pointer' onclick="openBookingModal('Studio Deluxe Tower A')">
            <i class='fa-solid fa-calculator'/>
            <span>Booking &amp; Kalkulator</span>
          </button>`
  },
  {
    target: `<a class='px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all' href='https://wa.me/6281234567890?text=Halo%20Admin,%20saya%20mau%20booking%20Studio%20Executive' target='_blank'>
            <i class='fa-brands fa-whatsapp'/>
            <span>Booking WA</span>
          </a>`,
    replacement: `<button class='px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-amber-400/20 cursor-pointer' onclick="openBookingModal('Studio Executive Tower B')">
            <i class='fa-solid fa-calculator'/>
            <span>Booking &amp; Kalkulator</span>
          </button>`
  },
  {
    target: `<a class='px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all' href='https://wa.me/6281234567890?text=Halo%20Admin,%20saya%20mau%20booking%201%20Bedroom%20Suite' target='_blank'>
            <i class='fa-brands fa-whatsapp'/>
            <span>Booking WA</span>
          </a>`,
    replacement: `<button class='px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-amber-400/20 cursor-pointer' onclick="openBookingModal('1 Bedroom Executive Suite')">
            <i class='fa-solid fa-calculator'/>
            <span>Booking &amp; Kalkulator</span>
          </button>`
  },
  {
    target: `<a class='px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all' href='https://wa.me/6281234567890?text=Halo%20Admin,%20saya%20mau%20booking%201%20Bedroom%20Premier' target='_blank'>
            <i class='fa-brands fa-whatsapp'/>
            <span>Booking WA</span>
          </a>`,
    replacement: `<button class='px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-amber-400/20 cursor-pointer' onclick="openBookingModal('1 Bedroom Premier View')">
            <i class='fa-solid fa-calculator'/>
            <span>Booking &amp; Kalkulator</span>
          </button>`
  },
  {
    target: `<a class='px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all' href='https://wa.me/6281234567890?text=Halo%20Admin,%20saya%20mau%20booking%202%20Bedroom%20Family' target='_blank'>
            <i class='fa-brands fa-whatsapp'/>
            <span>Booking WA</span>
          </a>`,
    replacement: `<button class='px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-amber-400/20 cursor-pointer' onclick="openBookingModal('2 Bedroom Family Residence')">
            <i class='fa-solid fa-calculator'/>
            <span>Booking &amp; Kalkulator</span>
          </button>`
  }
];

roomCardsUpdates.forEach((item, index) => {
  if (xml.includes(item.target)) {
    xml = xml.replace(item.target, item.replacement);
    console.log(`3. Room card ${index + 1} button updated.`);
  } else {
    console.log(`3. Room card ${index + 1} target not found.`);
  }
});

// 4. Modal HTML Markup
const modalHtml = `
  <!-- Modal System Booking & Kalkulator -->
  <div class='fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 hidden' id='booking-modal'>
    <div class='bg-slate-900 border border-slate-700/80 rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-2xl text-slate-100 space-y-4 max-h-[92vh] overflow-y-auto relative text-left'>
      
      <!-- Modal Header -->
      <div class='flex items-center justify-between border-b border-slate-800 pb-3'>
        <div class='flex items-center gap-2.5'>
          <div class='w-9 h-9 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0'>
            <i class='fa-solid fa-calculator text-base'/>
          </div>
          <div>
            <h3 class='font-serif-display font-bold text-base sm:text-lg text-white leading-tight'>
              Form Kalkulator &amp; Booking
            </h3>
            <p class='text-[10px] text-slate-400'>Sentul Tower Apartment - Milenial Room</p>
          </div>
        </div>
        <button class='w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-all cursor-pointer' id='btn-close-booking-modal' onclick='closeBookingModal()'>
          <i class='fa-solid fa-xmark text-lg'/>
        </button>
      </div>

      <!-- Form Inputs -->
      <div class='space-y-3.5 text-xs'>
        
        <!-- PILIH UNIT -->
        <div class='space-y-1'>
          <label class='font-bold text-slate-300 uppercase tracking-wider text-[11px] block'>
            PILIH UNIT KAMAR
          </label>
          <select class='w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-medium focus:border-amber-400 focus:outline-none transition-all' id='modal-select-unit' onchange='calculateBookingTotal()'>
            <option value='Studio Deluxe Tower A'>Studio Deluxe Tower A (City &amp; Mountain View)</option>
            <option value='Studio Executive Tower B'>Studio Executive Tower B (High Floor View)</option>
            <option value='1 Bedroom Executive Suite'>1 Bedroom Executive Suite (Ruang Tamu &amp; Balkon)</option>
            <option value='1 Bedroom Premier View'>1 Bedroom Premier View (Corner 180 View)</option>
            <option value='2 Bedroom Family Residence'>2 Bedroom Family Residence (Maks 5 Tamu)</option>
          </select>
        </div>

        <!-- TIPE / DURASI SEWA -->
        <div class='space-y-1'>
          <label class='font-bold text-slate-300 uppercase tracking-wider text-[11px] block'>
            DURASI / TIPE SEWA
          </label>
          <select class='w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-medium focus:border-amber-400 focus:outline-none transition-all' id='modal-select-sewa' onchange='calculateBookingTotal()'>
            <option value='Harian'>Menginap Harian (Check-in 14:00 - Check-out 12:00)</option>
            <option value='Transit 3 Jam'>Transit Express 3 Jam</option>
            <option value='Transit 6 Jam'>Transit Express 6 Jam</option>
          </select>
        </div>

        <!-- NAMA LENGKAP & NOMOR WHATSAPP -->
        <div class='grid grid-cols-1 sm:grid-cols-2 gap-3'>
          <div class='space-y-1'>
            <label class='font-bold text-slate-300 uppercase tracking-wider text-[11px] block'>
              NAMA LENGKAP
            </label>
            <input class='w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-medium placeholder-slate-500 focus:border-amber-400 focus:outline-none transition-all' id='modal-input-name' placeholder='Ahmad Sanjaya' type='text'/>
          </div>
          <div class='space-y-1'>
            <label class='font-bold text-slate-300 uppercase tracking-wider text-[11px] block'>
              NOMOR WHATSAPP
            </label>
            <input class='w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-medium placeholder-slate-500 focus:border-amber-400 focus:outline-none transition-all' id='modal-input-phone' placeholder='081234567890' type='tel'/>
          </div>
        </div>

        <!-- TANGGAL CHECK IN & TANGGAL CHECK OUT -->
        <div class='grid grid-cols-1 sm:grid-cols-2 gap-3'>
          <div class='space-y-1'>
            <label class='font-bold text-slate-300 uppercase tracking-wider text-[11px] block'>
              TANGGAL CHECK IN
            </label>
            <input class='w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-medium focus:border-amber-400 focus:outline-none transition-all' id='modal-input-checkin' onchange='calculateBookingTotal()' type='date'/>
          </div>
          <div class='space-y-1' id='wrapper-checkout'>
            <label class='font-bold text-slate-300 uppercase tracking-wider text-[11px] block'>
              TANGGAL CHECK OUT
            </label>
            <input class='w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-medium focus:border-amber-400 focus:outline-none transition-all' id='modal-input-checkout' onchange='calculateBookingTotal()' type='date'/>
          </div>
        </div>

        <!-- BOX RINCIAN & TOTAL ESTIMASI -->
        <div class='bg-slate-950/90 p-4 rounded-xl border border-slate-800 space-y-2'>
          <div class='flex justify-between items-center text-slate-300 text-xs'>
            <span>Rincian Durasi:</span>
            <span class='font-bold text-amber-400' id='modal-duration-text'>1 Malam</span>
          </div>
          <div class='border-t border-slate-800/80 pt-2 flex justify-between items-center'>
            <span class='font-extrabold text-white text-xs sm:text-sm'>Total Estimasi:</span>
            <span class='font-serif-display font-extrabold text-emerald-400 text-lg sm:text-xl' id='modal-total-price'>Rp 300.000</span>
          </div>
        </div>

        <!-- CATATAN TAMBAHAN (OPSIONAL) -->
        <div class='space-y-1'>
          <label class='font-bold text-slate-300 uppercase tracking-wider text-[11px] block'>
            CATATAN TAMBAHAN (OPSIONAL)
          </label>
          <textarea class='w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-medium placeholder-slate-500 focus:border-amber-400 focus:outline-none transition-all h-16 resize-none' id='modal-input-notes' placeholder='Perkiraan jam sampai, request kasur, dll...'></textarea>
        </div>

        <!-- SUBMIT BUTTON -->
        <button class='w-full py-3.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer mt-2' onclick='submitBookingWhatsApp()'>
          <i class='fa-brands fa-whatsapp text-lg'/>
          <span>Kirim Pesan Booking via WhatsApp</span>
        </button>

      </div>
    </div>
  </div>
`;

// Insert Modal HTML before floating WA button
const floatingWaTarget = `<!-- Floating WhatsApp Action Button (Bottom Right) -->`;
if (xml.includes(floatingWaTarget)) {
  xml = xml.replace(floatingWaTarget, modalHtml + '\n  ' + floatingWaTarget);
  console.log('4. Modal HTML injected.');
} else {
  console.log('4. Floating WA target not found.');
}

// 5. Add JS Functions for Booking System
const jsBookingCode = `
    // Booking System & Calculator Logic
    const UNIT_PRICES = {
      'Studio Deluxe Tower A': { t3: 150000, t6: 200000, daily: 300000 },
      'Studio Executive Tower B': { t3: 160000, t6: 210000, daily: 320000 },
      '1 Bedroom Executive Suite': { t3: 180000, t6: 230000, daily: 380000 },
      '1 Bedroom Premier View': { t3: 190000, t6: 240000, daily: 400000 },
      '2 Bedroom Family Residence': { t3: 250000, t6: 320000, daily: 550000 }
    };

    function openBookingModal(unitName) {
      const modal = document.getElementById('booking-modal');
      const unitSelect = document.getElementById('modal-select-unit');
      const checkinInput = document.getElementById('modal-input-checkin');
      const checkoutInput = document.getElementById('modal-input-checkout');

      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }

      if (unitName && unitSelect) {
        unitSelect.value = unitName;
      }

      // Set default dates if empty
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      if (checkinInput && !checkinInput.value) {
        checkinInput.value = today.toISOString().split('T')[0];
      }
      if (checkoutInput && !checkoutInput.value) {
        checkoutInput.value = tomorrow.toISOString().split('T')[0];
      }

      calculateBookingTotal();
    }

    function closeBookingModal() {
      const modal = document.getElementById('booking-modal');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function calculateBookingTotal() {
      const unitSelect = document.getElementById('modal-select-unit');
      const sewaSelect = document.getElementById('modal-select-sewa');
      const checkinInput = document.getElementById('modal-input-checkin');
      const checkoutInput = document.getElementById('modal-input-checkout');
      const checkoutWrapper = document.getElementById('wrapper-checkout');
      const durationText = document.getElementById('modal-duration-text');
      const totalPrice = document.getElementById('modal-total-price');

      if (!unitSelect || !sewaSelect) return;

      const unit = unitSelect.value;
      const sewa = sewaSelect.value;
      const prices = UNIT_PRICES[unit] || { t3: 150000, t6: 200000, daily: 300000 };

      let total = 0;
      let durationStr = '';

      if (sewa === 'Transit 3 Jam') {
        if (checkoutWrapper) checkoutWrapper.style.display = 'none';
        total = prices.t3;
        durationStr = 'Transit 3 Jam';
      } else if (sewa === 'Transit 6 Jam') {
        if (checkoutWrapper) checkoutWrapper.style.display = 'none';
        total = prices.t6;
        durationStr = 'Transit 6 Jam';
      } else {
        // Harian
        if (checkoutWrapper) checkoutWrapper.style.display = 'block';
        let nights = 1;
        if (checkinInput && checkoutInput && checkinInput.value && checkoutInput.value) {
          const d1 = new Date(checkinInput.value);
          const d2 = new Date(checkoutInput.value);
          const diffTime = d2.getTime() - d1.getTime();
          const diffDays = Math.ceil(diffTime / (1000 * 3600 * 24));
          if (diffDays > 0) {
            nights = diffDays;
          }
        }
        total = prices.daily * nights;
        durationStr = nights + ' Malam';
      }

      if (durationText) durationText.innerText = durationStr;
      if (totalPrice) totalPrice.innerText = 'Rp ' + total.toLocaleString('id-ID');
    }

    function submitBookingWhatsApp() {
      const unitSelect = document.getElementById('modal-select-unit');
      const sewaSelect = document.getElementById('modal-select-sewa');
      const nameInput = document.getElementById('modal-input-name');
      const phoneInput = document.getElementById('modal-input-phone');
      const checkinInput = document.getElementById('modal-input-checkin');
      const checkoutInput = document.getElementById('modal-input-checkout');
      const notesInput = document.getElementById('modal-input-notes');
      const durationText = document.getElementById('modal-duration-text');
      const totalPrice = document.getElementById('modal-total-price');

      const unit = unitSelect ? unitSelect.value : '-';
      const sewa = sewaSelect ? sewaSelect.value : '-';
      const name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'Pelanggan';
      const phone = phoneInput && phoneInput.value.trim() ? phoneInput.value.trim() : '-';
      const checkin = checkinInput ? checkinInput.value : '-';
      const checkout = checkoutInput ? checkoutInput.value : '-';
      const notes = notesInput && notesInput.value.trim() ? notesInput.value.trim() : '-';
      const duration = durationText ? durationText.innerText : '1 Malam';
      const total = totalPrice ? totalPrice.innerText : 'Rp 0';

      let textMsg = 'Halo Admin Milenial Room,\\n';
      textMsg += 'Saya mau melakukan booking unit:\\n\\n';
      textMsg += '*Unit*: ' + unit + '\\n';
      textMsg += '*Tipe Sewa*: ' + sewa + '\\n';
      textMsg += '*Durasi/Rincian*: ' + duration + '\\n';
      textMsg += '*Check-in*: ' + checkin + '\\n';
      if (sewa === 'Harian') {
        textMsg += '*Check-out*: ' + checkout + '\\n';
      }
      textMsg += '*Nama*: ' + name + '\\n';
      textMsg += '*No. WA*: ' + phone + '\\n';
      textMsg += '*Total Estimasi*: ' + total + '\\n';
      textMsg += '*Catatan*: ' + notes + '\\n\\n';
      textMsg += 'Mohon konfirmasi ketersediaan kamar. Terima kasih!';

      const waUrl = 'https://wa.me/6281234567890?text=' + encodeURIComponent(textMsg);
      window.open(waUrl, '_blank');
    }
`;

// Insert JS functions before //]]> in script tag
const scriptEndTag = `//]]>`;
if (xml.includes(scriptEndTag)) {
  xml = xml.replace(scriptEndTag, jsBookingCode + '\n    ' + scriptEndTag);
  console.log('5. Booking JS functions added.');
} else {
  console.log('5. CDATA end tag not found.');
}

fs.writeFileSync(filePath, xml, 'utf8');
console.log('Successfully updated public/blogger-theme.xml with booking system!');

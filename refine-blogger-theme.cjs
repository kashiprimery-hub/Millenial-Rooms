const fs = require('fs');

const xmlPath = './public/blogger-theme.xml';
let xml = fs.readFileSync(xmlPath, 'utf8');

// 1. Clean up duplicate JS logic at line 49 (under tailwind.config)
const duplicateJsRegex = /\/\/ Booking System & Calculator Logic[\s\S]*?function submitBookingWhatsApp\(\) \{[\s\S]*?\n    \}/;
xml = xml.replace(duplicateJsRegex, '');

// 2. Add Booking System & Calculator Logic to bottom script tag (before //]]>)
const bookingJsCode = `
    // Booking System & Calculator Logic
    const UNIT_PRICES = {
      'Studio Deluxe Tower A': { t3: 150000, t6: 200000, daily: 300000 },
      'Studio Executive Tower B': { t3: 160000, t6: 210000, daily: 320000 },
      '1 Bedroom Executive Suite': { t3: 180000, t6: 230000, daily: 380000 },
      '1 Bedroom Premier View': { t3: 190000, t6: 240000, daily: 400000 },
      '2 Bedroom Family Residence': { t3: 250000, t6: 320000, daily: 550000 }
    };

    function openBookingModal(defaultUnit = '') {
      const modal = document.getElementById('booking-modal');
      const unitSelect = document.getElementById('modal-select-unit');
      const checkinInput = document.getElementById('modal-input-checkin');
      const checkoutInput = document.getElementById('modal-input-checkout');

      if (!modal) return;

      if (defaultUnit && unitSelect) {
        unitSelect.value = defaultUnit;
      }

      // Set default checkin date to today
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      const todayStr = \`\${yyyy}-\${mm}-\${dd}\`;

      if (checkinInput && !checkinInput.value) {
        checkinInput.value = todayStr;
      }

      // Default checkout tomorrow
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      const mm2 = String(tomorrow.getMonth() + 1).padStart(2, '0');
      const dd2 = String(tomorrow.getDate()).padStart(2, '0');
      const tomorrowStr = \`\${tomorrow.getFullYear()}-\${mm2}-\${dd2}\`;

      if (checkoutInput && !checkoutInput.value) {
        checkoutInput.value = tomorrowStr;
      }

      calculateBookingTotal();
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }

    function closeBookingModal() {
      const modal = document.getElementById('booking-modal');
      if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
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
      const total = totalPrice ? totalPrice.innerText : 'Rp 0';
      const duration = durationText ? durationText.innerText : '-';

      let msg = \`*FORM RESERVASI KAMAR MILENIAL ROOM*\n\n\`;
      msg += \`*Tipe Unit:* \${unit}\n\`;
      msg += \`*Jenis Sewa:* \${sewa}\n\`;
      msg += \`*Nama Tamu:* \${name}\n\`;
      msg += \`*No. WhatsApp:* \${phone}\n\`;
      msg += \`*Tanggal Check-in:* \${checkin}\n\`;
      if (sewa === 'Menginap Harian') {
        msg += \`*Tanggal Check-out:* \${checkout}\n\`;
      }
      msg += \`*Durasi / Paket:* \${duration}\n\`;
      msg += \`*Estimasi Total:* \${total}\n\`;
      if (notes !== '-') {
        msg += \`*Catatan Khusus:* \${notes}\n\`;
      }
      msg += \`\n_Mohon konfirmasi ketersediaan unit untuk tanggal tersebut. Terima kasih!_\`;

      const encodedMsg = encodeURIComponent(msg);
      const waUrl = \`https://wa.me/6281234567890?text=\${encodedMsg}\`;
      window.open(waUrl, '_blank');
    }
`;

// Insert into bottom script tag
if (!xml.includes('function openBookingModal')) {
  xml = xml.replace('// Category Filter Function', bookingJsCode + '\n    // Category Filter Function');
}

// 3. Header Action buttons update: Add Kalkulator & Booking button next to Admin WA
const oldHeaderRight = `<div class='flex items-center gap-3'>
        <a class='hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95' href='https://wa.me/6281234567890?text=Halo%20Admin%20Milenial%20Room,%20saya%20ingin%20tanya%20sewa%20kamar%20Sentul%20Tower' target='_blank'>
          <i class='fa-brands fa-whatsapp text-sm'/>
          <span>Admin WA</span>
        </a>`;

const newHeaderRight = `<div class='flex items-center gap-2.5'>
        <button onclick='openBookingModal()' class='px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shadow-md transition-all active:scale-95 cursor-pointer'>
          <i class='fa-solid fa-calculator text-xs'/>
          <span>Kalkulator &amp; Booking</span>
        </button>
        <a class='hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs shadow-md transition-all active:scale-95' href='https://wa.me/6281234567890?text=Halo%20Admin%20Milenial%20Room,%20saya%20ingin%20tanya%20sewa%20kamar%20Sentul%20Tower' target='_blank'>
          <i class='fa-brands fa-whatsapp text-sm text-emerald-400'/>
          <span>WA Admin</span>
        </a>`;

xml = xml.replace(oldHeaderRight, newHeaderRight);

// 4. Mobile Menu button update
const oldMobileWa = `<a class='flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs mt-2' href='https://wa.me/6281234567890?text=Halo%20Admin%20Milenial%20Room,%20saya%20ingin%20sewa%20kamar' target='_blank'>
        <i class='fa-brands fa-whatsapp text-sm'/>
        <span>Hubungi Admin WhatsApp</span>
      </a>`;

const newMobileWa = `<button onclick='openBookingModal()' class='flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-xs mt-2 shadow-lg shadow-amber-400/20 cursor-pointer'>
        <i class='fa-solid fa-calculator text-sm'/>
        <span>Hitung Tarif &amp; Booking Kamar</span>
      </button>
      <a class='flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs' href='https://wa.me/6281234567890?text=Halo%20Admin%20Milenial%20Room,%20saya%20ingin%20sewa%20kamar' target='_blank'>
        <i class='fa-brands fa-whatsapp text-sm text-emerald-400'/>
        <span>Hubungi Admin WhatsApp</span>
      </a>`;

xml = xml.replace(oldMobileWa, newMobileWa);

fs.writeFileSync(xmlPath, xml, 'utf8');
console.log('Successfully refined blogger-theme.xml with clean booking system structure!');

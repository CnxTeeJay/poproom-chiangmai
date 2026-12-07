/**
 * ============================================================================
 * POP ROOM Studio — Nail Salon | SITE CONFIGURATION
 * ============================================================================
 * ข้อมูลจริงของร้านที่ยืนยันแล้ว (Confirmed Owner Data)
 * ช่องทางติดต่ออย่างเป็นทางการ: Phone, Facebook Page / Messenger, Instagram, Lemon8, TikTok
 * (NO LINE / NO WhatsApp)
 * ============================================================================
 */
window.POPROOM_CONFIG = {
  // 1. ข้อมูลติดต่อและลิงก์หลัก (Confirmed Contact & Social Links)
  phoneDisplay: "062-983-2615",
  phoneHref: "tel:+66629832615",
  facebookUrl: "https://www.facebook.com/POPROOMcnx",
  messengerUrl: "https://m.me/POPROOMcnx",
  instagramHandle: "@pop_room219",
  instagramUrl: "https://www.instagram.com/pop_room219/",
  lemon8Label: "POP ROOM Studio",
  lemon8Url: "https://www.lemon8-app.com/discover/pop%20room%20studio%20chiang%20mai",
  tiktokHandle: "@pop_room219",
  tiktokUrl: "https://www.tiktok.com/@pop_room219",
  googleMapsUrl: "https://maps.app.goo.gl/mrtoSmJYkp8KDuG86",
  googleReviewUrl: "https://g.page/r/CYNl-KMQV7G4EAE/review",
  websiteUrl: "https://cnxteejay.github.io/poproom-chiangmai/",

  // 2. เวลาเปิด-ปิด ที่จอดรถ และเงื่อนไขมัดจำ (Hours, Parking & Booking Deposit)
  openingHoursEn: "Mon–Sat 10:00–19:00 (Closed Sunday)",
  openingHoursTh: "เปิด จ.–ส. 10:00–19:00 น. (หยุดวันอาทิตย์)",
  openingHoursSchema: "Mo-Sa 10:00-19:00",
  parkingNoteEn: "Free car parking in front of the salon for 3–5 cars",
  parkingNoteTh: "จอดรถยนต์หน้าร้านได้ฟรี 3–5 คัน",
  bookingDepositThb: 100,

  // 3. ราคาบริการทำเล็บและสปาจริง (Confirmed Complete Price Menu)
  pricesEn: {
    gelHands: "250 – 300 THB",
    gelFeet: "300 – 350 THB",
    colorMixAddon: "+50 THB",
    premiumStrengthening: "100 – 150 THB",
    gelOverlay: "300 – 400 THB",
    nailArt: "From 20 – 120 THB",
    specialGlitter: "300 THB",
    specialFlashCatEyeShimmer: "300 THB",
    specialPearlChrome: "300 THB",
    pvcExtension: "300 – 400 THB",
    gelExtension: "500 – 700 THB",
    gelRemoval: "50 – 150 THB",
    extensionRemoval: "100 – 200 THB",
    handSpa: "299 THB",
    footSpa: "399 THB",
    spaCombo: "599 THB"
  },
  pricesTh: {
    gelHands: "250 – 300 บาท",
    gelFeet: "300 – 350 บาท",
    colorMixAddon: "+50 บาท",
    premiumStrengthening: "100 – 150 บาท",
    gelOverlay: "300 – 400 บาท",
    nailArt: "เริ่มต้น 20 – 120 บาท",
    specialGlitter: "300 บาท",
    specialFlashCatEyeShimmer: "300 บาท",
    specialPearlChrome: "300 บาท",
    pvcExtension: "300 – 400 บาท",
    gelExtension: "500 – 700 บาท",
    gelRemoval: "50 – 150 บาท",
    extensionRemoval: "100 – 200 บาท",
    handSpa: "299 บาท",
    footSpa: "399 บาท",
    spaCombo: "599 บาท"
  },

  // 4. ระบบติดตามผลโฆษณาและสถิติเว็บ (Meta Pixel & GA4 — วาง ID แล้วระบบทำงานอัตโนมัติ)
  tracking: {
    metaPixelId: "",        // ใส่เลข Meta Pixel ID เช่น "123456789012345" เมื่อสร้างใน Events Manager แล้ว
    ga4MeasurementId: "",   // ใส่รหัส GA4 เช่น "G-XXXXXXXXXX" (ไม่บังคับ)
    messengerPrefillTh: "สวัสดีค่ะ สนใจจองคิวทำเล็บ POP ROOM Studio วันที่ ... เวลา ... น. ค่ะ",
    messengerPrefillEn: "Hi POP ROOM Studio! I'd like to book a nail appointment on ... at ..."
  },

  // 5. รูปภาพแกลเลอรี (Real Portfolio Photos are wired directly in index.html #gallery-grid)
  gallery: []
};

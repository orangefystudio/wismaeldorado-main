import type { Language } from "@/contexts/LanguageContext";

export const translations = {
  id: {
    nav: {
      home: "Beranda",
      rooms: "Kamar",
      gallery: "Galeri",
      contact: "Kontak",
      bookNow: "Reservasi",
      bookMobile: "Reservasi Kamar",
    },
    hero: {
      eyebrow: "Waingapu • Sumba Timur",
      title: "Wisma Eldorado Waingapu",
      subtitle:
        "Penginapan dengan 6 kamar ber-AC yang bersih, tenang, dan mudah dijangkau di Kota Waingapu.",
      ctaPrimary: "Pesan Kamar",
      ctaSecondary: "Lihat Kamar",
      checkIn: "Check-In",
      checkOut: "Check-Out",
      roomType: "Tipe Kamar",
      checkAvailability: "Cek Kamar",
      perNightShort: "rb",
    },
    about: {
      eyebrow: "Tentang Wisma",
      title: "Bersih, Tenang, dan Nyaman untuk Istirahat",
      p1: "Terletak di Jl. Matawai Amahu No.23, Kambajawa, Wisma Eldorado menyediakan 6 kamar ber-AC yang rapi dan terawat. Cocok untuk tamu dinas, pekerja lapangan, maupun wisatawan yang berkunjung ke Sumba Timur.",
      p2: "Kami menjaga kebersihan kamar setiap hari dan menyediakan layanan resepsionis 24 jam agar tamu bisa check-in dengan mudah kapan saja.",
      metricRooms: "Kamar Ber-AC",
      metricFrontDesk: "Resepsionis",
      metricPrice: "Per Malam",
      cta: "Lihat Lokasi & Kontak",
      featuredBadge: "Kamar Double",
    },
    roomsShowcase: {
      eyebrow: "Kamar Kami",
      title: "Pilihan Kamar Kami",
      rateLabel: "Tarif per malam",
      detailBtn: "Detail",
      bookBtn: "Pesan Kamar",
      rooms: [
        {
          id: "deluxe",
          name: "Double",
          tagline: "Ranjang Double • Ruang Lebih Lega",
          price: "250.000",
          bed: "1 Ranjang Double",
          capacity: "2 Tamu",
          size: "Nyaman & Rapi",
          description:
            "Kamar ber-AC yang bersih dan sedikit lebih lega untuk beristirahat setelah beraktivitas di Waingapu. Lengkap dengan kamar mandi dalam dan air panas.",
          highlights: [
            "1 tempat tidur Double yang bersih",
            "AC dingin & sirkulasi udara baik",
            "Kamar mandi dalam + air panas",
            "Wi-Fi gratis & TV Kabel",
          ],
        },
        {
          id: "standard",
          name: "Standar",
          tagline: "Praktis & Tenang untuk Istirahat",
          price: "250.000",
          bed: "1 Ranjang Double",
          capacity: "2 Tamu",
          size: "Bersih & Rapi",
          description:
            "Pilihan praktis dan nyaman bagi tamu dinas maupun pelancong. Menawarkan ruangan bersih, suasana tenang, serta fasilitas lengkap.",
          highlights: [
            "1 tempat tidur Double yang nyaman",
            "Meja ringkas & Wi-Fi stabil",
            "Kamar mandi dalam + air panas",
            "Penjaga / resepsionis 24 jam",
          ],
        },
        {
          id: "twin",
          name: "Twin",
          tagline: "2 Ranjang Terpisah untuk Berdua",
          price: "250.000",
          bed: "2 Ranjang Single",
          capacity: "2 Tamu",
          size: "Lega & Terpisah",
          description:
            "Cocok untuk rekan kerja, teman perjalanan, atau keluarga yang membutuhkan dua tempat tidur terpisah dalam satu kamar yang bersih.",
          highlights: [
            "2 tempat tidur Single terpisah",
            "AC dingin & ruangan terawat",
            "Kamar mandi dalam + air panas",
            "Akses dapur bersama & area parkir",
          ],
        },
      ],
    },
    facilities: {
      eyebrow: "Fasilitas",
      title: "Fasilitas untuk Kenyamanan Anda",
      subtitle:
        "Nikmati fasilitas lengkap yang memastikan perjalanan bisnis maupun liburan Anda di Waingapu berjalan lancar dan nyaman.",
      cta: "Lihat Galeri Foto",
      items: [
        {
          title: "AC di Semua Kamar",
          description: "Suhu ruangan sejuk dan terawat sepanjang hari.",
        },
        {
          title: "Kamar Mandi Pribadi",
          description: "Bersih dan dilengkapi water heater air panas.",
        },
        {
          title: "Wi-Fi Cepat Gratis",
          description: "Koneksi stabil untuk kerja remote maupun hiburan.",
        },
        {
          title: "TV Kabel",
          description: "Beragam saluran TV pilihan di setiap kamar.",
        },
        {
          title: "Area Parkir Luas",
          description: "Parkir aman di dalam area properti.",
        },
        {
          title: "Dapur Bersama",
          description: "Fasilitas menyeduh kopi, teh, dan memasak ringan.",
        },
        {
          title: "Resepsionis 24 Jam",
          description: "Tim kami siap membantu check-in kapan saja.",
        },
        {
          title: "Taman Outdoor",
          description: "Sudut asri untuk bersantai di pagi atau sore hari.",
        },
      ],
    },
    location: {
      eyebrow: "Lokasi Strategis",
      title: "Akses Mudah ke Seluruh Penjuru Waingapu",
      subtitle:
        "Jl. Matawai Amahu No.23, Kambajawa, Kec. Kota Waingapu, Kabupaten Sumba Timur, Nusa Tenggara Tim.",
      items: [
        {
          title: "Pusat Bisnis & Kuliner",
          distance: "2 Menit",
          description:
            "Berlokasi strategis di Kambajawa, Kec. Kota Waingapu, dekat pusat pertokoan, perbankan, dan kuliner khas Sumba.",
        },
        {
          title: "Bandara Umbu Mehang Kunda",
          distance: "±10 Menit",
          description:
            "Akses cepat dan lancar dari maupun menuju bandara utama Kabupaten Sumba Timur.",
        },
        {
          title: "Destinasi Wisata Sumba",
          distance: "Akses Mudah",
          description:
            "Titik awal ideal menuju Bukit Wairinding, Pantai Walakiri, dan Kampung Raja Prailiu.",
        },
      ],
    },
    cta: {
      eyebrow: "Reservasi Langsung",
      title: "Siap Menginap di Wisma Eldorado?",
      subtitle:
        "Amankan kamar pilihan Anda sekarang dan nikmati pengalaman menginap yang tenang, bersih, dan hangat di pusat Kota Waingapu.",
      primary: "Pesan Kamar Sekarang",
      secondary: "Lihat Peta Lokasi",
    },
    faq: {
      title: "Pertanyaan yang Sering Diajukan",
      subtitle: "Informasi singkat seputar tarif, lokasi, dan pemesanan kamar di Wisma Eldorado Waingapu.",
      items: [
        {
          q: "Berapa tarif kamar per malam di Wisma Eldorado Waingapu?",
          a: "Tarif kamar mulai dari Rp250.000 per malam untuk tipe Double, Standar, maupun Twin, sudah termasuk AC, kamar mandi dalam berair panas, Wi-Fi gratis, dan TV kabel.",
        },
        {
          q: "Di mana alamat lengkap Wisma Eldorado?",
          a: "Wisma Eldorado berlokasi di Jl. Matawai Amahu No.23, Kambajawa, Kec. Kota Waingapu, Kabupaten Sumba Timur, NTT (±10 menit dari Bandara Umbu Mehang Kunda).",
        },
        {
          q: "Bagaimana cara pesan kamar dan pembayarannya?",
          a: "Anda bisa memesan online melalui halaman Booking yang langsung terhubung ke WhatsApp resepsionis 24 jam. Pembayaran mendukung Tunai, Transfer Bank, dan QRIS.",
        },
        {
          q: "Jam berapa waktu check-in dan check-out?",
          a: "Check-in dimulai pukul 14:00 WITA dan check-out maksimal pukul 12:00 WITA, dengan layanan resepsionis 24 jam.",
        },
      ],
    },
    roomsPage: {
      eyebrow: "Wisma 6 Kamar • Ber-AC",
      title: "Pilihan Kamar Kami",
      subtitle:
        "Kamar yang bersih, tenang, dan nyaman untuk istirahat Anda, lengkap dengan AC, kamar mandi dalam berair panas, Wi-Fi, dan TV kabel.",
      filterAll: "Semua",
      rateLabel: "Tarif per malam",
      bookBtn: "Pesan",
      standardsEyebrow: "Fasilitas Kamar",
      standardsTitle: "Tersedia di Seluruh Kamar",
      features: ["AC", "Kamar Mandi", "Wi-Fi", "TV Kabel", "Air Panas", "Parkir"],
      cards: [
        {
          id: "deluxe",
          name: "Double 1",
          type: "Double",
          bed: "1 Ranjang Double",
          description: "Kamar bersih dan lega dengan satu tempat tidur double.",
        },
        {
          id: "deluxe",
          name: "Double 2",
          type: "Double",
          bed: "1 Ranjang Double",
          description: "Kamar nyaman dengan ranjang double dan fasilitas lengkap.",
        },
        {
          id: "standard",
          name: "Standar 1",
          type: "Standar",
          bed: "1 Ranjang Double",
          description:
            "Kamar rapi dan tenang dengan tempat tidur double untuk istirahat nyaman.",
        },
        {
          id: "standard",
          name: "Standar 2",
          type: "Standar",
          bed: "1 Ranjang Double",
          description: "Kamar tenang dan bersih dengan seluruh fasilitas dasar.",
        },
        {
          id: "twin",
          name: "Twin 1",
          type: "Twin",
          bed: "2 Ranjang Single",
          description:
            "Kamar dengan dua tempat tidur single, cocok untuk teman atau keluarga.",
        },
        {
          id: "twin",
          name: "Twin 2",
          type: "Twin",
          bed: "2 Ranjang Single",
          description: "Ruangan rapi dengan dua tempat tidur terpisah yang nyaman.",
        },
      ],
      standards: [
        {
          title: "Air Conditioning",
          desc: "AC dingin dan terawat di setiap kamar untuk kenyamanan maksimal.",
        },
        {
          title: "Kamar Mandi Pribadi",
          desc: "Kamar mandi dalam bersih dengan water heater air panas.",
        },
        {
          title: "Wi-Fi Gratis",
          desc: "Internet cepat dan stabil di seluruh area penginapan.",
        },
        {
          title: "TV Kabel",
          desc: "Hiburan dengan berbagai channel TV pilihan di setiap kamar.",
        },
      ],
    },
    galleryPage: {
      eyebrow: "Galeri Visual",
      title: "Suasana Wisma Eldorado",
      subtitle:
        "Lihat lebih dekat interior kamar, lobi, serta eksterior penginapan kami di pusat Kota Waingapu.",
      categories: {
        all: "Semua",
        rooms: "Kamar",
        facilities: "Fasilitas",
        exterior: "Eksterior",
      },
      captions: [
        "Tampak Depan Wisma Eldorado Waingapu",
        "Kamar Double Wisma Eldorado",
        "Area Lobi & Resepsionis 24 Jam",
        "Kamar Standar Ber-AC Wisma Eldorado",
        "Kamar Twin Wisma Eldorado",
      ],
    },
    bookingPage: {
      eyebrow: "Reservasi Online",
      title: "Pesan Kamar",
      subtitle:
        "Lengkapi formulir di bawah ini untuk memesan kamar Anda di Wisma Eldorado",
      fullName: "Nama Lengkap *",
      email: "Email *",
      phone: "Nomor Telepon *",
      checkIn: "Tanggal Check-In *",
      checkOut: "Tanggal Check-Out *",
      pickDate: "Pilih tanggal",
      roomType: "Tipe Kamar *",
      pickRoom: "Pilih tipe kamar",
      notes: "Catatan Tambahan",
      notesPlaceholder: "Permintaan khusus atau catatan lainnya...",
      submit: "Pesan Sekarang",
      summaryEyebrow: "Ringkasan",
      summaryTitle: "Detail Reservasi",
      nightsLabel: "Jumlah Malam",
      nightUnit: "malam",
      ratePerNight: "Harga per malam",
      subtotal: "Subtotal",
      total: "Total",
      toastMissing: "Mohon lengkapi semua field yang diperlukan",
      toastDateError: "Tanggal check-out harus setelah tanggal check-in",
      toastSuccess: "Pemesanan berhasil! Kami akan segera menghubungi Anda.",
    },
    contactPage: {
      eyebrow: "Layanan Tamu 24 Jam",
      title: "Hubungi Kami",
      subtitle:
        "Tim kami siap membantu reservasi, informasi ketersediaan kamar, maupun petunjuk arah menuju Wisma Eldorado Waingapu.",
      infoTitle: "Informasi Kontak & Lokasi",
      phoneTitle: "Telepon / WhatsApp",
      emailTitle: "Email",
      addressTitle: "Alamat",
      hoursTitle: "Jam Operasional",
      hoursValue: "Resepsionis 24 Jam • Setiap Hari",
      checkInOutLabel: "Check-In & Check-Out",
      checkInOutValue: "Check-in 14:00 WITA • Check-out 12:00 WITA",
      ratingLabel: "75 ulasan Google",
      chatWhatsapp: "Chat WhatsApp",
      mapEyebrow: "Peta Lokasi",
      mapTitle: "Lokasi Kami di Waingapu",
      openMaps: "Buka Google Maps",
      ctaTitle: "Siap Menginap Bersama Kami?",
      ctaSubtitle:
        "Pesan kamar Anda sekarang dan rasakan kenyamanan Wisma Eldorado di pusat Kota Waingapu.",
      ctaBtn: "Pesan Kamar",
    },
    footer: {
      description:
        "Wisma penginapan yang bersih, tenang, dan strategis di Kota Waingapu. Menyediakan 6 kamar ber-AC dengan fasilitas lengkap untuk tamu dinas maupun wisatawan.",
      navTitle: "Navigasi",
      contactTitle: "Kontak & Alamat",
      links: [
        { label: "Beranda", to: "/" },
        { label: "Pilihan Kamar", to: "/rooms" },
        { label: "Galeri Foto", to: "/gallery" },
        { label: "Reservasi Online", to: "/booking" },
        { label: "Kontak & Lokasi", to: "/contact" },
      ],
      policy: "Check-in 14:00 WITA • Check-out 12:00 WITA",
    },
    notFound: {
      title: "Halaman Tidak Ditemukan",
      subtitle:
        "Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.",
      backHome: "Kembali ke Beranda",
      viewRooms: "Lihat Kamar",
    },
  },
  en: {
    nav: {
      home: "Home",
      rooms: "Rooms",
      gallery: "Gallery",
      contact: "Contact",
      bookNow: "Book Now",
      bookMobile: "Book a Room",
    },
    hero: {
      eyebrow: "Waingapu • East Sumba",
      title: "Wisma Eldorado Waingapu",
      subtitle:
        "A clean, quiet 6-room guesthouse with air conditioning and convenient access in Kota Waingapu.",
      ctaPrimary: "Book a Room",
      ctaSecondary: "View Rooms",
      checkIn: "Check-In",
      checkOut: "Check-Out",
      roomType: "Room Type",
      checkAvailability: "Check Rooms",
      perNightShort: "k",
    },
    about: {
      eyebrow: "About Us",
      title: "Clean, Quiet, and Comfortable Stay",
      p1: "Located at Jl. Matawai Amahu No.23, Kambajawa, Wisma Eldorado offers 6 tidy, air-conditioned rooms—a practical and restful base for business guests and travelers visiting East Sumba.",
      p2: "Rooms are cleaned daily and our 24-hour front desk is ready to assist whenever you arrive.",
      metricRooms: "AC Rooms",
      metricFrontDesk: "Front Desk",
      metricPrice: "Per Night",
      cta: "Location & Contact",
      featuredBadge: "Double Room",
    },
    roomsShowcase: {
      eyebrow: "Our Rooms",
      title: "Our Rooms",
      rateLabel: "Rate per night",
      detailBtn: "Details",
      bookBtn: "Book Room",
      rooms: [
        {
          id: "deluxe",
          name: "Double",
          tagline: "Double Bed • Extra Breathing Room",
          price: "250.000",
          bed: "1 Double Bed",
          capacity: "2 Guests",
          size: "Clean & Tidy",
          description:
            "A clean, slightly roomier air-conditioned room to rest after a day in Waingapu. Equipped with a private bathroom and hot water.",
          highlights: [
            "1 clean Double bed",
            "Cool AC & good airflow",
            "Private bathroom + hot water",
            "Free Wi-Fi & Cable TV",
          ],
        },
        {
          id: "standard",
          name: "Standard",
          tagline: "Practical & Quiet for Rest",
          price: "250.000",
          bed: "1 Double Bed",
          capacity: "2 Guests",
          size: "Clean & Tidy",
          description:
            "A simple, comfortable choice for work trips and solo travelers. Offers a spotless room, quiet atmosphere, and all essential facilities.",
          highlights: [
            "1 comfortable Double bed",
            "Compact desk & reliable Wi-Fi",
            "Private bathroom + hot water",
            "24-hour front desk service",
          ],
        },
        {
          id: "twin",
          name: "Twin",
          tagline: "Two Separate Beds for Two",
          price: "250.000",
          bed: "2 Single Beds",
          capacity: "2 Guests",
          size: "Two Single Beds",
          description:
            "Ideal for colleagues, travel buddies, or family members who prefer two separate beds in a clean, cozy room.",
          highlights: [
            "2 separate Single beds",
            "Cool AC & well-kept room",
            "Private bathroom + hot water",
            "Shared kitchen & parking access",
          ],
        },
      ],
    },
    facilities: {
      eyebrow: "Amenities",
      title: "Amenities for Your Comfort",
      subtitle:
        "Enjoy complete facilities that make both business trips and island getaways in Waingapu effortless and comfortable.",
      cta: "View Photo Gallery",
      items: [
        {
          title: "AC in Every Room",
          description: "Cool, well-maintained room temperature all day.",
        },
        {
          title: "Private Bathroom",
          description: "Spotless en-suite bathroom with hot water shower.",
        },
        {
          title: "Free High-Speed Wi-Fi",
          description: "Reliable connection for remote work and streaming.",
        },
        {
          title: "Cable TV",
          description: "Curated entertainment channels in every room.",
        },
        {
          title: "Spacious Parking",
          description: "Safe, convenient on-site parking area.",
        },
        {
          title: "Shared Kitchen",
          description: "Facilities for coffee, tea, and light cooking.",
        },
        {
          title: "24-Hour Front Desk",
          description: "Our friendly team is ready to assist anytime.",
        },
        {
          title: "Outdoor Garden",
          description: "A serene green corner to relax morning or evening.",
        },
      ],
    },
    location: {
      eyebrow: "Prime Location",
      title: "Effortless Access Across Waingapu",
      subtitle:
        "Jl. Matawai Amahu No.23, Kambajawa, Kec. Kota Waingapu, Kabupaten Sumba Timur, Nusa Tenggara Tim.",
      items: [
        {
          title: "Business & Dining Hub",
          distance: "2 Mins",
          description:
            "Strategically situated in Kambajawa, central Waingapu, close to shops, banks, and local Sumba dining.",
        },
        {
          title: "Umbu Mehang Kunda Airport",
          distance: "±10 Mins",
          description:
            "Quick, smooth transfers to and from East Sumba's main airport.",
        },
        {
          title: "Sumba Landmarks",
          distance: "Easy Access",
          description:
            "An ideal base for visiting Wairinding Hills, Walakiri Beach, and Prailiu Village.",
        },
      ],
    },
    cta: {
      eyebrow: "Direct Reservation",
      title: "Ready to Stay at Wisma Eldorado?",
      subtitle:
        "Reserve your preferred room now and experience a calm, spotless, and welcoming stay in central Waingapu.",
      primary: "Book Your Room Now",
      secondary: "View Location Map",
    },
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "Quick answers about room rates, location, and booking at Wisma Eldorado Waingapu.",
      items: [
        {
          q: "How much is a room per night at Wisma Eldorado Waingapu?",
          a: "Room rates start at Rp250,000 per night for Double, Standard, and Twin rooms, including AC, private hot-water bathroom, free Wi-Fi, and cable TV.",
        },
        {
          q: "Where is Wisma Eldorado located?",
          a: "We are located at Jl. Matawai Amahu No.23, Kambajawa, Kota Waingapu, East Sumba, NTT (±10 minutes from Umbu Mehang Kunda Airport).",
        },
        {
          q: "How do I book a room and what payment methods are accepted?",
          a: "You can book online via our Booking page, which connects directly to our 24-hour WhatsApp reception. We accept Cash, Bank Transfer, and QRIS.",
        },
        {
          q: "What are the check-in and check-out times?",
          a: "Check-in starts at 14:00 WITA and check-out is until 12:00 WITA, with 24-hour front desk support.",
        },
      ],
    },
    roomsPage: {
      eyebrow: "6-Room Guesthouse • AC",
      title: "Our Rooms",
      subtitle:
        "Clean, quiet, and comfortable rooms for your rest, complete with AC, private hot-water bathroom, Wi-Fi, and cable TV.",
      filterAll: "All",
      rateLabel: "Rate per night",
      bookBtn: "Book",
      standardsEyebrow: "Room Facilities",
      standardsTitle: "Included in Every Room",
      features: ["AC", "Bathroom", "Wi-Fi", "Cable TV", "Hot Water", "Parking"],
      cards: [
        {
          id: "deluxe",
          name: "Double 1",
          type: "Double",
          bed: "1 Double Bed",
          description: "Clean, slightly roomier room featuring one double bed.",
        },
        {
          id: "deluxe",
          name: "Double 2",
          type: "Double",
          bed: "1 Double Bed",
          description: "Comfortable room with a double bed and complete essentials.",
        },
        {
          id: "standard",
          name: "Standard 1",
          type: "Standard",
          bed: "1 Double Bed",
          description: "Tidy, quiet double-bed room tailored for restful sleep.",
        },
        {
          id: "standard",
          name: "Standard 2",
          type: "Standard",
          bed: "1 Double Bed",
          description: "Quiet, spotless room equipped with all essential amenities.",
        },
        {
          id: "twin",
          name: "Twin 1",
          type: "Twin",
          bed: "2 Single Beds",
          description: "Room with two single beds, ideal for friends or family.",
        },
        {
          id: "twin",
          name: "Twin 2",
          type: "Twin",
          bed: "2 Single Beds",
          description: "Tidy room with two separate comfortable single beds.",
        },
      ],
      standards: [
        {
          title: "Air Conditioning",
          desc: "Cool, well-serviced AC in every room for maximum comfort.",
        },
        {
          title: "Private Bathroom",
          desc: "Clean en-suite bathroom equipped with hot water heater.",
        },
        {
          title: "Free Wi-Fi",
          desc: "Fast and stable internet across the entire property.",
        },
        {
          title: "Cable TV",
          desc: "In-room entertainment with a wide selection of channels.",
        },
      ],
    },
    galleryPage: {
      eyebrow: "Visual Gallery",
      title: "Inside Wisma Eldorado",
      subtitle:
        "Take a closer look at our rooms, lobby, and exterior in the heart of Waingapu.",
      categories: {
        all: "All",
        rooms: "Rooms",
        facilities: "Facilities",
        exterior: "Exterior",
      },
      captions: [
        "Wisma Eldorado Front Exterior, Waingapu",
        "Double Bed Room at Wisma Eldorado",
        "24-Hour Lobby & Reception Area",
        "Air-Conditioned Standard Room",
        "Twin Bed Room at Wisma Eldorado",
      ],
    },
    bookingPage: {
      eyebrow: "Online Reservation",
      title: "Book a Room",
      subtitle:
        "Complete the form below to reserve your stay at Wisma Eldorado",
      fullName: "Full Name *",
      email: "Email *",
      phone: "Phone Number *",
      checkIn: "Check-In Date *",
      checkOut: "Check-Out Date *",
      pickDate: "Select date",
      roomType: "Room Type *",
      pickRoom: "Select room type",
      notes: "Additional Notes",
      notesPlaceholder: "Special requests or arrival time...",
      submit: "Confirm Reservation",
      summaryEyebrow: "Summary",
      summaryTitle: "Reservation Details",
      nightsLabel: "Nights",
      nightUnit: "night(s)",
      ratePerNight: "Rate per night",
      subtotal: "Subtotal",
      total: "Total",
      toastMissing: "Please complete all required fields",
      toastDateError: "Check-out date must be after check-in date",
      toastSuccess: "Reservation submitted! We will contact you shortly.",
    },
    contactPage: {
      eyebrow: "24/7 Guest Service",
      title: "Contact Us",
      subtitle:
        "Our team is ready to assist with reservations, room availability, and directions to Wisma Eldorado Waingapu.",
      infoTitle: "Contact & Location Info",
      phoneTitle: "Phone / WhatsApp",
      emailTitle: "Email",
      addressTitle: "Address",
      hoursTitle: "Operating Hours",
      hoursValue: "24-Hour Front Desk • Every Day",
      checkInOutLabel: "Check-In & Check-Out",
      checkInOutValue: "Check-in 14:00 WITA • Check-out 12:00 WITA",
      ratingLabel: "75 Google reviews",
      chatWhatsapp: "Chat on WhatsApp",
      mapEyebrow: "Location Map",
      mapTitle: "Find Us in Waingapu",
      openMaps: "Open Google Maps",
      ctaTitle: "Ready to Stay With Us?",
      ctaSubtitle:
        "Book your room now and enjoy the comfort of Wisma Eldorado in central Waingapu.",
      ctaBtn: "Book a Room",
    },
    footer: {
      description:
        "A clean, quiet, and centrally located guesthouse in Waingapu. Offering 6 air-conditioned rooms with essential comforts for work trips and travelers.",
      navTitle: "Navigation",
      contactTitle: "Contact & Address",
      links: [
        { label: "Home", to: "/" },
        { label: "Rooms", to: "/rooms" },
        { label: "Gallery", to: "/gallery" },
        { label: "Online Booking", to: "/booking" },
        { label: "Contact & Location", to: "/contact" },
      ],
      policy: "Check-in 14:00 WITA • Check-out 12:00 WITA",
    },
    notFound: {
      title: "Page Not Found",
      subtitle:
        "Sorry, the page you are looking for does not exist or has been moved.",
      backHome: "Back to Home",
      viewRooms: "View Rooms",
    },
  },
} as const;

export const getTranslations = (lang: Language) => translations[lang];

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const categories = ['Infrastruktur jalan', 'Kebersihan lingkungan', 'Penerangan jalan', 'Fasilitas umum', 'Pelayanan publik', 'Lainnya']
const draftKey = 'laporin:complaint-draft'
const form = ref({ category: '', location: '', description: '' })
const image = ref(null)
const imageUrl = ref('')
const errors = ref({})
const notice = ref('')
const trackingNumber = ref('')
const trackingMessage = ref('')
const menuOpen = ref(false)
const hasDraft = computed(() => Boolean(form.value.category || form.value.location || form.value.description || image.value))

try {
  const saved = sessionStorage.getItem(draftKey)
  if (saved) form.value = { ...form.value, ...JSON.parse(saved) }
} catch { /* Aba privat atau storage tidak tersedia; form tetap dapat digunakan. */ }

watch(form, (value) => {
  try { sessionStorage.setItem(draftKey, JSON.stringify(value)) } catch { /* Draft tetap berada di memori halaman. */ }
}, { deep: true })

function onImageChange(event) {
  const file = event.target.files?.[0]
  if (imageUrl.value) URL.revokeObjectURL(imageUrl.value)
  image.value = file || null
  imageUrl.value = file ? URL.createObjectURL(file) : ''
}

function validate() {
  errors.value = {
    category: form.value.category ? '' : 'Pilih kategori pengaduan.',
    location: form.value.location.trim() ? '' : 'Isi lokasi kejadian.',
    description: form.value.description.trim() ? '' : 'Ceritakan masalah yang ingin dilaporkan.',
  }
  return !Object.values(errors.value).some(Boolean)
}

function submitComplaint() {
  notice.value = ''
  if (!validate()) {
    document.querySelector('.field-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    return
  }
  if (image.value && image.value.size > 5 * 1024 * 1024) {
    notice.value = 'Ukuran gambar maksimal 5 MB.'
    return
  }
  if (!auth.isAuthenticated) {
    notice.value = 'Draft tersimpan di sesi browser ini. Fitur login belum tersedia di branch ini; silakan lanjutkan setelah halaman autentikasi terintegrasi.'
    return
  }
  notice.value = 'Draft siap ditinjau. Endpoint pengiriman pengaduan belum tersedia.'
}

function trackComplaint() {
  trackingMessage.value = trackingNumber.value.trim()
    ? 'Pengecekan status belum tersedia karena endpoint pelacakan belum terintegrasi.'
    : 'Masukkan nomor referensi pengaduan.'
}

onBeforeUnmount(() => { if (imageUrl.value) URL.revokeObjectURL(imageUrl.value) })
</script>

<template>
  <div class="site-shell">
    <header class="topbar">
      <a class="brand" href="#home" aria-label="Laporin, ke beranda"><span class="brand-symbol">L</span><span>Laporin<span class="brand-period">.</span></span></a>
      <button class="menu-toggle" type="button" :aria-expanded="menuOpen" aria-label="Buka navigasi" @click="menuOpen = !menuOpen">{{ menuOpen ? 'Tutup' : 'Menu' }} <span aria-hidden="true">{{ menuOpen ? '−' : '+' }}</span></button>
      <nav class="navigation" :class="{ 'navigation-open': menuOpen }" aria-label="Navigasi utama">
        <a href="#home" @click="menuOpen = false">Beranda</a><a href="#panduan" @click="menuOpen = false">Panduan Pengaduan</a><a href="#cek-status" @click="menuOpen = false">Cek Status</a>
        <a class="nav-login" href="/login" @click="menuOpen = false">{{ auth.isAuthenticated ? auth.user?.name || 'Akun saya' : 'Masuk / Daftar' }} <span aria-hidden="true">↗</span></a>
      </nav>
    </header>

    <main id="home">
      <section class="hero content-width">
        <div class="hero-copy"><p class="kicker"><span></span> Ruang aspirasi warga</p><h1>Suara Anda,<br /><em>bagian dari</em><br />perubahan<span class="hero-dot">.</span></h1><p class="hero-description">Temukan cara yang lebih mudah untuk menyampaikan permasalahan dan aspirasi di lingkungan Anda.</p><a class="text-link" href="#form-pengaduan">Mulai sampaikan <span aria-hidden="true">↓</span></a></div>
        <aside class="hero-note"><span class="note-index">01 / BERSAMA</span><p>Lingkungan yang lebih baik dimulai dari <strong>kepedulian kita.</strong></p><div class="note-rule"></div><span class="note-caption">Satu laporan dapat membawa perubahan nyata.</span></aside>
        <div class="hero-meta"><span>PLATFORM PENGADUAN PUBLIK</span><span>UNTUK LINGKUNGAN YANG LEBIH BAIK</span></div>
      </section>

      <section id="form-pengaduan" class="report-section">
        <div class="content-width report-grid">
          <div class="report-intro"><p class="kicker"><span></span> Sampaikan aspirasi</p><h2>Apa yang ingin<br />Anda <em>laporkan?</em></h2><p class="body-copy">Ceritakan permasalahan di sekitar Anda. Laporan yang jelas membantu kami memahami dan menindaklanjuti dengan tepat.</p>
            <div class="guidance"><span class="guidance-number">01</span><p><strong>Jelaskan dengan spesifik</strong><br />Sebutkan lokasi dan detail kejadian.</p></div>
            <div class="guidance"><span class="guidance-number">02</span><p><strong>Jaga informasi pribadi</strong><br />Hindari menulis data sensitif di deskripsi.</p></div>
            <p class="privacy-note"><span aria-hidden="true">◈</span> Informasi laporan ditangani dengan bertanggung jawab.</p>
          </div>
          <form class="complaint-form" novalidate @submit.prevent="submitComplaint">
            <div class="form-heading"><span>FORMULIR PENGADUAN</span><span><i></i> Draft Anda</span></div>
            <div class="field"><label for="category">Kategori pengaduan <b>*</b></label><select id="category" v-model="form.category" :aria-invalid="Boolean(errors.category)"><option value="" disabled>Pilih kategori yang sesuai</option><option v-for="category in categories" :key="category">{{ category }}</option></select><small v-if="errors.category" class="field-error">{{ errors.category }}</small></div>
            <div class="field"><label for="location">Lokasi kejadian <b>*</b></label><input id="location" v-model="form.location" type="text" placeholder="Contoh: Jl. Melati No. 12, Kelurahan Sukamaju" :aria-invalid="Boolean(errors.location)" /><small v-if="errors.location" class="field-error">{{ errors.location }}</small></div>
            <div class="field"><label for="description">Ceritakan pengaduan <b>*</b></label><textarea id="description" v-model="form.description" rows="4" placeholder="Jelaskan apa yang terjadi, sejak kapan, dan dampaknya bagi lingkungan…" :aria-invalid="Boolean(errors.description)"></textarea><div class="field-foot"><small v-if="errors.description" class="field-error">{{ errors.description }}</small><small v-else>Minimal satu kalimat agar laporan mudah dipahami.</small><span>{{ form.description.length }}/1000</span></div></div>
            <div class="field"><label for="evidence">Foto pendukung <span class="optional">Opsional</span></label><label class="upload-control" for="evidence"><span class="upload-icon" aria-hidden="true">＋</span><span><strong>{{ image?.name || 'Tambahkan foto pendukung' }}</strong><small>JPG atau PNG, maksimal 5 MB</small></span><span class="upload-action">Pilih foto</span></label><input id="evidence" class="visually-hidden" type="file" accept="image/jpeg,image/png" @change="onImageChange" /><img v-if="imageUrl" class="image-preview" :src="imageUrl" alt="Pratinjau foto pendukung" /></div>
            <p v-if="notice" class="notice" role="status">{{ notice }}</p>
            <button class="submit-button" type="submit">Masuk untuk Mengirim Pengaduan <span aria-hidden="true">↗</span></button>
            <p class="form-footnote">Anda dapat meninjau laporan sebelum dikirim.</p>
          </form>
        </div>
      </section>

      <section id="panduan" class="steps-section content-width"><div class="section-heading"><div><p class="kicker"><span></span> Proses yang sederhana</p><h2>Dari suara menjadi <em>aksi.</em></h2></div><p class="body-copy">Tiga langkah sederhana untuk membuat lingkungan sekitar lebih baik.</p></div><div class="steps-grid"><article><span class="step-no">01</span><div><h3>Sampaikan</h3><p>Isi detail pengaduan dengan informasi yang jelas.</p></div><span class="step-arrow">↘</span></article><article><span class="step-no">02</span><div><h3>Kirim</h3><p>Masuk dan tinjau laporan Anda sebelum dikirim.</p></div><span class="step-arrow">↘</span></article><article><span class="step-no">03</span><div><h3>Pantau</h3><p>Lihat perkembangan tindak lanjut laporan Anda.</p></div><span class="step-arrow">↘</span></article></div></section>

      <section id="cek-status" class="tracking-section"><div class="content-width tracking-grid"><div><p class="kicker"><span></span> Tetap terhubung</p><h2>Sudah membuat<br /><em>laporan?</em></h2><p class="body-copy">Pantau perkembangan pengaduan Anda secara transparan.</p></div><form class="tracking-form" @submit.prevent="trackComplaint"><label for="tracking-number">Nomor referensi pengaduan</label><div class="tracking-input"><input id="tracking-number" v-model="trackingNumber" type="text" placeholder="Contoh: LPG-2025-00128" /><button type="submit" aria-label="Cari status pengaduan">Cari <span aria-hidden="true">↗</span></button></div><p v-if="trackingMessage" class="tracking-message" role="status">{{ trackingMessage }}</p><p v-else class="tracking-hint">Nomor referensi tersedia setelah laporan berhasil dikirim.</p></form></div></section>
    </main>

    <footer class="footer"><div class="content-width footer-main"><div><a class="brand footer-brand" href="#home"><span class="brand-symbol">L</span><span>Laporin<span class="brand-period">.</span></span></a><p class="footer-tagline">Suara warga, perubahan bersama.</p></div><div class="footer-contact"><span class="footer-label">BUTUH BANTUAN?</span><a href="mailto:bantuan@laporin.id">bantuan@laporin.id</a><span>Senin–Jumat, 08.00–16.00 WIB</span></div><div class="footer-links"><span class="footer-label">INFORMASI</span><a href="#privasi">Kebijakan Privasi</a><a href="#ketentuan">Syarat dan Ketentuan</a><a href="#panduan">Panduan Pengaduan</a></div></div><div class="content-width footer-bottom"><span>© 2025 Laporin. Untuk lingkungan yang lebih baik.</span><span>LAYANAN UNTUK SEMUA</span></div></footer>
  </div>
</template>

/**
 * DocuForge PDF Generator
 * Generate high-quality PDF from CV and Absen preview
 * Using jsPDF + html2canvas
 */

// ═══════════════════════════════════════════════════
// CV PDF GENERATOR
// ═══════════════════════════════════════════════════

async function generateCVPDF() {
  try {
    // Show loading
    showLoadingModal('Membuat PDF...', 'Mohon tunggu, kami sedang membuat CV Anda dalam format PDF berkualitas tinggi.');

    // Get CV preview element
    const cvElement = document.getElementById('cv-paper');
    if (!cvElement) {
      throw new Error('Preview CV tidak ditemukan');
    }

    // Temporarily hide watermark
    const watermark = cvElement.querySelector('.cv-watermark');
    const hadWatermark = watermark && watermark.style.display !== 'none';
    if (watermark) watermark.style.display = 'none';

    // Capture as canvas with high quality
    const canvas = await html2canvas(cvElement, {
      scale: 2, // High resolution
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: 794, // A4 width in pixels at 96 DPI
      height: 1123 // A4 height
    });

    // Restore watermark if it was there
    if (hadWatermark && watermark) watermark.style.display = '';

    // Convert to PDF
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true
    });

    // Add image to PDF
    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297); // A4 size in mm

    // Get user name for filename
    const userName = document.getElementById('nama')?.value || 'CV';
    const fileName = `${userName.replace(/\s+/g, '_')}_CV_DocuForge.pdf`;

    // Save PDF
    pdf.save(fileName);

    // Close loading
    closeLoadingModal();

    // Show success message
    showSuccessModal('PDF Berhasil Dibuat!', `CV Anda telah didownload sebagai "${fileName}". File siap dikirim ke HRD!`);

  } catch (error) {
    closeLoadingModal();
    console.error('Error generating CV PDF:', error);
    alert('Terjadi kesalahan saat membuat PDF. Silakan coba lagi atau hubungi support.');
  }
}

// ═══════════════════════════════════════════════════
// ABSEN PDF GENERATOR
// ═══════════════════════════════════════════════════

async function generateAbsenPDF() {
  try {
    // Show loading
    showLoadingModal('Membuat PDF...', 'Mohon tunggu, kami sedang membuat absensi Anda dalam format PDF.');

    // Get absen preview element
    const absenElement = document.getElementById('absen-paper');
    if (!absenElement) {
      throw new Error('Preview absensi tidak ditemukan');
    }

    // Temporarily hide watermark
    const watermark = absenElement.querySelector('.absen-watermark');
    const hadWatermark = watermark && watermark.style.display !== 'none';
    if (watermark) watermark.style.display = 'none';

    // Capture as canvas
    const canvas = await html2canvas(absenElement, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: 794,
      height: 1123
    });

    // Restore watermark
    if (hadWatermark && watermark) watermark.style.display = '';

    // Convert to PDF
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true
    });

    // Add image
    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);

    // Get company name for filename
    const companyName = document.getElementById('company-name')?.value || 'Absensi';
    const period = document.getElementById('period')?.value || 'Periode';
    const fileName = `${companyName.replace(/\s+/g, '_')}_Absensi_${period.replace(/\s+/g, '_')}.pdf`;

    // Save PDF
    pdf.save(fileName);

    // Close loading
    closeLoadingModal();

    // Show success
    showSuccessModal('PDF Berhasil Dibuat!', `Absensi Anda telah didownload sebagai "${fileName}".`);

  } catch (error) {
    closeLoadingModal();
    console.error('Error generating Absen PDF:', error);
    alert('Terjadi kesalahan saat membuat PDF. Silakan coba lagi.');
  }
}

// ═══════════════════════════════════════════════════
// MODAL UTILITIES
// ═══════════════════════════════════════════════════

function showLoadingModal(title, message) {
  // Create modal if doesn't exist
  let modal = document.getElementById('loading-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'loading-modal';
    modal.style.cssText = `
      position: fixed;
      inset: 0;
      background: rgba(15,14,12,0.7);
      backdrop-filter: blur(4px);
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
    `;
    modal.innerHTML = `
      <div style="background:#f5f2eb;border-radius:20px;padding:2.5rem;max-width:400px;width:90%;text-align:center;box-shadow:0 32px 80px rgba(0,0,0,0.3);">
        <div style="font-size:3rem;margin-bottom:1rem;">⏳</div>
        <div id="loading-title" style="font-family:'Syne',sans-serif;font-size:1.4rem;font-weight:800;margin-bottom:0.5rem;"></div>
        <div id="loading-message" style="font-size:0.9rem;opacity:0.6;line-height:1.7;"></div>
        <div style="margin-top:1.5rem;">
          <div style="width:100%;height:4px;background:#ede9df;border-radius:2px;overflow:hidden;">
            <div style="height:100%;background:#1a6b5e;border-radius:2px;width:0%;animation:progress 2s ease-in-out infinite;"></div>
          </div>
        </div>
      </div>
      <style>
        @keyframes progress {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 100%; }
        }
      </style>
    `;
    document.body.appendChild(modal);
  }

  document.getElementById('loading-title').textContent = title;
  document.getElementById('loading-message').textContent = message;
  modal.style.display = 'flex';
}

function closeLoadingModal() {
  const modal = document.getElementById('loading-modal');
  if (modal) modal.style.display = 'none';
}

function showSuccessModal(title, message) {
  // Create success modal
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(15,14,12,0.6);
    backdrop-filter: blur(4px);
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
  `;
  modal.innerHTML = `
    <div style="background:#f5f2eb;border-radius:20px;padding:2.5rem;max-width:400px;width:90%;text-align:center;box-shadow:0 32px 80px rgba(0,0,0,0.3);">
      <div style="font-size:3.5rem;margin-bottom:1rem;">✅</div>
      <div style="font-family:'Syne',sans-serif;font-size:1.4rem;font-weight:800;margin-bottom:0.5rem;">${title}</div>
      <div style="font-size:0.9rem;opacity:0.6;line-height:1.7;margin-bottom:1.5rem;">${message}</div>
      <button onclick="this.closest('div[style*=fixed]').remove()" style="width:100%;padding:14px;background:#1a6b5e;color:#fff;font-family:'Syne',sans-serif;font-weight:700;font-size:0.95rem;border:none;border-radius:10px;cursor:pointer;">
        Tutup
      </button>
    </div>
  `;
  document.body.appendChild(modal);

  // Auto close after 5 seconds
  setTimeout(() => {
    if (document.body.contains(modal)) modal.remove();
  }, 5000);
}

// ═══════════════════════════════════════════════════
// EXPORT
// ═══════════════════════════════════════════════════

window.DocuForgePDF = {
  generateCV: generateCVPDF,
  generateAbsen: generateAbsenPDF
};

console.log('✅ DocuForge PDF Generator loaded successfully!');

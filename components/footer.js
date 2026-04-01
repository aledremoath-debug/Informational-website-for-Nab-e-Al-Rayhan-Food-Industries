/**
 * Footer Component
 * مكون الـ Footer القابل لإعادة الاستخدام
 * يدعم ثلاثة ثيمات: default, agha, dream
 */

function createFooter(options = {}) {
    // Unified footer for all pages - Green Theme
    const footerHTML = `
    <!-- Footer Component -->
    <footer style="background: linear-gradient(135deg, #0f1a0e 0%, #1a2f17 100%); color: white; border-top: 1px solid rgba(255, 255, 255, 0.05);">
        <div class="footer-section">
            <h3 style="color: var(--primary-gold);">نبع الريحان</h3>
            <p>نعمل بشغف لنقدم لكم الأفضل في عالم الغذاء.</p>
        </div>
        <div class="footer-section">
            <h3>روابط سريعة</h3>
            <ul class="footer-links">
                <li><a href="index.html">الرئيسية</a></li>
                <li><a href="about.html">من نحن</a></li>
                <li><a href="contact.html">اتصل بنا</a></li>
            </ul>
        </div>
        <div class="footer-section">
            <h3>تواصل معنا</h3>
            <p style="direction: ltr; text-align: right;"><i class="fas fa-phone"></i> +967 737410147</p>
            <p><i class="fas fa-envelope"></i> info@gmail.com
        </div>
    </footer>
    `;

    return footerHTML;
}

// Render footer to container
function renderFooter(containerId, options) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = createFooter(options);
    }
}

// Export for module usage (optional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { createFooter, renderFooter };
}

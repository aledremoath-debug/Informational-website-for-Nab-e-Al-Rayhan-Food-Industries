/**
 * WhatsApp Button Component
 * مكون زر WhatsApp العائم
 */

function createWhatsAppButton(options = {}) {
    const {
        phoneNumber = '967737410147',
        message = ''
    } = options;

    // Build WhatsApp URL
    let whatsappUrl = `https://wa.me/${phoneNumber}`;
    if (message) {
        whatsappUrl += `?text=${encodeURIComponent(message)}`;
    }

    // WhatsApp Button HTML
    const buttonHTML = `
    <!-- WhatsApp Button Component -->
    <a href="${whatsappUrl}" class="whatsapp-float" target="_blank" rel="noopener noreferrer">
        <i class="fab fa-whatsapp"></i>
    </a>
    `;

    return buttonHTML;
}

// Render WhatsApp button to container
function renderWhatsAppButton(containerId, options) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = createWhatsAppButton(options);
    }
}

// Export for module usage (optional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { createWhatsAppButton, renderWhatsAppButton };
}

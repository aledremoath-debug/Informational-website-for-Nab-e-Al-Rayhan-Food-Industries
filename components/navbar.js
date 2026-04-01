/**
 * Navbar Component
 * مكون شريط التنقل القابل لإعادة الاستخدام
 * يدعم ثلاثة ثيمات: default, agha, dream
 */

function createNavbar(options = {}) {
    const {
        currentPage = 'index',
        theme = 'default' // 'default' | 'agha' | 'dream'
    } = options;

    // Theme configurations
    const themes = {
        default: {
            navbarStyle: '',
            activeColor: 'var(--nav-active-color)',
            btnClass: 'btn btn-primary',
            btnStyle: ''
        },
        agha: {
            navbarStyle: '',
            activeColor: 'var(--agha-orange)',
            btnClass: 'btn btn-primary',
            btnStyle: ''
        },
        dream: {
            navbarStyle: '',
            scrolledStyle: 'background: linear-gradient(135deg, #2a0a0a 0%, #4a1515 100%); border-bottom: 2px solid var(--dream-red);',
            activeColor: 'var(--dream-red)',
            btnClass: 'btn',
            btnStyle: 'background: var(--dream-red); color: white;'
        }
    };

    const currentTheme = themes[theme] || themes.default;

    // Navigation links with page identifiers
    const navLinks = [
        { id: 'index', href: 'index.html', text: 'الرئيسية' },
        { id: 'brands', href: 'products.html', text: 'منتجاتنا' },
        { id: 'about', href: 'about.html', text: 'من نحن' },
        { id: 'contact', href: 'contact.html', text: 'تواصل معنا' }
    ];

    // Build navigation links HTML
    const linksHTML = navLinks.map(link => {
        const isActive = link.id === currentPage;
        const style = isActive ? `style="color: ${currentTheme.activeColor};"` : '';
        return `<li><a href="${link.href}" ${style}>${link.text}</a></li>`;
    }).join('\n            ');

    // Build navbar HTML
    const navbarHTML = `
    <!-- Navbar Component -->
    <nav class="navbar" ${currentTheme.navbarStyle ? `style="${currentTheme.navbarStyle}"` : ''}>
        <div class="nav-logo">
            <img src="images/logo.png" alt="نبع الريحان" style="border-radius: 50%;">
        </div>
        
        <ul class="nav-links">
            ${linksHTML}
        </ul>

        <div class="nav-actions">
        </div>
    </nav>
    `;

    return navbarHTML;
}

// Render navbar to container
function renderNavbar(containerId, options) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = createNavbar(options);
    }
}

// Export for module usage (optional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { createNavbar, renderNavbar };
}

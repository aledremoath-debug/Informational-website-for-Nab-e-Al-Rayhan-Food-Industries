const productData = {
    'ketchup-small': {
        title: 'كتشب دريم - صغير',
        description: 'الحجم المثالي للاستخدام اليومي. عبوة عملية سهلة الإغلاق، مثالية للوجبات السريعة والسندويشات. نكهة طماطم غنية بقوام مثالي.',
        size: '340 جرام',
        image: 'images/dream_ketchup.png',
        type: 'ketchup'
    },
    'ketchup-medium': {
        title: 'كتشب دريم - وسط',
        description: 'الحجم المناسب للعائلة الصغيرة. يكفي لعدة وجبات مع الحفاظ على الطزاجة. اختيار ممتاز للاستخدام المنزلي اليومي.',
        size: '560 جرام',
        image: 'images/dream_ketchup.png',
        type: 'ketchup'
    },
    'ketchup-large': {
        title: 'كتشب دريم - كبير',
        description: 'الحجم الاقتصادي للعائلات الكبيرة والمطاعم. أفضل قيمة مقابل السعر مع نفس الجودة الفاخرة.',
        size: '1 كجم',
        image: 'images/dream_ketchup.png',
        type: 'ketchup'
    },
    'hotsauce-small': {
        title: 'شطة دريم - صغير',
        description: 'لمحبي النكهة الحارة المعتدلة. حرارة متوازنة تضيف نكهة مميزة دون أن تطغى على طعم الطعام.',
        size: '130 جرام',
        image: 'images/dream_hotsauce.png',
        type: 'hotsauce'
    },
    'hotsauce-medium': {
        title: 'شطة دريم - وسط',
        description: 'التوازن المثالي بين الحرارة والنكهة. مصنوعة من أجود أنواع الفلفل الحار مع خلطة توابل سرية.',
        size: '280 جرام',
        image: 'images/dream_hotsauce.png',
        type: 'hotsauce'
    },
    'hotsauce-large': {
        title: 'شطة دريم - كبير',
        description: 'للعشاق الحقيقيين للطعم الحار. كمية وفيرة لمحبي الإضافة السخية من الشطة على وجباتهم.',
        size: '500 جرام',
        image: 'images/dream_hotsauce.png',
        type: 'hotsauce'
    }
};

function openModal(productId) {
    const modal = document.getElementById('productModal');
    if (!modal) return;
    const data = productData[productId];
    if (!data) return;

    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalDescription').textContent = data.description;
    document.getElementById('modalBadge').textContent = data.size;
    document.getElementById('modalImage').src = data.image;

    const imageContainer = document.getElementById('modalImageContainer');
    const badge = document.getElementById('modalBadge');
    const features = document.querySelectorAll('.feature-item');

    if (data.type === 'hotsauce') {
        if (imageContainer) imageContainer.className = 'modal-image hotsauce-bg';
        if (badge) badge.className = 'modal-badge hot';
        features.forEach(f => f.classList.add('hot'));
    } else {
        if (imageContainer) imageContainer.className = 'modal-image ketchup-bg';
        if (badge) badge.className = 'modal-badge';
        features.forEach(f => f.classList.remove('hot'));
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function switchTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

    // Find the button that was clicked and the content to show
    const clickedBtn = Array.from(document.querySelectorAll('.tab-btn')).find(btn =>
        btn.getAttribute('onclick').includes(tabId)
    );

    if (clickedBtn) clickedBtn.classList.add('active');
    const targetContent = document.getElementById(tabId);
    if (targetContent) {
        targetContent.classList.add('active');
        const reveals = targetContent.querySelectorAll('.reveal');
        reveals.forEach(el => {
            el.classList.remove('active');
            setTimeout(() => el.classList.add('active'), 10);
        });
    }
}

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
});

// Handle hash-based tab navigation from brands page
document.addEventListener('DOMContentLoaded', function () {
    const hash = window.location.hash.substring(1); // Remove the #
    if (hash === 'ketchup' || hash === 'hotsauce') {
        const targetId = 'tab-' + hash;

        // Switch to the appropriate tab
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabsContainer = document.querySelector('.product-tabs');

        if (hash === 'ketchup') {
            if (tabButtons[0]) tabButtons[0].classList.add('active');
            if (tabsContainer) tabsContainer.style.display = 'none';
        } else if (hash === 'hotsauce') {
            if (tabButtons[1]) tabButtons[1].classList.add('active');
            if (tabsContainer) tabsContainer.style.display = 'none';
        }

        // Show the correct tab content and trigger reveal
        const activeTab = document.getElementById(targetId);
        if (activeTab) {
            activeTab.classList.add('active');
            const reveals = activeTab.querySelectorAll('.reveal');
            reveals.forEach(el => el.classList.add('active'));
        }

        // Force page to start from the top
        window.scrollTo(0, 0);
        setTimeout(() => window.scrollTo(0, 0), 10);
    }
});

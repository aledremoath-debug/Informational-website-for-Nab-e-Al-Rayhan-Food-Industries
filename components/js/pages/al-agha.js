const productData = {
    small: {
        title: 'مانجو الأغا - صغير',
        description: 'الحجم المثالي للاستمتاع الفردي. مناسب للتنقل والرحلات القصيرة. عبوة عملية وسهلة الحمل توفر لك انتعاشاً سريعاً في أي وقت.',
        size: '250 مل',
        calories: '120'
    },
    medium: {
        title: 'مانجو الأغا - وسط',
        description: 'الحجم المناسب للمشاركة مع الأصدقاء. مثالي للنزهات والتجمعات الصغيرة. يوفر كمية مناسبة لشخصين إلى ثلاثة أشخاص.',
        size: '500 مل',
        calories: '240'
    },
    large: {
        title: 'مانجو الأغا - كبير',
        description: 'للعائلات الصغيرة والتجمعات. مثالي للوجبات العائلية والمناسبات. يوفر كمية وفيرة للجميع بطعم لا يُنسى.',
        size: '1 لتر',
        calories: '480'
    },
    family: {
        title: 'مانجو الأغا - عائلي',
        description: 'الخيار الاقتصادي للعائلة بأكملها. مثالي للاستخدام اليومي والمناسبات الكبيرة. أفضل قيمة مقابل السعر.',
        size: '2 لتر',
        calories: '960'
    }
};

function openModal(size) {
    const modal = document.getElementById('productModal');
    if (!modal) return;
    const data = productData[size];
    if (!data) return;

    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalDescription').textContent = data.description;
    document.getElementById('modalBadge').textContent = data.size;
    document.getElementById('calories').textContent = data.calories;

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

// Close on Escape key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
});

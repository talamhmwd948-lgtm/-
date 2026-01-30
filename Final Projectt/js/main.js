// Gaza Aid Platform - Main JavaScript File
// Project: Humanitarian Aid Coordination Platform for Gaza
// Technologies: HTML5, CSS3, Bootstrap 5, JavaScript, jQuery

$(document).ready(function() {
    // Initialize the application
    initApp();
});

// Application Initialization
function initApp() {
    loadServices();
    loadDistributionPoints();
    loadStatistics();
    loadGallery();
    initializeEventListeners();
    initializeAnimations();
    console.log('Gaza Aid Platform initialized successfully');
}

// Services Data and Rendering
const services = [
    {
        icon: 'fa-utensils',
        title: 'مواد غذائية',
        description: 'توفير المواد الغذائية الأساسية للأسر المحتاجة',
        color: '#28a745'
    },
    {
        icon: 'fa-medkit',
        title: 'مساعدات طبية',
        description: 'تقديم الأدوية والإمدادات الطبية الطارئة',
        color: '#dc3545'
    },
    {
        icon: 'fa-home',
        title: 'مأوى وإيواء',
        description: 'توفير الملاجئ المؤقتة للنازحين',
        color: '#ffc107'
    },
    {
        icon: 'fa-tint',
        title: 'مياه نظيفة',
        description: 'ضمان وصول المياه الصالحة للشرب',
        color: '#17a2b8'
    },
    {
        icon: 'fa-baby',
        title: 'حليب أطفال',
        description: 'توفير الحليب والمواد الغذائية للأطفال',
        color: '#e83e8c'
    },
    {
        icon: 'fa-shirt',
        title: 'ملابس وأغطية',
        description: 'توزيع الملابس والبطانيات للمحتاجين',
        color: '#6f42c1'
    }
];

function loadServices() {
    const container = $('#services-container');
    container.empty();
    
    services.forEach((service, index) => {
        const serviceCard = `
            <div class="col-md-6 col-lg-4">
                <div class="service-card fade-in-up" style="animation-delay: ${index * 0.1}s">
                    <div class="service-icon" style="color: ${service.color}">
                        <i class="fas ${service.icon}"></i>
                    </div>
                    <h4>${service.title}</h4>
                    <p>${service.description}</p>
                    <button class="btn btn-outline-primary" onclick="showServiceDetails('${service.title}')">
                        <i class="fas fa-arrow-left ms-2"></i>تفاصيل
                    </button>
                </div>
            </div>
        `;
        container.append(serviceCard);
    });
}

// Distribution Points Data and Rendering
const distributionPoints = [
    {
        id: 1,
        location: 'مركز الشفاء الطبي',
        area: 'غزة',
        type: 'طبية',
        schedule: '8:00 ص - 4:00 م',
        status: 'active',
        capacity: 200,
        coordinates: '31.3899° N, 34.3428° E'
    },
    {
        id: 2,
        location: 'مدرسة فلسطين الأساسية',
        area: 'الشمال',
        type: 'غذائية',
        schedule: '9:00 ص - 2:00 م',
        status: 'active',
        capacity: 150,
        coordinates: '31.5423° N, 34.4594° E'
    },
    {
        id: 3,
        location: 'مركز الرعاية الاجتماعية',
        area: 'الوسطى',
        type: 'شاملة',
        schedule: '10:00 ص - 3:00 م',
        status: 'busy',
        capacity: 100,
        coordinates: '31.4167° N, 34.3333° E'
    },
    {
        id: 4,
        location: 'مستشفى欧洲 Gaza',
        area: 'غزة',
        type: 'طبية',
        schedule: '24/7',
        status: 'active',
        capacity: 300,
        coordinates: '31.4017° N, 34.2803° E'
    },
    {
        id: 5,
        location: 'مخيم النصيرات',
        area: 'الوسطى',
        type: 'غذائية',
        schedule: '8:00 ص - 12:00 م',
        status: 'closed',
        capacity: 80,
        coordinates: '31.4492° N, 34.3896° E'
    },
    {
        id: 6,
        location: 'مركز خانيونس للإغاثة',
        area: 'خان يونس',
        type: 'شاملة',
        schedule: '9:00 ص - 5:00 م',
        status: 'active',
        capacity: 180,
        coordinates: '31.3420° N, 34.3063° E'
    },
    {
        id: 7,
        location: 'معبر رفح',
        area: 'رفح',
        type: 'دولية',
        schedule: '10:00 ص - 6:00 م',
        status: 'busy',
        capacity: 500,
        coordinates: '31.2967° N, 34.2456° E'
    },
    {
        id: 8,
        location: 'مركز جباليا للخدمات',
        area: 'الشمال',
        type: 'شاملة',
        schedule: '8:00 ص - 4:00 م',
        status: 'active',
        capacity: 120,
        coordinates: '31.5405° N, 34.4649° E'
    }
];

function loadDistributionPoints() {
    renderDistributionPoints(distributionPoints);
}

function renderDistributionPoints(points) {
    const tbody = $('#distribution-points');
    tbody.empty();
    
    if (points.length === 0) {
        tbody.append('<tr><td colspan="7" class="text-center">لا توجد نقاط توزيع متاحة</td></tr>');
        return;
    }
    
    points.forEach((point, index) => {
        const statusClass = getStatusClass(point.status);
        const statusText = getStatusText(point.status);
        
        const row = `
            <tr class="fade-in-up" style="animation-delay: ${index * 0.05}s">
                <td>${index + 1}</td>
                <td><strong>${point.location}</strong></td>
                <td><span class="badge bg-info">${point.area}</span></td>
                <td><span class="badge bg-secondary">${point.type}</span></td>
                <td>${point.schedule}</td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="showPointDetails(${point.id})">
                        <i class="fas fa-info-circle"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.append(row);
    });
}

function getStatusClass(status) {
    const classes = {
        'active': 'status-active',
        'busy': 'status-busy',
        'closed': 'status-closed'
    };
    return classes[status] || 'status-active';
}

function getStatusText(status) {
    const texts = {
        'active': 'متاح',
        'busy': 'مزدحم',
        'closed': 'مغلق'
    };
    return texts[status] || 'متاح';
}

// Statistics Data and Rendering
const statistics = [
    {
        number: '50,000+',
        label: 'مستفيد يومياً',
        icon: 'fa-users'
    },
    {
        number: '25',
        label: 'نقطة توزيع',
        icon: 'fa-map-marker-alt'
    },
    {
        number: '500+',
        label: 'متطوع',
        icon: 'fa-hands-helping'
    },
    {
        number: '1M+',
        label: 'وجبة مقدمة',
        icon: 'fa-utensils'
    }
];

function loadStatistics() {
    const container = $('#stats-container');
    container.empty();
    
    statistics.forEach((stat, index) => {
        const statCard = `
            <div class="col-md-6 col-lg-3">
                <div class="stat-card fade-in-up" style="animation-delay: ${index * 0.1}s">
                    <i class="fas ${stat.icon} fa-2x mb-3"></i>
                    <div class="stat-number">${stat.number}</div>
                    <div class="stat-label">${stat.label}</div>
                </div>
            </div>
        `;
        container.append(statCard);
    });
}

// Gallery Data and Rendering
const galleryImages = [
    {
        id: 1,
        src: 'assets/images/gallery1.jpg',
        title: 'توزيع المواد الغذائية',
        description: 'فرق التطوع في العمل الميداني'
    },
    {
        id: 2,
        src: 'assets/images/gallery2.jpg',
        title: 'المساعدات الطبية',
        description: 'توفير الرعاية الصحية للأسر'
    },
    {
        id: 3,
        src: 'assets/images/gallery3.jpg',
        title: 'مراكز الإيواء',
        description: 'تجهيز الملاجئ المؤقتة'
    },
    {
        id: 4,
        src: 'assets/images/gallery4.jpg',
        title: 'المياه النظيفة',
        description: 'ضمان وصول المياه الصالحة للشرب'
    },
    {
        id: 5,
        src: 'assets/images/gallery5.jpg',
        title: 'دعم الأطفال',
        description: 'توفير الحليب والمواد الغذائية'
    },
    {
        id: 6,
        src: 'assets/images/gallery6.jpg',
        title: 'الفرق الطبية',
        description: 'الكوادر الطبية في الميدان'
    }
];

function loadGallery() {
    const container = $('#gallery-container');
    container.empty();
    
    galleryImages.forEach((image, index) => {
        const galleryItem = `
            <div class="col-md-6 col-lg-4">
                <div class="gallery-item fade-in-up" style="animation-delay: ${index * 0.1}s" onclick="openGalleryModal(${image.id})">
                    <img src="${image.src}" alt="${image.title}" onerror="this.src='https://picsum.photos/seed/gaza${image.id}/400/300.jpg'">
                    <div class="gallery-overlay">
                        <h6>${image.title}</h6>
                        <p class="small mb-0">${image.description}</p>
                    </div>
                </div>
            </div>
        `;
        container.append(galleryItem);
    });
}

// Event Listeners Initialization
function initializeEventListeners() {
    // Filter buttons
    $('.filter-btn').click(function() {
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        
        const area = $(this).data('area');
        filterDistributionPoints(area);
    });
    
    // Search functionality
    $('#search-input').on('input', function() {
        const searchTerm = $(this).val().toLowerCase();
        searchDistributionPoints(searchTerm);
    });
    
    // Contact form submission
    $('#contact-form').submit(function(e) {
        e.preventDefault();
        handleContactForm();
    });
    
    // Request form submission
    $('#request-form').submit(function(e) {
        e.preventDefault();
        handleRequestForm();
    });
    
    // Smooth scroll for navigation
    $('a[href^="#"]').click(function(e) {
        e.preventDefault();
        const target = $(this).attr('href');
        if (target !== '#') {
            $('html, body').animate({
                scrollTop: $(target).offset().top - 70
            }, 800);
        }
    });
    
    // Window scroll events
    $(window).scroll(function() {
        handleScrollEvents();
    });
    
    // Form validation
    $('input, textarea, select').blur(function() {
        validateField($(this));
    });
}

// Filter Distribution Points
function filterDistributionPoints(area) {
    let filteredPoints = distributionPoints;
    
    if (area !== 'all') {
        filteredPoints = distributionPoints.filter(point => point.area === area);
    }
    
    renderDistributionPoints(filteredPoints);
    
    // Animate the filtering
    $('#distribution-points').fadeIn(300);
}

// Search Distribution Points
function searchDistributionPoints(searchTerm) {
    let filteredPoints = distributionPoints.filter(point => 
        point.location.toLowerCase().includes(searchTerm) ||
        point.area.toLowerCase().includes(searchTerm) ||
        point.type.toLowerCase().includes(searchTerm)
    );
    
    renderDistributionPoints(filteredPoints);
}

// Contact Form Handler
function handleContactForm() {
    const formData = {
        name: $('#contact-form #name').val(),
        email: $('#contact-form #email').val(),
        phone: $('#contact-form #phone').val(),
        type: $('#contact-form #message-type').val(),
        message: $('#contact-form #message').val()
    };
    
    // Simulate form submission
    showMessage('جاري إرسال رسالتك...', 'info');
    
    setTimeout(() => {
        $('#contact-form')[0].reset();
        showMessage('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success');
    }, 2000);
}

// Request Form Handler
function handleRequestForm() {
    showMessage('جاري تسجيل طلبك...', 'info');
    
    setTimeout(() => {
        $('#requestModal').modal('hide');
        $('#request-form')[0].reset();
        showMessage('تم تسجيل طلبك بنجاح! سنتواصل معك خلال 24 ساعة.', 'success');
    }, 2000);
}

// Show Point Details
function showPointDetails(pointId) {
    const point = distributionPoints.find(p => p.id === pointId);
    if (!point) return;
    
    const detailsContent = `
        <div class="point-details">
            <h5>${point.location}</h5>
            <p><strong>المنطقة:</strong> ${point.area}</p>
            <p><strong>نوع المساعدة:</strong> ${point.type}</p>
            <p><strong>مواعيد العمل:</strong> ${point.schedule}</p>
            <p><strong>السعة الاستيعابية:</strong> ${point.capacity} شخص</p>
            <p><strong>الإحداثيات:</strong> ${point.coordinates}</p>
            <p><strong>الحالة:</strong> <span class="status-badge ${getStatusClass(point.status)}">${getStatusText(point.status)}</span></p>
        </div>
    `;
    
    $('#details-content').html(detailsContent);
    $('#detailsModal').modal('show');
}

// Show Service Details
function showServiceDetails(serviceName) {
    showMessage(`تفاصيل خدمة ${serviceName} قيد التطوير`, 'info');
}

// Open Gallery Modal
function openGalleryModal(imageId) {
    const image = galleryImages.find(img => img.id === imageId);
    if (!image) return;
    
    const modalContent = `
        <div class="text-center">
            <img src="${image.src}" alt="${image.title}" class="img-fluid rounded mb-3" onerror="this.src='https://picsum.photos/seed/gaza${image.id}/800/600.jpg'">
            <h5>${image.title}</h5>
            <p>${image.description}</p>
        </div>
    `;
    
    $('#details-content').html(modalContent);
    $('#detailsModal').modal('show');
}

// Show Request Form Modal
function showRequestForm() {
    $('#requestModal').modal('show');
}

// Submit Request
function submitRequest() {
    handleRequestForm();
}

// Animation Functions
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements
    $('.fade-in-up').each(function() {
        observer.observe(this);
    });
}

function handleScrollEvents() {
    const scrollTop = $(window).scrollTop();
    
    // Header background on scroll
    if (scrollTop > 100) {
        $('.navbar').addClass('scrolled');
    } else {
        $('.navbar').removeClass('scrolled');
    }
    
    // Show/hide back to top button
    if (scrollTop > 500) {
        if (!$('.back-to-top').length) {
            $('body').append('<button class="back-to-top btn btn-primary" onclick="scrollToTop()"><i class="fas fa-arrow-up"></i></button>');
        }
        $('.back-to-top').fadeIn();
    } else {
        $('.back-to-top').fadeOut();
    }
}

// Utility Functions
function scrollToSection(sectionId) {
    $('html, body').animate({
        scrollTop: $(`#${sectionId}`).offset().top - 70
    }, 800);
}

function scrollToTop() {
    $('html, body').animate({ scrollTop: 0 }, 800);
}

function showMessage(message, type = 'info') {
    const alertClass = {
        'success': 'alert-success',
        'error': 'alert-danger',
        'warning': 'alert-warning',
        'info': 'alert-info'
    }[type] || 'alert-info';
    
    const alertHtml = `
        <div class="alert ${alertClass} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3" style="z-index: 9999;" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    $('body').append(alertHtml);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        $('.alert').alert('close');
    }, 5000);
}

function validateField(field) {
    const value = field.val().trim();
    const isRequired = field.prop('required');
    
    if (isRequired && !value) {
        field.addClass('is-invalid');
        field.removeClass('is-valid');
        return false;
    }
    
    // Email validation
    if (field.attr('type') === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            field.addClass('is-invalid');
            field.removeClass('is-valid');
            return false;
        }
    }
    
    // Phone validation
    if (field.attr('type') === 'tel' && value) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(value) || value.length < 10) {
            field.addClass('is-invalid');
            field.removeClass('is-valid');
            return false;
        }
    }
    
    field.addClass('is-valid');
    field.removeClass('is-invalid');
    return true;
}

// Performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to search
$(document).ready(function() {
    const debouncedSearch = debounce(searchDistributionPoints, 300);
    $('#search-input').on('input', function() {
        debouncedSearch($(this).val().toLowerCase());
    });
});

// Local Storage for preferences
function saveUserPreferences() {
    const preferences = {
        lastVisit: new Date().toISOString(),
        preferredArea: $('.filter-btn.active').data('area'),
        darkMode: $('body').hasClass('dark-mode')
    };
    localStorage.setItem('gazaAidPreferences', JSON.stringify(preferences));
}

function loadUserPreferences() {
    const saved = localStorage.getItem('gazaAidPreferences');
    if (saved) {
        const preferences = JSON.parse(saved);
        
        // Apply preferred area filter
        if (preferences.preferredArea) {
            $(`.filter-btn[data-area="${preferences.preferredArea}"]`).click();
        }
        
        // Apply dark mode if saved
        if (preferences.darkMode) {
            $('body').addClass('dark-mode');
        }
    }
}

// Initialize user preferences
$(document).ready(function() {
    loadUserPreferences();
    
    // Save preferences on certain actions
    $('.filter-btn').click(saveUserPreferences);
    $(window).on('beforeunload', saveUserPreferences);
});

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    showMessage('حدث خطأ غير متوقع. يرجى تحديث الصفحة والمحاولة مرة أخرى.', 'error');
});

// Console logging for debugging
console.log('Gaza Aid Platform - Version 1.0');
console.log('Last updated:', new Date().toLocaleString('ar-SA'));
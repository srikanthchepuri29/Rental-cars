/* ==========================================================================
   Veloce Rentals Premium Application Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // 1. Vehicle Fleet Dataset
    // ----------------------------------------------------------------------
    const FLEET_DATA = [
        {
            id: 1,
            make: "Porsche",
            model: "911 GT3 RS",
            category: "sports",
            image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=600&auto=format&fit=crop",
            price: 299,
            rating: 4.98,
            speed: "320 km/h",
            seats: 2,
            transmission: "PDK Auto",
            energy: "Petrol",
            demand: "hot",
            desc: "The track-focused Porsche 911 GT3 RS. Aerodynamics, extreme power, and unmatched cornering physics."
        },
        {
            id: 2,
            make: "Tesla",
            model: "Model S Plaid",
            category: "electric",
            image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=600&auto=format&fit=crop",
            price: 189,
            rating: 4.91,
            speed: "322 km/h",
            seats: 5,
            transmission: "1-Speed Auto",
            energy: "Electric",
            demand: "available",
            desc: "1,020 horsepower electric super sedan. Acceleration that rivals fighter jets with premium sustainable autopilot."
        },
        {
            id: 3,
            make: "Range Rover",
            model: "Autobiography",
            category: "suv",
            image: "https://images.unsplash.com/photo-1508974239320-0a029497e820?q=80&w=600&auto=format&fit=crop",
            price: 220,
            rating: 4.85,
            speed: "250 km/h",
            seats: 7,
            transmission: "8-Speed Auto",
            energy: "Mild Hybrid",
            demand: "low",
            desc: "The pinnacle of high-clearance SUV comfort. Perfect for scenic drives, VIP security, and spacious luxury travel."
        },
        {
            id: 4,
            make: "Audi",
            model: "R8 V10 Decennium",
            category: "sports",
            image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=600&auto=format&fit=crop",
            price: 275,
            rating: 4.96,
            speed: "331 km/h",
            seats: 2,
            transmission: "S-Tronic Auto",
            energy: "Petrol V10",
            demand: "hot",
            desc: "A naturally aspirated roar. Absolute mid-engine super sports architecture with legendary Quattro AWD traction."
        },
        {
            id: 5,
            make: "Mercedes-AMG",
            model: "S63 Executive",
            category: "luxury",
            image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=600&auto=format&fit=crop",
            price: 240,
            rating: 4.89,
            speed: "250 km/h",
            seats: 5,
            transmission: "9-Speed Auto",
            energy: "BiTurbo V8",
            demand: "available",
            desc: "Ultimate executive layout. Rear-cabin massage seating, active ambient workspace, and high-performance AMG power."
        },
        {
            id: 6,
            make: "Ford Mustang",
            model: "Mach-E GT",
            category: "electric",
            image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=600&auto=format&fit=crop",
            price: 135,
            rating: 4.79,
            speed: "200 km/h",
            seats: 5,
            transmission: "1-Speed Auto",
            energy: "Electric EV",
            demand: "low",
            desc: "Electrifying spacious crossover. Modern infotainment, dynamic magnetic suspension, and silent torque delivery."
        },
        {
            id: 7,
            make: "Maruti Suzuki",
            model: "Swift VXi",
            category: "indian",
            image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=600&auto=format&fit=crop",
            price: 25,
            rating: 4.65,
            speed: "165 km/h",
            seats: 5,
            transmission: "5-Speed Manual",
            energy: "Petrol",
            demand: "available",
            desc: "India's beloved hatchback. Agile, highly fuel-efficient, and perfect for navigating narrow streets and bustling city traffic."
        },
        {
            id: 8,
            make: "Tata",
            model: "Tiago EV",
            category: "indian",
            image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?q=80&w=600&auto=format&fit=crop",
            price: 30,
            rating: 4.72,
            speed: "120 km/h",
            seats: 5,
            transmission: "1-Speed Auto",
            energy: "Electric EV",
            demand: "available",
            desc: "Eco-friendly, compact, and extremely quiet. The Tiago EV is the perfect daily city commuter with zero emissions."
        },
        {
            id: 9,
            make: "Hyundai",
            model: "Creta SX(O)",
            category: "indian",
            image: "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=600&auto=format&fit=crop",
            price: 55,
            rating: 4.82,
            speed: "190 km/h",
            seats: 5,
            transmission: "IVT Auto",
            energy: "Petrol",
            demand: "hot",
            desc: "The reigning champion of Indian mid-sized SUVs. Feature-rich, highly comfortable, and boasting a striking modern design."
        },
        {
            id: 10,
            make: "Mahindra",
            model: "Thar LX 4x4",
            category: "indian",
            image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=600&auto=format&fit=crop",
            price: 75,
            rating: 4.90,
            speed: "155 km/h",
            seats: 4,
            transmission: "6-Speed Manual",
            energy: "Diesel 4WD",
            demand: "hot",
            desc: "The cult-classic Indian off-roader. Raw 4x4 terrain capability, high seating position, and ultimate adventure road presence."
        },
        {
            id: 11,
            make: "Tata",
            model: "Nexon EV Max",
            category: "indian",
            image: "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?q=80&w=600&auto=format&fit=crop",
            price: 65,
            rating: 4.80,
            speed: "140 km/h",
            seats: 5,
            transmission: "1-Speed Auto",
            energy: "Electric EV",
            demand: "available",
            desc: "India's highest selling electric SUV. Premium smart-connected features, multi-mode regenerative braking, and massive torque."
        },
        {
            id: 12,
            make: "Mahindra",
            model: "XUV700 AX7 Luxury",
            category: "indian",
            image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=600&auto=format&fit=crop",
            price: 95,
            rating: 4.93,
            speed: "200 km/h",
            seats: 7,
            transmission: "6-Speed Auto",
            energy: "Turbo Petrol",
            demand: "available",
            desc: "A powerhouse of modern automotive tech. Features dual integrated HD displays, Level 2 ADAS driver assist, and premium luxury sound."
        },
        {
            id: 13,
            make: "Toyota",
            model: "Fortuner Legender",
            category: "indian",
            image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=600&auto=format&fit=crop",
            price: 140,
            rating: 4.88,
            speed: "180 km/h",
            seats: 7,
            transmission: "6-Speed Auto",
            energy: "Diesel 4x2",
            demand: "low",
            desc: "An absolute status symbol on Indian roads. Commanding high stance, aggressive signature styling, and heavy-duty chassis durability."
        },
        {
            id: 14,
            make: "Tata",
            model: "Safari Red Dark",
            category: "indian",
            image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=600&auto=format&fit=crop",
            price: 110,
            rating: 4.86,
            speed: "175 km/h",
            seats: 6,
            transmission: "6-Speed Auto",
            energy: "Kryotec Diesel",
            demand: "available",
            desc: "Stunning Red Dark aesthetics built on the legendary Land Rover D8 chassis. Offers panoramic sunroof, ventilated captain seats, and stellar luxury."
        }
    ];

    // ----------------------------------------------------------------------
    // 2. Pre-populated Mock Customer Reviews
    // ----------------------------------------------------------------------
    let REVIEWS_DATA = [
        {
            name: "Marcus Sterling",
            rating: 5,
            text: "Renting the Porsche GT3 RS from the Airport terminal was seamless! The digital receipt and barcode made pick-up take less than 2 minutes. The car was detailed flawlessly."
        },
        {
            name: "Evelyn Zhao",
            rating: 5,
            text: "VeloceBot answered all my questions about insurance before booking the Tesla Model S. Zero hidden fees and outstanding customer dashboard experience. Highly recommended!"
        },
        {
            name: "Devon Miller",
            rating: 4,
            text: "Excellent service. Range Rover was absolute luxury for our weekend resort stay. Subtracting 1 star only because pickup terminal was quite busy, but the support was fantastic."
        }
    ];

    // Add-on Cost Definitions (Flat Daily Rates)
    const ADDON_PRICES = {
        gps: 15,
        seat: 10,
        driver: 20,
        assist: 8
    };

    // ----------------------------------------------------------------------
    // 3. Application State Variable Store
    // ----------------------------------------------------------------------
    let appState = {
        currentTheme: localStorage.getItem('veloce-theme') || 'dark',
        activeCategory: 'all',
        searchQuery: '',
        sortBy: 'featured',
        bookings: JSON.parse(localStorage.getItem('veloce-bookings')) || [],
        reviews: REVIEWS_DATA,
        
        // Active Booking Wizard Details
        wizardActiveCar: null,
        wizardStep: 1,
        selectedAddons: new Set(),
        
        // Timing references for simulated countdowns
        countdownIntervals: {}
    };

    // ----------------------------------------------------------------------
    // 4. Element Selection Cache
    // ----------------------------------------------------------------------
    const el = {
        themeToggle: document.getElementById('theme-toggle'),
        themeSun: document.querySelector('.sun-icon'),
        themeMoon: document.querySelector('.moon-icon'),
        
        // Navigation & Menu
        mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
        navMenu: document.getElementById('nav-menu'),
        navBookingBadge: document.getElementById('nav-booking-badge'),
        
        // Search & Filters
        searchPickupLoc: document.getElementById('search-pickup-loc'),
        searchPickupDate: document.getElementById('search-pickup-date'),
        searchDropoffDate: document.getElementById('search-dropoff-date'),
        searchCarType: document.getElementById('search-car-type'),
        btnQuickSearch: document.getElementById('btn-quick-search'),
        
        fleetCategoryTabs: document.getElementById('fleet-category-tabs'),
        fleetSearchInput: document.getElementById('fleet-search-input'),
        fleetSortSelect: document.getElementById('fleet-sort-select'),
        fleetCardsGrid: document.getElementById('fleet-cards-grid'),
        
        // Booking Wizard Overlay
        bookingModalOverlay: document.getElementById('booking-modal-overlay'),
        btnCloseModal: document.getElementById('btn-close-modal'),
        modalCarName: document.getElementById('modal-car-name'),
        modalCarImage: document.getElementById('modal-car-image'),
        modalCarTitle: document.getElementById('modal-car-title'),
        modalCarDesc: document.getElementById('modal-car-desc'),
        
        modalSpecSpeed: document.getElementById('modal-spec-speed'),
        modalSpecSeats: document.getElementById('modal-spec-seats'),
        modalSpecFuel: document.getElementById('modal-spec-fuel'),
        modalSpecTransmission: document.getElementById('modal-spec-transmission'),
        
        // Wizard Controls
        btnWizardBack: document.getElementById('btn-wizard-back'),
        btnWizardNext: document.getElementById('btn-wizard-next'),
        stepProgressIndicator: document.getElementById('step-progress-indicator'),
        
        // Wizard Steps
        modalPickupLoc: document.getElementById('modal-pickup-location'),
        modalPickupDate: document.getElementById('modal-pickup-date'),
        modalDropoffDate: document.getElementById('modal-dropoff-date'),
        modalDriverAge: document.getElementById('modal-driver-age'),
        modalInsuranceTier: document.getElementById('modal-insurance-tier'),
        
        // Estimates Display
        estBasePrice: document.getElementById('est-base-price'),
        estDays: document.getElementById('est-days'),
        estYoungFeeRow: document.getElementById('est-young-fee-row'),
        estYoungFee: document.getElementById('est-young-fee'),
        estInsuranceRow: document.getElementById('est-insurance-row'),
        estInsurance: document.getElementById('est-insurance'),
        estAddonsRow: document.getElementById('est-addons-row'),
        estAddons: document.getElementById('est-addons'),
        estTax: document.getElementById('est-tax'),
        estGrandTotal: document.getElementById('est-grand-total'),
        
        // Payment Forms
        creditCardVisual: document.getElementById('credit-card-visual'),
        ccHolderInput: document.getElementById('cc-card-holder-input'),
        ccNumberInput: document.getElementById('cc-card-number-input'),
        ccExpiryInput: document.getElementById('cc-card-expiry-input'),
        ccCvvInput: document.getElementById('cc-card-cvv-input'),
        
        ccHolderDisp: document.getElementById('cc-card-holder-disp'),
        ccNumberDisp: document.getElementById('cc-card-number-disp'),
        ccExpiryDisp: document.getElementById('cc-card-expiry-disp'),
        ccCvvDisp: document.getElementById('cc-card-cvv-disp'),
        
        // Receipt Output
        receiptRefCode: document.getElementById('receipt-ref-code'),
        receiptCarName: document.getElementById('receipt-car-name'),
        receiptPickupLoc: document.getElementById('receipt-pickup-location'),
        receiptPickupDate: document.getElementById('receipt-pickup-date'),
        receiptDuration: document.getElementById('receipt-duration'),
        receiptGrandTotal: document.getElementById('receipt-grand-total'),
        receiptCountdown: document.getElementById('receipt-countdown'),
        
        // Customer Dashboard
        dashboardBookingsContainer: document.getElementById('dashboard-bookings-container'),
        
        // Reviews Section
        reviewsAvgScore: document.getElementById('reviews-avg-score'),
        reviewsAvgStars: document.getElementById('reviews-avg-stars'),
        reviewsTotalCount: document.getElementById('reviews-total-count'),
        reviewNameInput: document.getElementById('review-name-input'),
        reviewTextInput: document.getElementById('review-text-input'),
        reviewStarsSelector: document.getElementById('review-stars-selector'),
        formSubmitReview: document.getElementById('form-submit-review'),
        reviewsScrollList: document.getElementById('reviews-scroll-list'),
        
        // Floating FAQ Chatbot
        chatbotTriggerBtn: document.getElementById('chatbot-trigger-btn'),
        chatbotWindow: document.getElementById('chatbot-window'),
        chatbotCloseBtn: document.getElementById('chatbot-close-btn'),
        chatbotMessagesContainer: document.getElementById('chatbot-messages-container'),
        chatbotFaqQuickpills: document.getElementById('chatbot-faq-quickpills'),
        chatbotInputForm: document.getElementById('chatbot-input-form'),
        chatbotUserMsg: document.getElementById('chatbot-user-msg'),
    };

    // ----------------------------------------------------------------------
    // 5. App Initialization & Configuration
    // ----------------------------------------------------------------------
    function init() {
        // Configure Initial Theme Styling Mode
        document.documentElement.setAttribute('data-theme', appState.currentTheme);
        updateThemeToggleUI();
        
        // Sync Quick dates default to tomorrow & next day
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const dayAfter = new Date(tomorrow);
        dayAfter.setDate(dayAfter.getDate() + 3);

        const formatDateISO = (d) => d.toISOString().split('T')[0];
        
        if (el.searchPickupDate) el.searchPickupDate.value = formatDateISO(tomorrow);
        if (el.searchDropoffDate) el.searchDropoffDate.value = formatDateISO(dayAfter);
        if (el.modalPickupDate) el.modalPickupDate.value = formatDateISO(tomorrow);
        if (el.modalDropoffDate) el.modalDropoffDate.value = formatDateISO(dayAfter);
        
        // Render Initial Systems
        renderFleet();
        renderDashboardBookings();
        renderReviews();
        updateBookingBadge();
        initializeChatMessages();
        
        // Bind Listeners
        registerGlobalEventListeners();
        
        // Load dynamic Lucide SVG items
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    // Theme Switch Logic
    function toggleTheme() {
        appState.currentTheme = appState.currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', appState.currentTheme);
        localStorage.setItem('veloce-theme', appState.currentTheme);
        updateThemeToggleUI();
    }

    function updateThemeToggleUI() {
        if (appState.currentTheme === 'dark') {
            el.themeSun.style.display = 'block';
            el.themeMoon.style.display = 'none';
        } else {
            el.themeSun.style.display = 'none';
            el.themeMoon.style.display = 'block';
        }
    }

    // ----------------------------------------------------------------------
    // 6. Fleet Renderer, Filtering, and Sorting Algorithms
    // ----------------------------------------------------------------------
    function renderFleet() {
        if (!el.fleetCardsGrid) return;
        
        // Filter elements
        let filtered = FLEET_DATA.filter(car => {
            // Category check
            const catMatch = appState.activeCategory === 'all' || car.category === appState.activeCategory;
            // Search text check
            const query = appState.searchQuery.toLowerCase();
            const textMatch = car.make.toLowerCase().includes(query) || 
                              car.model.toLowerCase().includes(query) || 
                              car.category.toLowerCase().includes(query);
            return catMatch && textMatch;
        });

        // Sort elements
        if (appState.sortBy === 'low-high') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (appState.sortBy === 'high-low') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (appState.sortBy === 'rating') {
            filtered.sort((a, b) => b.rating - a.rating);
        }

        // Generate HTML output cards
        if (filtered.length === 0) {
            el.fleetCardsGrid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 48px; color: var(--text-muted);">
                    <i data-lucide="info" style="width: 44px; height: 44px; margin-bottom: 12px; stroke-width: 1.5;"></i>
                    <p>No luxury vehicles match your filtered search criteria.</p>
                </div>
            `;
            if (window.lucide) window.lucide.createIcons();
            return;
        }

        el.fleetCardsGrid.innerHTML = filtered.map(car => {
            // Check if car has an active persistent booking simulation
            const isBooked = appState.bookings.some(b => b.carId === car.id);
            let demandClass = "demand-available";
            let demandText = "Available Now";
            
            if (isBooked) {
                demandClass = "demand-booked";
                demandText = "Simulating active rental";
            } else if (car.demand === 'hot') {
                demandClass = "demand-hot";
                demandText = "Highly Demanded";
            } else if (car.demand === 'low') {
                demandClass = "demand-hot";
                demandText = "Only 1 Left!";
            }

            return `
                <div class="glass-card car-card">
                    <div class="car-card-header">
                        <span class="demand-label ${demandClass}">${demandText}</span>
                        <span class="car-rating"><i data-lucide="star"></i> ${car.rating}</span>
                        <img src="${car.image}" alt="${car.make} ${car.model}" class="car-thumbnail">
                    </div>
                    <div class="car-card-body">
                        <div class="car-title-row">
                            <span class="car-type-badge">${car.category.toUpperCase()}</span>
                            <h3>${car.make} ${car.model}</h3>
                        </div>
                        <div class="car-specs">
                            <div class="spec-item">
                                <i data-lucide="gauge"></i>
                                <span>Speed</span>
                                ${car.speed}
                            </div>
                            <div class="spec-item">
                                <i data-lucide="users"></i>
                                <span>Capacity</span>
                                ${car.seats} Seats
                            </div>
                            <div class="spec-item">
                                <i data-lucide="zap"></i>
                                <span>Energy</span>
                                ${car.energy}
                            </div>
                        </div>
                        <div class="car-pricing-row">
                            <div class="price-text">
                                <h4>$${car.price} <span>/day</span></h4>
                            </div>
                            ${isBooked ? 
                                `<button class="btn btn-secondary" style="opacity: 0.65; cursor: not-allowed;" disabled>Booked</button>` :
                                `<button class="btn btn-primary btn-book-trigger" data-car-id="${car.id}">Book Now <i data-lucide="chevron-right"></i></button>`
                            }
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        if (window.lucide) {
            window.lucide.createIcons();
        }

        // Attach dynamic button event bindings
        document.querySelectorAll('.btn-book-trigger').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const carId = parseInt(e.currentTarget.getAttribute('data-car-id'));
                openBookingWizard(carId);
            });
        });
    }

    // ----------------------------------------------------------------------
    // 7. Interactive Multi-Step Booking Wizard Controller
    // ----------------------------------------------------------------------
    function openBookingWizard(carId) {
        const car = FLEET_DATA.find(c => c.id === carId);
        if (!car) return;

        // Reset wizard state
        appState.wizardActiveCar = car;
        appState.wizardStep = 1;
        appState.selectedAddons.clear();

        // Populate Modal Static View Fields
        el.modalCarName.textContent = `${car.make} ${car.model}`;
        el.modalCarTitle.textContent = `${car.make} ${car.model}`;
        el.modalCarDesc.textContent = car.desc;
        el.modalCarImage.src = car.image;
        el.modalCarImage.alt = `${car.make} ${car.model}`;
        
        el.modalSpecSpeed.textContent = car.speed;
        el.modalSpecSeats.textContent = `${car.seats} Seats`;
        el.modalSpecFuel.textContent = car.energy;
        el.modalSpecTransmission.textContent = car.transmission;

        // Reset inputs on Wizard
        el.ccHolderInput.value = "";
        el.ccNumberInput.value = "";
        el.ccExpiryInput.value = "";
        el.ccCvvInput.value = "";
        el.ccHolderDisp.textContent = "VALID NAME";
        el.ccNumberDisp.textContent = "•••• •••• •••• ••••";
        el.ccExpiryDisp.textContent = "MM/YY";
        el.ccCvvDisp.textContent = "•••";

        // De-select addon cards visually
        document.querySelectorAll('.addon-card').forEach(card => card.classList.remove('selected'));

        // Update display to match Step 1
        updateWizardStepUI();
        updateBookingPriceEstimates();

        // Open Overlay
        el.bookingModalOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeBookingWizard() {
        el.bookingModalOverlay.classList.remove('open');
        document.body.style.overflow = 'auto';
        appState.wizardActiveCar = null;
    }

    function updateWizardStepUI() {
        // Hide all panels
        document.querySelectorAll('.wizard-panel').forEach(p => p.classList.remove('active'));
        // Show current panel
        document.getElementById(`wizard-panel-${appState.wizardStep}`).classList.add('active');

        // Update step nodes visually
        document.querySelectorAll('.step-node').forEach(node => {
            const stepNum = parseInt(node.getAttribute('data-step'));
            node.classList.remove('active', 'completed');
            
            if (stepNum === appState.wizardStep) {
                node.classList.add('active');
            } else if (stepNum < appState.wizardStep) {
                node.classList.add('completed');
            }
        });

        // Update horizontal progress bar width
        const progressPercentages = { 1: 0, 2: 33, 3: 66, 4: 100 };
        el.stepProgressIndicator.style.width = `${progressPercentages[appState.wizardStep]}%`;

        // Update footer buttons
        if (appState.wizardStep === 1) {
            el.btnWizardBack.style.visibility = 'hidden';
            el.btnWizardNext.innerHTML = `Configure Parameters <i data-lucide="arrow-right"></i>`;
        } else if (appState.wizardStep === 2) {
            el.btnWizardBack.style.visibility = 'visible';
            el.btnWizardNext.innerHTML = `Verify & Pay <i data-lucide="credit-card"></i>`;
        } else if (appState.wizardStep === 3) {
            el.btnWizardBack.style.visibility = 'visible';
            el.btnWizardNext.innerHTML = `Authorize Booking <i data-lucide="shield-check"></i>`;
        } else if (appState.wizardStep === 4) {
            el.btnWizardBack.style.visibility = 'hidden';
            el.btnWizardNext.innerHTML = `Close Dashboard <i data-lucide="check"></i>`;
        }

        if (window.lucide) window.lucide.createIcons();
    }

    function navigateWizardNext() {
        if (appState.wizardStep === 1) {
            appState.wizardStep = 2;
            updateWizardStepUI();
        } else if (appState.wizardStep === 2) {
            // Validate Dates
            const pDate = new Date(el.modalPickupDate.value);
            const dDate = new Date(el.modalDropoffDate.value);
            
            if (isNaN(pDate.getTime()) || isNaN(dDate.getTime())) {
                alert("Please input valid pick-up and drop-off dates to configure scenario.");
                return;
            }
            if (dDate <= pDate) {
                alert("Drop-off date must be at least 1 day after the pick-up date.");
                return;
            }

            appState.wizardStep = 3;
            updateWizardStepUI();
        } else if (appState.wizardStep === 3) {
            // Validate mock credit card inputs
            if (!el.ccHolderInput.value.trim() || 
                el.ccNumberInput.value.replace(/\s/g, '').length < 16 || 
                el.ccExpiryInput.value.length < 5 || 
                el.ccCvvInput.value.length < 3) {
                alert("Please fill out the payment details completely (16-digit card number, MM/YY expiry, and CVV code).");
                return;
            }

            // Execute mock payment authorized transaction
            processSimulatedPayment();
        } else if (appState.wizardStep === 4) {
            closeBookingWizard();
            navigateToSection('dashboard');
        }
    }

    function navigateWizardBack() {
        if (appState.wizardStep > 1 && appState.wizardStep < 4) {
            appState.wizardStep--;
            updateWizardStepUI();
        }
    }

    // ----------------------------------------------------------------------
    // 8. Real-Time Pricing Estimator Logic Engine
    // ----------------------------------------------------------------------
    function updateBookingPriceEstimates() {
        if (!appState.wizardActiveCar) return;

        const car = appState.wizardActiveCar;
        const pDate = new Date(el.modalPickupDate.value);
        const dDate = new Date(el.modalDropoffDate.value);
        
        let days = 0;
        if (!isNaN(pDate.getTime()) && !isNaN(dDate.getTime()) && dDate > pDate) {
            const timeDiff = dDate.getTime() - pDate.getTime();
            days = Math.ceil(timeDiff / (1000 * 3600 * 24));
        }

        // Daily base pricing calculations
        const basePriceTotal = car.price * days;
        el.estBasePrice.textContent = `$${car.price.toFixed(2)}/day`;
        el.estDays.textContent = `${days} day${days !== 1 ? 's' : ''}`;

        // Surcharges (Age checks)
        let youngSurcharge = 0;
        if (el.modalDriverAge.value === 'young' && days > 0) {
            youngSurcharge = 25 * days;
            el.estYoungFeeRow.style.display = 'flex';
            el.estYoungFee.textContent = `+$${youngSurcharge.toFixed(2)}`;
        } else {
            el.estYoungFeeRow.style.display = 'none';
        }

        // Coverage Tier
        let insuranceCost = 0;
        const insTier = el.modalInsuranceTier.value;
        if (insTier === 'premium') {
            insuranceCost = 35 * days;
        } else if (insTier === 'ultra') {
            insuranceCost = 55 * days;
        }
        
        if (insuranceCost > 0) {
            el.estInsurance.textContent = `+$${insuranceCost.toFixed(2)}`;
        } else {
            el.estInsurance.textContent = "Included";
        }

        // Add-ons
        let addonsTotal = 0;
        appState.selectedAddons.forEach(addonKey => {
            const rate = ADDON_PRICES[addonKey] || 0;
            addonsTotal += rate * days;
        });

        if (addonsTotal > 0) {
            el.estAddons.textContent = `+$${addonsTotal.toFixed(2)}`;
        } else {
            el.estAddons.textContent = "$0.00";
        }

        // Taxes
        const preTaxTotal = basePriceTotal + youngSurcharge + insuranceCost + addonsTotal;
        const taxVal = preTaxTotal * 0.15;
        el.estTax.textContent = `$${taxVal.toFixed(2)}`;

        // Grand Total
        const grandTotalVal = preTaxTotal + taxVal;
        el.estGrandTotal.textContent = `$${grandTotalVal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

        // Save active total estimate values back into states
        return {
            days,
            youngSurcharge,
            insuranceCost,
            addonsTotal,
            taxVal,
            grandTotalVal
        };
    }

    // ----------------------------------------------------------------------
    // 9. Payment Authorization Simulation & Barcode generation
    // ----------------------------------------------------------------------
    function processSimulatedPayment() {
        // Change text state to simulating loading
        el.btnWizardNext.innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px;"><i data-lucide="loader" class="animate-spin"></i> Authorizing...</span>`;
        if (window.lucide) window.lucide.createIcons();
        el.btnWizardNext.disabled = true;

        setTimeout(() => {
            el.btnWizardNext.disabled = false;
            
            // Calculate final transaction totals
            const pricing = updateBookingPriceEstimates();
            const refCode = 'V-' + Math.random().toString(36).substring(2, 7).toUpperCase();

            // Structure persistent receipt
            const bookingObject = {
                id: Date.now(),
                refCode: refCode,
                carId: appState.wizardActiveCar.id,
                carMake: appState.wizardActiveCar.make,
                carModel: appState.wizardActiveCar.model,
                carImage: appState.wizardActiveCar.image,
                pickupLoc: el.modalPickupLoc.options[el.modalPickupLoc.selectedIndex].text,
                pickupDate: el.modalPickupDate.value,
                dropoffDate: el.modalDropoffDate.value,
                duration: pricing.days,
                grandTotal: pricing.grandTotalVal,
                status: 'upcoming', // upcoming -> active -> complete
                prepCountdown: 300 // 5 minutes mock timer
            };

            // Save to state & local cache
            appState.bookings.push(bookingObject);
            localStorage.setItem('veloce-bookings', JSON.stringify(appState.bookings));

            // Populate static Receipt view
            el.receiptRefCode.textContent = refCode;
            el.receiptCarName.textContent = `${bookingObject.carMake} ${bookingObject.carModel}`;
            el.receiptPickupLoc.textContent = bookingObject.pickupLoc;
            el.receiptPickupDate.textContent = bookingObject.pickupDate;
            el.receiptDuration.textContent = `${bookingObject.duration} Day${bookingObject.duration !== 1 ? 's' : ''}`;
            el.receiptGrandTotal.textContent = `$${bookingObject.grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

            // Advance wizard to success screen
            appState.wizardStep = 4;
            updateWizardStepUI();
            
            // Re-render fleet to update availabilities and dashboard bookings
            renderFleet();
            renderDashboardBookings();
            updateBookingBadge();

            // Trigger dynamic live countdown for this pickup simulation
            startReceiptPreparationTimer(bookingObject.id);
        }, 1500);
    }

    // ----------------------------------------------------------------------
    // 10. Dashboard & Live Countdown Prep Logic
    // ----------------------------------------------------------------------
    function renderDashboardBookings() {
        if (!el.dashboardBookingsContainer) return;

        if (appState.bookings.length === 0) {
            el.dashboardBookingsContainer.innerHTML = `
                <div class="dashboard-empty glass-panel">
                    <i data-lucide="car" style="width:60px; height:60px; color:var(--text-muted);"></i>
                    <h3 style="font-size: 1.25rem; margin-top: 16px;">No Active Bookings Found</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 24px; max-width: 420px; margin-left: auto; margin-right: auto;">
                        You currently don't have any simulated vehicles reserved. Select a signature vehicle from our live fleet browser to schedule an order.
                    </p>
                    <a href="#fleet" class="btn btn-primary" onclick="navigateToSection('fleet')">Browse Live Fleet</a>
                </div>
            `;
            if (window.lucide) window.lucide.createIcons();
            return;
        }

        // Output bookings
        el.dashboardBookingsContainer.innerHTML = `
            <div class="bookings-list">
                ${appState.bookings.map(booking => {
                    const statusClass = booking.status === 'active' ? 'status-active' : 'status-upcoming';
                    const statusLabel = booking.status === 'active' ? 'Active Ride' : 'Pending Prep';
                    
                    return `
                        <div class="booking-item-card glass-panel" id="booking-card-${booking.id}">
                            <img src="${booking.carImage}" alt="${booking.carMake}" class="booking-car-thumbnail">
                            
                            <div class="booking-item-details">
                                <span class="status-indicator ${statusClass}">${statusLabel}</span>
                                <h4 style="margin-top:8px;">${booking.carMake} ${booking.carModel}</h4>
                                <div class="booking-meta-chips">
                                    <span class="meta-chip"><i data-lucide="map-pin"></i> ${booking.pickupLoc}</span>
                                    <span class="meta-chip"><i data-lucide="calendar"></i> Pickup: ${booking.pickupDate}</span>
                                    <span class="meta-chip"><i data-lucide="clock"></i> Duration: ${booking.duration} days</span>
                                    <span class="meta-chip"><i data-lucide="tag"></i> Ref: #${booking.refCode}</span>
                                </div>
                            </div>

                            <div class="booking-item-actions">
                                <strong style="font-size:1.3rem; color:var(--text-primary);">$${booking.grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
                                
                                <div class="countdown-box" id="dashboard-timer-${booking.id}">
                                    <i data-lucide="hourglass"></i> Prep countdown: <span>00:05:00</span>
                                </div>

                                <button class="btn btn-secondary btn-cancel-booking" data-booking-id="${booking.id}" style="padding:6px 14px; font-size:0.85rem; color:var(--danger); border-color:rgba(239,68,68,0.2);">
                                    <i data-lucide="trash-2"></i> Cancel Simulation
                                </button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;

        if (window.lucide) window.lucide.createIcons();

        // Hook cancellations
        document.querySelectorAll('.btn-cancel-booking').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const bookingId = parseInt(e.currentTarget.getAttribute('data-booking-id'));
                cancelBooking(bookingId);
            });
        });

        // Re-align and trigger current live counters on dashboard cards
        appState.bookings.forEach(booking => {
            startReceiptPreparationTimer(booking.id);
        });
    }

    function cancelBooking(bookingId) {
        if (!confirm("Are you sure you want to cancel this simulated car rental? All parameters will be reset.")) {
            return;
        }

        // Clean intervals
        if (appState.countdownIntervals[bookingId]) {
            clearInterval(appState.countdownIntervals[bookingId]);
            delete appState.countdownIntervals[bookingId];
        }

        // Filter arrays
        appState.bookings = appState.bookings.filter(b => b.id !== bookingId);
        localStorage.setItem('veloce-bookings', JSON.stringify(appState.bookings));

        // Re-renders
        renderFleet();
        renderDashboardBookings();
        updateBookingBadge();
    }

    function startReceiptPreparationTimer(bookingId) {
        // Avoid duplications
        if (appState.countdownIntervals[bookingId]) return;

        const booking = appState.bookings.find(b => b.id === bookingId);
        if (!booking) return;

        let secondsRemaining = booking.prepCountdown || 300;

        const updateDisplay = () => {
            const minutes = Math.floor(secondsRemaining / 60);
            const seconds = secondsRemaining % 60;
            const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

            // Update receipt if active
            if (el.receiptCountdown && appState.wizardActiveCar && appState.wizardActiveCar.id === booking.carId && appState.wizardStep === 4) {
                el.receiptCountdown.innerHTML = `Your car will be ready in <strong>${timeString}</strong>`;
            }

            // Update Dashboard node
            const dbTimerSpan = document.querySelector(`#dashboard-timer-${bookingId} span`);
            if (dbTimerSpan) {
                dbTimerSpan.textContent = timeString;
            }
        };

        updateDisplay();

        appState.countdownIntervals[bookingId] = setInterval(() => {
            secondsRemaining--;
            
            // Sync with memory
            const idx = appState.bookings.findIndex(b => b.id === bookingId);
            if (idx !== -1) {
                appState.bookings[idx].prepCountdown = secondsRemaining;
                
                if (secondsRemaining <= 0) {
                    appState.bookings[idx].status = 'active';
                    appState.bookings[idx].prepCountdown = 0;
                    
                    clearInterval(appState.countdownIntervals[bookingId]);
                    delete appState.countdownIntervals[bookingId];
                    
                    localStorage.setItem('veloce-bookings', JSON.stringify(appState.bookings));
                    renderDashboardBookings();
                } else {
                    // Update visuals
                    updateDisplay();
                }
            } else {
                // If booking deleted
                clearInterval(appState.countdownIntervals[bookingId]);
                delete appState.countdownIntervals[bookingId];
            }
        }, 1000);
    }

    function updateBookingBadge() {
        const count = appState.bookings.length;
        if (count > 0) {
            el.navBookingBadge.textContent = count;
            el.navBookingBadge.classList.add('visible');
        } else {
            el.navBookingBadge.classList.remove('visible');
        }
    }

    // ----------------------------------------------------------------------
    // 11. Customer Testimonials & Dynamic Reviews Submission
    // ----------------------------------------------------------------------
    function renderReviews() {
        if (!el.reviewsScrollList) return;

        // Calculate averages
        const sum = appState.reviews.reduce((acc, r) => acc + r.rating, 0);
        const avg = sum / appState.reviews.length;

        el.reviewsAvgScore.textContent = avg.toFixed(1);
        el.reviewsTotalCount.textContent = `Based on ${appState.reviews.length} verified customer reviews`;

        // Render average stars
        let starHTML = "";
        const fullStars = Math.floor(avg);
        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                starHTML += `<i data-lucide="star" style="color:var(--warning); fill:var(--warning); width:20px; height:20px;"></i>`;
            } else {
                starHTML += `<i data-lucide="star" style="color:var(--text-muted); width:20px; height:20px;"></i>`;
            }
        }
        el.reviewsAvgStars.innerHTML = starHTML;

        // Render reviews list
        el.reviewsScrollList.innerHTML = appState.reviews.map(r => {
            let userStars = "";
            for (let i = 1; i <= 5; i++) {
                if (i <= r.rating) {
                    userStars += `<i data-lucide="star" class="fill"></i>`;
                } else {
                    userStars += `<i data-lucide="star" class="muted"></i>`;
                }
            }

            return `
                <div class="glass-card review-item-card" style="margin-bottom:12px;">
                    <div class="review-card-head">
                        <span class="reviewer-name">${escapeHTML(r.name)}</span>
                        <div class="reviewer-stars">${userStars}</div>
                    </div>
                    <p class="review-body">"${escapeHTML(r.text)}"</p>
                </div>
            `;
        }).join('');

        if (window.lucide) window.lucide.createIcons();
    }

    function handleReviewSubmit(e) {
        e.preventDefault();
        
        const name = el.reviewNameInput.value.trim();
        const text = el.reviewTextInput.value.trim();
        
        const selectedStarBtn = el.reviewStarsSelector.querySelector('.star-option.selected:last-child');
        const rating = selectedStarBtn ? parseInt(selectedStarBtn.getAttribute('data-value')) : 5;

        if (!name || !text) return;

        // Push new review object
        appState.reviews.unshift({ name, rating, text });
        
        // Reset fields
        el.reviewNameInput.value = "";
        el.reviewTextInput.value = "";
        
        // Reset star selectors visual to 5
        setStarRatingSelection(5);

        // Re-render
        renderReviews();
        alert("Thank you Alexis! Your real-time customer case testimonial has been added to our satisfaction feed.");
    }

    function setStarRatingSelection(val) {
        const stars = el.reviewStarsSelector.querySelectorAll('.star-option');
        stars.forEach(s => {
            const starVal = parseInt(s.getAttribute('data-value'));
            if (starVal <= val) {
                s.classList.add('selected');
            } else {
                s.classList.remove('selected');
            }
        });
    }

    // ----------------------------------------------------------------------
    // 12. Simulated Support Chatbot Engine
    // ----------------------------------------------------------------------
    const FAQ_RESPONSES = {
        age: "Veloce requires all primary operators to be <strong>21 years of age or older</strong> with a valid driver license. Drivers aged 21-24 are eligible to rent but are subject to a young driver premium of $25/day to offset specialized auto risk coverage tiers.",
        insurance: "Our rentals include a **Basic Liability Protection plan** with local state compliance. However, we highly suggest selecting our **Premium Full Protection ($35/day)** or **Ultra Zero-Deductible ($55/day)** policies during Step 2 of checkout to cover absolute vehicle damages, theft, and mechanical mishaps.",
        cancel: "We allow **100% free cancellations and modifications** in our simulation dashboard. If you need to stop a current booking simulation, simple click the 'Cancel Simulation' button on your active dashboard card.",
        deposit: "A simulated security authorization hold ($500 for standard EVs, $1,500 for high-performance sports cars) is placed on your card during pickup. This hold is fully released and returned instantly upon vehicle inspection at return."
    };

    function initializeChatMessages() {
        el.chatbotMessagesContainer.innerHTML = "";
        
        // Initial bot greeting
        pushChatBubble("bot", "Greetings! I am VeloceBot, your real-time rental coordinator. Need quick answers regarding driver age, insurance plans, security deposit authorizations, or cancellation structures?");
    }

    function pushChatBubble(sender, text) {
        const bubble = document.createElement('div');
        bubble.classList.add('chat-bubble', sender === 'bot' ? 'chat-bot' : 'chat-user');
        bubble.innerHTML = text;

        el.chatbotMessagesContainer.appendChild(bubble);
        el.chatbotMessagesContainer.scrollTop = el.chatbotMessagesContainer.scrollHeight;
    }

    function handleChatbotSubmit(e) {
        if (e) e.preventDefault();
        
        const userMsg = el.chatbotUserMsg.value.trim();
        if (!userMsg) return;

        pushChatBubble("user", escapeHTML(userMsg));
        el.chatbotUserMsg.value = "";

        // Trigger bot response logic
        processBotResponse(userMsg);
    }

    function processBotResponse(queryText) {
        // Show Typing Indicator bubble
        const typingIndicator = document.createElement('div');
        typingIndicator.classList.add('typing-bubble');
        typingIndicator.id = 'chatbot-typing-bubble';
        typingIndicator.innerHTML = `
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
        `;
        el.chatbotMessagesContainer.appendChild(typingIndicator);
        el.chatbotMessagesContainer.scrollTop = el.chatbotMessagesContainer.scrollHeight;

        const normalized = queryText.toLowerCase();
        let answer = "I apologize, I didn't quite capture that scenario query. Feel free to click one of our automated policy question pills below for instant guidelines, or ask about age requirements, full insurance options, or security hold rules!";

        if (normalized.includes('age') || normalized.includes('old') || normalized.includes('young')) {
            answer = FAQ_RESPONSES.age;
        } else if (normalized.includes('insurance') || normalized.includes('coverage') || normalized.includes('protect')) {
            answer = FAQ_RESPONSES.insurance;
        } else if (normalized.includes('cancel') || normalized.includes('refund') || normalized.includes('return')) {
            answer = FAQ_RESPONSES.cancel;
        } else if (normalized.includes('deposit') || normalized.includes('hold') || normalized.includes('credit')) {
            answer = FAQ_RESPONSES.deposit;
        } else if (normalized.includes('hello') || normalized.includes('hi ') || normalized.includes('hey')) {
            answer = "Hello there! How can Veloce help elevate your travel scenario today? Ask me about our age policies, roadside assistance add-ons, or custom checkout steps!";
        }

        // Animate realistic delay
        setTimeout(() => {
            const indicator = document.getElementById('chatbot-typing-bubble');
            if (indicator) indicator.remove();

            pushChatBubble("bot", answer);
        }, 1000);
    }

    // Direct interface for FAQ buttons
    window.openChatWithFAQ = function(faqKey) {
        // Open Bot Window
        el.chatbotWindow.classList.add('open');
        
        // Trigger automated simulation input
        pushChatBubble("user", `Requesting FAQ: ${faqKey.toUpperCase()} Info`);
        
        // Process
        processBotResponse(faqKey);
    };

    // ----------------------------------------------------------------------
    // 13. Event Registrations & Route Bindings
    // ----------------------------------------------------------------------
    function registerGlobalEventListeners() {
        // Theme button click
        el.themeToggle.addEventListener('click', toggleTheme);

        // Mobile burger menu
        el.mobileMenuToggle.addEventListener('click', () => {
            el.navMenu.classList.toggle('open');
        });

        // Smooth scroll section highlighting
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                el.themeToggle.closest('.navbar').classList.add('scrolled');
            } else {
                // Keep background color glassmorphism since navbar is set scrolled by default
                // Keep it scrolled for cleaner look
            }
        });

        // Quick Search Button
        el.btnQuickSearch.addEventListener('click', () => {
            // Apply parameters directly
            const selectedCat = el.searchCarType.value;
            appState.activeCategory = selectedCat === 'all' ? 'all' : selectedCat;
            
            // Highlight Tab
            document.querySelectorAll('.filter-tab').forEach(tab => {
                if (tab.getAttribute('data-category') === appState.activeCategory) {
                    tab.classList.add('active');
                } else {
                    tab.classList.remove('active');
                }
            });

            // Smooth Scroll
            navigateToSection('fleet');
            
            // Trigger fleet render
            renderFleet();
        });

        // Fleet Search text listener
        el.fleetSearchInput.addEventListener('input', (e) => {
            appState.searchQuery = e.target.value;
            renderFleet();
        });

        // Fleet Sort selector listener
        el.fleetSortSelect.addEventListener('change', (e) => {
            appState.sortBy = e.target.value;
            renderFleet();
        });

        // Category Filter tabs listener
        document.querySelectorAll('.filter-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
                e.currentTarget.classList.add('active');
                
                appState.activeCategory = e.currentTarget.getAttribute('data-category');
                renderFleet();
            });
        });

        // Wizard Overlay exit
        el.btnCloseModal.addEventListener('click', closeBookingWizard);
        el.bookingModalOverlay.addEventListener('click', (e) => {
            if (e.target === el.bookingModalOverlay) closeBookingWizard();
        });

        // Wizard navigation buttons
        el.btnWizardNext.addEventListener('click', navigateWizardNext);
        el.btnWizardBack.addEventListener('click', navigateWizardBack);

        // Wizard Dynamic inputs change listener for live pricing updates
        el.modalPickupDate.addEventListener('change', updateBookingPriceEstimates);
        el.modalDropoffDate.addEventListener('change', updateBookingPriceEstimates);
        el.modalDriverAge.addEventListener('change', updateBookingPriceEstimates);
        el.modalInsuranceTier.addEventListener('change', updateBookingPriceEstimates);

        // Optional Addons card click toggles
        document.querySelectorAll('.addon-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const cardNode = e.currentTarget;
                const addonKey = cardNode.getAttribute('data-addon');

                if (appState.selectedAddons.has(addonKey)) {
                    appState.selectedAddons.delete(addonKey);
                    cardNode.classList.remove('selected');
                } else {
                    appState.selectedAddons.add(addonKey);
                    cardNode.classList.add('selected');
                }

                // Trigger price estimates redraw
                updateBookingPriceEstimates();
            });
        });

        // Real-Time Payment Card reflection listeners
        el.ccHolderInput.addEventListener('input', (e) => {
            el.ccHolderDisp.textContent = e.target.value.toUpperCase() || "VALID NAME";
        });

        el.ccNumberInput.addEventListener('input', (e) => {
            let formatted = e.target.value.replace(/\D/g, '');
            formatted = formatted.match(/.{1,4}/g)?.join(' ') || '';
            e.target.value = formatted;
            el.ccNumberDisp.textContent = formatted || "•••• •••• •••• ••••";
        });

        el.ccExpiryInput.addEventListener('input', (e) => {
            let formatted = e.target.value.replace(/\D/g, '');
            if (formatted.length > 2) {
                formatted = formatted.substring(0, 2) + '/' + formatted.substring(2, 4);
            }
            e.target.value = formatted;
            el.ccExpiryDisp.textContent = formatted || "MM/YY";
        });

        // Credit Card flip actions on CVV focusing
        el.ccCvvInput.addEventListener('focus', () => {
            el.creditCardVisual.classList.add('flipped');
        });
        el.ccCvvInput.addEventListener('blur', () => {
            el.creditCardVisual.classList.remove('flipped');
        });
        el.ccCvvInput.addEventListener('input', (e) => {
            const rawVal = e.target.value.replace(/\D/g, '');
            e.target.value = rawVal;
            el.ccCvvDisp.textContent = rawVal || "•••";
        });

        // Reviews Star selector clicks
        el.reviewStarsSelector.querySelectorAll('.star-option').forEach(star => {
            star.addEventListener('click', (e) => {
                const val = parseInt(e.currentTarget.getAttribute('data-value'));
                setStarRatingSelection(val);
            });
        });

        // Reviews form submission
        el.formSubmitReview.addEventListener('submit', handleReviewSubmit);

        // Chatbot Widget toggle panel
        el.chatbotTriggerBtn.addEventListener('click', () => {
            el.chatbotWindow.classList.toggle('open');
        });

        el.chatbotCloseBtn.addEventListener('click', () => {
            el.chatbotWindow.classList.remove('open');
        });

        // Chatbot form submit
        el.chatbotInputForm.addEventListener('submit', handleChatbotSubmit);

        // Chatbot FAQ Quick pill triggers
        el.chatbotFaqQuickpills.querySelectorAll('.faq-pill').forEach(pill => {
            pill.addEventListener('click', (e) => {
                const faqKey = e.currentTarget.getAttribute('data-faq');
                window.openChatWithFAQ(faqKey);
            });
        });
    }

    // Custom Section Navigation routing
    window.navigateToSection = function(sectionId) {
        // Toggle Nav Links visually
        document.querySelectorAll('.nav-links a').forEach(link => {
            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Mobile menu cleanup
        el.navMenu.classList.remove('open');

        // Smooth scroll anchor target
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // Helper: Escapes potentially hazardous user inputs
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }

    // ----------------------------------------------------------------------
    // 14. Initial Trigger Run
    // ----------------------------------------------------------------------
    init();
});

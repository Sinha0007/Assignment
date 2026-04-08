/**
 * Component Loader
 */
async function loadComponents() {
    const components = [
        { id: 'header-container', file: 'components/header.html' },
        { id: 'hero-container', file: 'components/hero.html' },
        { id: 'specs-container', file: 'components/specs.html' },
        { id: 'features-container', file: 'components/features.html' },
        { id: 'faq-container', file: 'components/faq.html' },
        { id: 'industries-container', file: 'components/industries.html' },
        { id: 'process-container', file: 'components/process.html' },
        { id: 'testimonials-container', file: 'components/testimonials.html' },
        { id: 'portfolio-container', file: 'components/portfolio.html' },
        { id: 'resources-container', file: 'components/resources.html' },
        { id: 'cta-container', file: 'components/cta.html' },
        { id: 'footer-container', file: 'components/footer.html' },
        { id: 'datasheet-modal-container', file: 'components/datasheet-modal.html' },
        { id: 'callback-modal-container', file: 'components/callback-modal.html' }
    ];

    for (const comp of components) {
        const el = document.getElementById(comp.id);
        if (el) {
            try {
                const response = await fetch(comp.file);
                const html = await response.text();
                el.outerHTML = html;
            } catch (error) {
                console.error(`Error loading ${comp.file}:`, error);
            }
        }
    }

    initializeApp();
}

document.addEventListener('DOMContentLoaded', loadComponents);

function initializeApp() {
    initGallery();
    initZoom();
    initFAQ();
    initIndustriesCarousel();
    initProcess();
    initTestimonials();
    initModals();
}

/**
 * Image Zoom Logic
 */
function initZoom() {
    const mainImageContainer = document.querySelector('.main-image');
    const featuredImage = document.getElementById('featured-image');
    const lens = document.getElementById('zoom-lens');
    const preview = document.getElementById('zoom-preview');

    if (!mainImageContainer || !featuredImage || !lens || !preview) return;

    mainImageContainer.addEventListener('mousemove', moveLens);
    mainImageContainer.addEventListener('mouseenter', () => {
        preview.style.display = 'block';
        lens.style.display = 'block';
    });
    mainImageContainer.addEventListener('mouseleave', () => {
        preview.style.display = 'none';
        lens.style.display = 'none';
    });

    function moveLens(e) {
        const rect = mainImageContainer.getBoundingClientRect();
        
        // Calculate position
        let x = e.clientX - rect.left - (lens.offsetWidth / 2);
        let y = e.clientY - rect.top - (lens.offsetHeight / 2);

        // Padding constraints
        if (x > rect.width - lens.offsetWidth) x = rect.width - lens.offsetWidth;
        if (x < 0) x = 0;
        if (y > rect.height - lens.offsetHeight) y = rect.height - lens.offsetHeight;
        if (y < 0) y = 0;

        lens.style.left = x + "px";
        lens.style.top = y + "px";

        // Calculate zoom ratio
        const cx = preview.offsetWidth / lens.offsetWidth;
        const cy = preview.offsetHeight / lens.offsetHeight;

        preview.style.backgroundImage = "url('" + featuredImage.src + "')";
        preview.style.backgroundSize = (rect.width * cx) + "px " + (rect.height * cy) + "px";
        preview.style.backgroundPosition = "-" + (x * cx) + "px -" + (y * cy) + "px";
    }
}

/**
 * Minimal Gallery Logic
 */
function initGallery() {
    const featuredImage = document.getElementById('featured-image');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    if (!featuredImage || !thumbnails.length) return;

    let currentIndex = 0;

    const updateGallery = (index) => {
        if (index < 0) index = thumbnails.length - 1;
        if (index >= thumbnails.length) index = 0;

        currentIndex = index;

        thumbnails.forEach(t => t.classList.remove('active'));
        thumbnails[currentIndex].classList.add('active');

        const newSrc = thumbnails[currentIndex].getAttribute('data-src');
        if (newSrc) {
            featuredImage.src = newSrc;
        }
    };

    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => updateGallery(index));
    });

    if (prevBtn) {
        prevBtn.addEventListener('click', () => updateGallery(currentIndex - 1));
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => updateGallery(currentIndex + 1));
    }
}

/* ==========================================================================
   FAQ Accordion
   ========================================================================== */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            faqItems.forEach(i => i.classList.remove('active'));

            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    const catalogueBtn = document.getElementById('catalogue-btn');
    const catalogueEmail = document.getElementById('catalogue-email');

    if (catalogueBtn && catalogueEmail) {
        catalogueBtn.addEventListener('click', () => {
            const email = catalogueEmail.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!email || !emailRegex.test(email)) {
                catalogueEmail.style.borderColor = '#EF4444';
                catalogueEmail.focus();
                return;
            }

            catalogueEmail.style.borderColor = '#22C55E';
            catalogueBtn.textContent = '✓ Request Sent!';
            catalogueBtn.style.background = '#16A34A';
            catalogueBtn.disabled = true;

            setTimeout(() => {
                catalogueEmail.value = '';
                catalogueEmail.style.borderColor = '';
                catalogueBtn.textContent = 'Request Catalogue';
                catalogueBtn.style.background = '';
                catalogueBtn.disabled = false;
            }, 3000);
        });

        catalogueEmail.addEventListener('input', () => {
            catalogueEmail.style.borderColor = '';
        });
    }
}

/* ==========================================================================
   Industries Carousel
   ========================================================================== */
function initIndustriesCarousel() {
    const track = document.getElementById('industries-track');
    const prevBtn = document.getElementById('ind-prev');
    const nextBtn = document.getElementById('ind-next');

    if (!track) return;

    const scrollAmount = 436;

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
    }
}

/* ==========================================================================
   Manufacturing Process Section JS
   ========================================================================== */
function initProcess() {
  const processData = [
    {
      title: "High-Grade Raw Material Selection",
      desc: "Vacuum sizing tanks ensure precise outer diameter and consistency across the entire pipe length.",
      points: ["PE100 grade material", "Optimal molecular weight distribution"],
      images: ["assets/b2bbeacab99354ed8115ebeb93ea4f25afce46fb.jpg", "assets/e02cb91ee01c23b529d6da08ceedd74635f8a044.png"]
    },
    {
      title: "Precision Extrusion Engine",
      desc: "State-of-the-art extruders melt the raw material uniformly for a continuous, strong pipe structure.",
      points: ["Uniform melt temperatures", "High output volume processing"],
      images: ["assets/e02cb91ee01c23b529d6da08ceedd74635f8a044.png", "assets/b2bbeacab99354ed8115ebeb93ea4f25afce46fb.jpg"]
    },
    {
      title: "Vacuum Cooling & Sizing",
      desc: "Extruded pipes enter vacuum cooling tanks for rapid temperature reduction and perfect roundness.",
      points: ["Controlled rapid cooling", "Exact dimensional retention"],
      images: ["assets/b2bbeacab99354ed8115ebeb93ea4f25afce46fb.jpg", "assets/e02cb91ee01c23b529d6da08ceedd74635f8a044.png"]
    },
    {
      title: "Wall Thickness Sizing",
      desc: "Advanced ultrasonic sensors constantly monitor wall thickness to guarantee zero-tolerance adherence.",
      points: ["Real-time ultrasonic tracking", "Automated alignments"],
      images: ["assets/e02cb91ee01c23b529d6da08ceedd74635f8a044.png", "assets/b2bbeacab99354ed8115ebeb93ea4f25afce46fb.jpg"]
    },
    {
      title: "Comprehensive Quality Control",
      desc: "Each production batch undergoes intensive testing for pressure, impact, and thermal resistance capabilities.",
      points: ["Hydrostatic pressure tests", "Tensile strength verified"],
      images: ["assets/b2bbeacab99354ed8115ebeb93ea4f25afce46fb.jpg", "assets/e02cb91ee01c23b529d6da08ceedd74635f8a044.png"]
    },
    {
      title: "Automated Laser Marking",
      desc: "Continuous indelible laser marking traces manufacturing dates, batches, and specific material grades.",
      points: ["Permanent, legible marking", "End-to-end pipe traceability"],
      images: ["assets/e02cb91ee01c23b529d6da08ceedd74635f8a044.png", "assets/b2bbeacab99354ed8115ebeb93ea4f25afce46fb.jpg"]
    },
    {
      title: "Planetary Dust-Free Cutting",
      desc: "Automated planetary saws slice the pipes accurately without generating harmful dust or jagged edges.",
      points: ["Perfect 90-degree clean cuts", "Debris-free pipe interiors"],
      images: ["assets/b2bbeacab99354ed8115ebeb93ea4f25afce46fb.jpg", "assets/e02cb91ee01c23b529d6da08ceedd74635f8a044.png"]
    },
    {
      title: "Coiling & Custom Packaging",
      desc: "Smaller pipes are neatly coiled while large diameters are strapped securely for safe deployment.",
      points: ["UV resistant protective strapping", "Space-optimized bulk packaging"],
      images: ["assets/e02cb91ee01c23b529d6da08ceedd74635f8a044.png", "assets/b2bbeacab99354ed8115ebeb93ea4f25afce46fb.jpg"]
    }
  ];

  const tabs = document.querySelectorAll(".process-tabs .tab");
  const processContent = document.getElementById("process-content");
  
  const uiTitle = document.getElementById("process-title");
  const uiDesc = document.getElementById("process-desc");
  const uiPoints = document.getElementById("process-points");
  const uiImg = document.getElementById("process-img");

  const prevBtn = document.getElementById("slider-prev");
  const nextBtn = document.getElementById("slider-next");

  if (!tabs.length || !processContent || !uiTitle || !uiDesc || !uiPoints || !uiImg) return;

  let currentTabIndex = 0;
  let currentSliderIndex = 0;

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      if (currentTabIndex === index) return; 

      document.querySelector(".process-tabs .tab.active")?.classList.remove("active");
      tab.classList.add("active");

      currentTabIndex = index;
      currentSliderIndex = 0; 

      processContent.classList.add("fade-out");

      setTimeout(() => {
        const data = processData[index];

        uiTitle.textContent = data.title;
        uiDesc.textContent = data.desc;

        uiPoints.innerHTML = data.points
          .map(point => `
            <div class="point">
              <img src="assets/icons/check-circle.svg" alt="Check" />
              <span>${point}</span>
            </div>
          `).join("");

        uiImg.src = data.images[0]; 

        processContent.classList.remove("fade-out");
      }, 300);
    });
  });

  const cycleImage = (direction) => {
    const data = processData[currentTabIndex];
    
    if (direction === 'next') {
      currentSliderIndex = (currentSliderIndex + 1) % data.images.length;
    } else {
      currentSliderIndex = (currentSliderIndex - 1 + data.images.length) % data.images.length;
    }

    uiImg.style.opacity = "0.5";
    setTimeout(() => {
      uiImg.src = data.images[currentSliderIndex];
      uiImg.style.opacity = "1";
    }, 150);
  };

  if(prevBtn) prevBtn.addEventListener("click", () => cycleImage('prev'));
  if(nextBtn) nextBtn.addEventListener("click", () => cycleImage('next'));
}

/* ==========================================================================
   Testimonials Carousel Section JS
   ========================================================================== */
function initTestimonials() {
  const track = document.querySelector(".testimonials-track");
  const prevBtn = document.getElementById("testi-prev");
  const nextBtn = document.getElementById("testi-next");

  if (!track) return;

  const getScrollAmount = () => {
    const card = document.querySelector(".testimonial-card");
    return card ? card.offsetWidth + 24 : 444; 
  };

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      track.scrollBy({ left: getScrollAmount(), behavior: "smooth" });
      resetAutoScroll(); 
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
        track.scrollBy({ left: -getScrollAmount(), behavior: "smooth" });
        resetAutoScroll();
    });
  }

  let autoScrollInterval;
  let isHovered = false;

  const startAutoScroll = () => {
    autoScrollInterval = setInterval(() => {
      if (isHovered) return; 
      
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 5) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: getScrollAmount(), behavior: "smooth" });
      }
    }, 4000); 
  };

  const resetAutoScroll = () => {
    clearInterval(autoScrollInterval);
    startAutoScroll();
  };

  startAutoScroll();

  track.addEventListener("mouseenter", () => isHovered = true);
  track.addEventListener("mouseleave", () => isHovered = false);

  track.addEventListener("touchstart", () => isHovered = true, { passive: true });
  track.addEventListener("touchend", () => {
    setTimeout(() => { isHovered = false; }, 1500); 
  });
}

/* ==========================================================================
   Datasheet Modal functionality
   ========================================================================== */
function initModals() {
    const datasheetModal = document.getElementById("datasheet-modal");
    const openModalBtns = document.querySelectorAll(".download-btn");
    const closeModalBtn = document.getElementById("datasheet-modal-close");
    const emailInput = document.getElementById("datasheet-email");
    const actionBtn = document.getElementById("datasheet-download-action");

    if (datasheetModal && closeModalBtn && emailInput && actionBtn) {
        // Open modal
        openModalBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                datasheetModal.classList.add("open");
            });
        });

        const closeModal = () => {
            datasheetModal.classList.remove("open");
            setTimeout(() => {
                emailInput.value = "";
                actionBtn.disabled = true;
            }, 300);
        };

        closeModalBtn.addEventListener("click", closeModal);

        datasheetModal.addEventListener("click", (e) => {
            if (e.target === datasheetModal) {
                closeModal();
            }
        });

        emailInput.addEventListener("input", () => {
            const emailValue = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (emailRegex.test(emailValue)) {
                actionBtn.disabled = false;
            } else {
                actionBtn.disabled = true;
            }
        });

        actionBtn.addEventListener("click", () => {
            if (!actionBtn.disabled) {
                const originalText = actionBtn.innerHTML;
                actionBtn.innerHTML = `
                    <span style="display:flex;align-items:center;padding:2px 0;">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin-right: 6px;">
                            <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="white" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </span>
                    <span>Sent!</span>
                `;
                actionBtn.style.background = "#10B981"; 
                actionBtn.style.color = "#FFFFFF";

                setTimeout(() => {
                    closeModal();
                    setTimeout(() => {
                        actionBtn.innerHTML = originalText;
                        actionBtn.style.background = ""; 
                    }, 300);
                }, 1000);
            }
        });
    }

    // Call Back Modal
    const callbackModal = document.getElementById("callback-modal");
    const requestQuoteBtns = Array.from(document.querySelectorAll('.cta-btn, .btn-primary')).filter(btn => btn.textContent.toLowerCase().includes('quote'));
    const closeCallbackBtn = document.getElementById("callback-modal-close");
    const callbackActionBtn = document.getElementById("callback-submit-action");

    if (callbackModal && closeCallbackBtn && requestQuoteBtns.length > 0) {
        requestQuoteBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                callbackModal.classList.add("open");
            });
        });

        const closeCallbackModal = () => {
            callbackModal.classList.remove("open");
        };

        closeCallbackBtn.addEventListener("click", closeCallbackModal);

        callbackModal.addEventListener("click", (e) => {
            if (e.target === callbackModal) {
                closeCallbackModal();
            }
        });

        if (callbackActionBtn) {
            callbackActionBtn.addEventListener("click", () => {
                const originalText = callbackActionBtn.innerHTML;
                callbackActionBtn.innerHTML = `
                    <span>Sent!</span>
                `;
                callbackActionBtn.style.background = "#10B981";

                setTimeout(() => {
                    closeCallbackModal();
                    setTimeout(() => {
                        callbackActionBtn.innerHTML = originalText;
                        callbackActionBtn.style.background = "";
                    }, 300);
                }, 1000);
            });
        }
    }
}



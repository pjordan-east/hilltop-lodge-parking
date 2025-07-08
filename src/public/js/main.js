document.addEventListener("DOMContentLoaded", () => {
  // === Helpers ===
  const setStyles = (el, styles) => {
    Object.assign(el.style, styles);
  };

  // === Mobile Nav Toggle ===
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mobileNav");

  if (toggle && nav) {
    const bars = toggle.querySelectorAll(".bar");
    let open = false;
    let isDesktop = window.innerWidth >= 768;

    const openMenu = () => {
      setStyles(nav, { display: "block" });
      requestAnimationFrame(() => {
        nav.style.height = `${nav.scrollHeight}px`;
      });
      bars[0].style.transform = "rotate(45deg)";
      bars[0].style.top = "14px";
      bars[1].style.opacity = "0";
      bars[2].style.transform = "rotate(-45deg)";
      bars[2].style.top = "14px";
      open = true;
    };

    const closeMenu = () => {
      nav.style.height = `${nav.scrollHeight}px`;
      requestAnimationFrame(() => {
        nav.style.height = "0px";
      });
      setTimeout(() => (nav.style.display = "none"), 500);
      bars[0].style.transform = "rotate(0)";
      bars[0].style.top = "8px";
      bars[1].style.opacity = "1";
      bars[2].style.transform = "rotate(0)";
      bars[2].style.top = "20px";
      open = false;
    };

    const updateNavOnResize = () => {
      const nowDesktop = window.innerWidth >= 768;
      if (nowDesktop !== isDesktop) {
        isDesktop = nowDesktop;
        isDesktop
          ? setStyles(nav, { display: "block", height: "auto" })
          : closeMenu();
      }
    };

    isDesktop
      ? setStyles(nav, { display: "block", height: "auto" })
      : setStyles(nav, { display: "none", height: "0px" });

    toggle.addEventListener("click", () => (open ? closeMenu() : openMenu()));
    window.addEventListener("resize", updateNavOnResize);
  }

  // === Quote Carousel ===
  const carousel = document.getElementById("quoteCarousel");
  const dots = document.querySelectorAll("#quoteDots .dot");

  if (carousel && dots.length) {
    let index = 0;
    const slideCount = dots.length;

    const goToSlide = (i) => {
      carousel.style.transform = `translateX(-${i * 100}vw)`;
      dots.forEach((dot) => dot.classList.remove("bg-ttxt"));
      dots[i].classList.add("bg-ttxt");
    };

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        index = i;
        goToSlide(index);
      });
    });

    goToSlide(index);
    setInterval(() => {
      index = (index + 1) % slideCount;
      goToSlide(index);
    }, 8000);
  }

  // === Quote Edit Toggle ===
  const colM = document.getElementById("col-m");
  const colL = document.getElementById("col-l");
  const colR = document.getElementById("col-r");
  const editBtn = document.getElementById("editQuoteBtn");
  const formContainer = document.getElementById("quoteEditForm");

  let isOpen = false;

  if (editBtn && formContainer) {
    editBtn.addEventListener("click", () => {
      isOpen = !isOpen;
      formContainer.style.maxHeight = isOpen
        ? `${formContainer.scrollHeight}px`
        : "0";

      colM.classList.toggle("xs:flex", !isOpen);
      colM.classList.toggle("xxxs:flex", isOpen);

      colL.classList.toggle("xxxs:basis-[70%]", !isOpen);
      colL.classList.toggle("xxxs:basis-[90%]", isOpen);

      colR.classList.toggle("xxxs:basis-[30%]", !isOpen);
      colR.classList.toggle("xxxs:basis-[10%]", isOpen);

      editBtn.classList.toggle("bg-reQtBtn", !isOpen);
      editBtn.classList.toggle("hover:bg-submitBgHvr", !isOpen);
      editBtn.classList.toggle("w-full", !isOpen);

      editBtn.classList.toggle("bg-red-600", isOpen);
      editBtn.classList.toggle("hover:bg-red-700", isOpen);
      editBtn.classList.toggle("w-[40px]", isOpen);

      editBtn.innerHTML = isOpen
        ? `<span class="text-white transition duration-300 ease-in-out">✖</span>`
        : `Edit Quote`;
    });
  }

  // === Flatpickr Date Handling ===
  const arrDateInput = document.getElementById("arrDate");
  const retDateInput = document.getElementById("retDate");

  let userSelectedRetDate = false;

  if (arrDateInput && retDateInput && typeof flatpickr !== "undefined") {
    const retPicker = flatpickr(retDateInput, {
      dateFormat: "Y-m-d",
      onChange: () => (userSelectedRetDate = true),
    });

    flatpickr(arrDateInput, {
      dateFormat: "Y-m-d",
      onChange: (selectedDates) => {
        if (selectedDates.length > 0 && !userSelectedRetDate) {
          const arrDate = selectedDates[0];
          const retDate = new Date(arrDate);
          retDate.setDate(retDate.getDate() + 7);
          retDateInput.value = retPicker.formatDate(retDate, "Y-m-d");
          retPicker.setDate(retDate, true);
        }
      },
    });
  }

  const errorElement = document.querySelector(".scroll-target");
  if (errorElement) {
    errorElement.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

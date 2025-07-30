const resizeQuoteEditForm = () => {
  const wrapper = document.getElementById("quoteEditForm");
  if (!wrapper) return;

  wrapper.style.maxHeight = "none";
  const needed = wrapper.scrollHeight + "px";
  wrapper.style.maxHeight = needed;
};

window.addEventListener("pageshow", () => {
  // Remove any lingering spinners from all submit buttons
  document.querySelectorAll("button .spinner").forEach((spinner) => {
    spinner.remove();
  });

  // Re-enable buttons in case they were disabled
  document.querySelectorAll("button:disabled").forEach((button) => {
    button.disabled = false;
    button.classList.remove("opacity-50", "cursor-not-allowed");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  // === Helpers ===
  const setStyles = (el, styles) => {
    Object.assign(el.style, styles);
  };

  // === Cookies Consent ===
  const banner = document.getElementById("cookieBanner");
  const acceptBtn = document.getElementById("acceptCookies");

  if (banner && acceptBtn) {
    const consent = localStorage.getItem("cookie_consent");

    if (!consent || consent !== "accepted") {
      banner.classList.remove("hidden");
      banner.classList.add("flex");
    }

    acceptBtn.addEventListener("click", () => {
      localStorage.setItem("cookie_consent", "accepted");
      banner.classList.remove("flex");
      banner.classList.add("hidden");
    });
  }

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

  // === Button spinner ===
  function addSpinnerToButton(button) {
    if (!button || button.disabled) return;

    // Prevent duplicate spinners
    if (button.querySelector(".spinner")) return;

    const spinner = document.createElement("span");
    spinner.className =
      "spinner ml-2 inline-block w-4 h-4 border-2 border-[#ffffff] border-t-transparent rounded-full animate-spin";
    button.appendChild(spinner);

    button.disabled = true;
  }

  // Attach to all forms
  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      const button = event.submitter;

      // Defer to the next tick so validation handlers run first
      requestAnimationFrame(() => {
        const isValid = !form.querySelector(".border-errorBorder");
        if (isValid && button && button.tagName === "BUTTON") {
          addSpinnerToButton(button);
        }
      });
    });
  });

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

  const colM = document.getElementById("col-m");
  const colL = document.getElementById("col-l");
  const colR = document.getElementById("col-r");
  const editBtn = document.getElementById("editQuoteBtn");
  const quoteEditForm = document.getElementById("quoteEditForm");
  const editLabel = document.getElementById("editLabel");
  const cancelIcon = document.getElementById("cancelIcon");

  let isOpen = false;

  const editBtnClosed = document.getElementById("editQuoteBtnClosed");
  const editBtnOpen = document.getElementById("editQuoteBtnOpen");

  if (editBtnClosed && editBtnOpen && quoteEditForm) {
    const toggleEditForm = () => {
      isOpen = !isOpen;

      // Expand or collapse the quote edit form
      quoteEditForm.style.maxHeight = isOpen
        ? `${quoteEditForm.scrollHeight}px`
        : "0";

      // Responsive column adjustments
      colM.classList.toggle("xs:flex", !isOpen);
      colM.classList.toggle("xxxs:flex", isOpen);

      colL.classList.toggle("xxxs:basis-[70%]", !isOpen);
      colL.classList.toggle("xxxs:basis-[90%]", isOpen);

      colR.classList.toggle("xxxs:basis-[30%]", !isOpen);
      colR.classList.toggle("xxxs:basis-[10%]", isOpen);

      // Toggle visibility using Tailwind's hidden class
      editBtnClosed.classList.toggle("hidden", isOpen);
      editBtnOpen.classList.toggle("hidden", !isOpen);
    };

    editBtnClosed.addEventListener("click", toggleEditForm);
    editBtnOpen.addEventListener("click", toggleEditForm);
  }

  // === Flatpickr Date Handling ===
  const arrDateInput = document.getElementById("arrDate");
  const retDateInput = document.getElementById("retDate");

  let userSelectedRetDate = false;

  if (arrDateInput && retDateInput && typeof flatpickr !== "undefined") {
    const retPicker = flatpickr(retDateInput, {
      dateFormat: "Y-m-d",
      disableMobile: true, // ✅ this is the missing line
      onReady: () => {
        retDateInput.removeAttribute("style");
        retDateInput.classList.add("w-full", "max-w-full");
      },
      onChange: () => (userSelectedRetDate = true),
    });

    flatpickr(arrDateInput, {
      dateFormat: "Y-m-d",
      disableMobile: true,
      onReady: () => {
        arrDateInput.removeAttribute("style");
        arrDateInput.classList.add("w-full", "max-w-full");
      },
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

  // === Contact Form Validation ===
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    console.log("✅ contactForm script attached");

    contactForm.addEventListener("submit", function (e) {
      console.log("🚀 Form submitted");

      let hasError = false;
      let firstErrorId = null;

      const requiredFields = ["name", "email", "subject", "message"];
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // === Reset all error states
      requiredFields.forEach((id) => {
        const input = document.getElementById(id);
        const label = document.querySelector(`label[for="${id}"]`);
        const msg = document.getElementById(`${id}Msg`);

        console.log(`🔄 Resetting field: ${id}`);

        input?.classList.remove("border-errorBorder");
        input?.classList.add("border-inputBorder");
        label?.classList.remove("text-errorText");

        if (msg) {
          msg.remove();
        }
      });

      // === Validate each field
      requiredFields.forEach((id) => {
        const input = document.getElementById(id);
        const label = document.querySelector(`label[for="${id}"]`);
        const value = input?.value.trim() || "";
        let errorMessage = "";

        if (!value) {
          errorMessage = `Please enter your ${label.textContent.replace("*", "").trim().toLowerCase()}`;
        } else if (id === "email" && !emailPattern.test(value)) {
          errorMessage = "Please enter a valid email address";
        } else if (id === "message" && value.length < 10) {
          errorMessage = "Message must be at least 10 characters";
        }

        if (errorMessage) {
          console.log(`❌ Validation failed on: ${id}`);
          hasError = true;
          if (!firstErrorId) firstErrorId = id;

          input?.classList.remove("border-inputBorder");
          input?.classList.add("border-errorBorder");
          label?.classList.add("text-errorText");

          const error = document.createElement("div");
          error.id = `${id}Msg`;
          error.className =
            "w-full md:ml-[40%] lg:ml-0 text-sm text-errorText mt-1";
          error.textContent = errorMessage;

          const container = input.closest(".form-row");
          container?.appendChild(error);
        } else {
          console.log(`✅ Passed validation: ${id}`);
        }
      });

      if (hasError) {
        console.log("🛑 Preventing form submission");
        e.preventDefault();
        document
          .querySelectorAll("button .spinner")
          .forEach((spinner) => spinner.remove());

        const firstCont = document.getElementById(firstErrorId);
        if (firstCont) {
          const offset =
            firstCont.getBoundingClientRect().top + window.scrollY - 100;
          window.scrollTo({ top: offset, behavior: "smooth" });
        }
      } else {
        console.log("✅ No validation errors — form will submit");
      }
    });
  }

  // === Quote Form Validation ===
  const quoteForm = document.getElementById("quoteForm");

  if (quoteForm) {
    const inputFields = [
      { id: "arrDate", type: "input" },
      { id: "retDate", type: "input" },
      { id: "arrHour", type: "change" },
      { id: "arrMinute", type: "change" },
      { id: "retHour", type: "change" },
      { id: "retMinute", type: "change" },
    ];

    const resetField = (id) => {
      const input = document.getElementById(id);
      if (!input) return;

      input.classList.remove("border-errorBorder");
      input.classList.add("border-inputBorderGform");

      const errorMsg = document.getElementById(`${id}Msg`);
      if (errorMsg) errorMsg.remove();

      const cont = input.closest(".form-row");
      const next = cont?.nextElementSibling;
      if (next && next.classList.contains("custom-error-box")) {
        next.remove();
      }

      const label = document.querySelector(`label[for="${id}"]`);
      if (label) {
        label.classList.remove("text-errorText");
      }
    };

    // === Real-time field cleanup ===
    inputFields.forEach(({ id, type }) => {
      const el = document.getElementById(id);
      if (!el) return;

      el.addEventListener(type, () => {
        const val = el.value.trim();
        if (!val) return;

        if (id === "arrHour" || id === "arrMinute") {
          const hour = document.getElementById("arrHour")?.value.trim();
          const minute = document.getElementById("arrMinute")?.value.trim();
          if (hour && minute) {
            resetField("arrHour");
            resetField("arrMinute");
          }
        } else if (id === "retHour" || id === "retMinute") {
          const hour = document.getElementById("retHour")?.value.trim();
          const minute = document.getElementById("retMinute")?.value.trim();
          if (hour && minute) {
            resetField("retHour");
            resetField("retMinute");
          }
        } else {
          resetField(id);
        }
      });
    });

    quoteForm.addEventListener("submit", function (e) {
      let hasError = false;

      const showFieldError = (ids, message) => {
        const idList = Array.isArray(ids) ? ids : [ids];

        idList.forEach((id) => {
          const input = document.getElementById(id);
          const label = document.querySelector(`label[for="${id}"]`);

          if (input) {
            input.classList.remove("border-inputBorderGform");
            input.classList.add("border", "border-errorBorder");
          }

          if (label) {
            label.classList.add("text-errorText");
          }

          if (id === idList[0]) {
            const cont = input?.closest(".form-row");
            if (!cont) return;

            const existing = cont.nextElementSibling;
            if (existing && existing.classList.contains("custom-error-box")) {
              existing.remove();
            }

            const wrapper = document.createElement("div");
            wrapper.className = "custom-error-box mt-[10px] relative z-10";
            wrapper.innerHTML = `
            <div class="absolute top-minus-6 left-6 w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-white z-10"></div>
            <div class="absolute top-minus-8 left-6 w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-gray-300 z-9"></div>
            <div class="bg-white border border-gray-300 rounded-md shadow-md px-3 py-2 text-sm flex items-start">
              <span class="mr-[6px] pt-[4px] text-red-700 text-[12px] leading-none">
                <i class="fas fa-times-circle align-top"></i>
              </span>
              <span class="font-body text-[#6c6c6c]">${message}</span>
            </div>`;
            cont.insertAdjacentElement("afterend", wrapper);
          }
        });
      };

      // === Reset all fields
      [
        "arrDate",
        "arrHour",
        "arrMinute",
        "retDate",
        "retHour",
        "retMinute",
      ].forEach(resetField);

      // === Arrival Date
      const arrDate = document.getElementById("arrDate");
      if (!arrDate.value.trim()) {
        hasError = true;
        showFieldError("arrDate", "Please enter your arrival date");
      } else {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const arr = new Date(arrDate.value);
        arr.setHours(0, 0, 0, 0);

        if (arr < today) {
          hasError = true;
          showFieldError("arrDate", "Arrival date cannot be in the past");
        }
      }

      // === Arrival Time
      const arrHour = document.getElementById("arrHour");
      const arrMinute = document.getElementById("arrMinute");
      if (!arrHour.value.trim() || !arrMinute.value.trim()) {
        hasError = true;
        showFieldError(
          ["arrHour", "arrMinute"],
          "Please select an arrival time",
        );
      }

      // === Return Date
      const retDate = document.getElementById("retDate");
      if (!retDate.value.trim()) {
        hasError = true;
        showFieldError("retDate", "Please enter your return date");
      }

      // === Return Time
      const retHour = document.getElementById("retHour");
      const retMinute = document.getElementById("retMinute");
      if (!retHour.value.trim() || !retMinute.value.trim()) {
        hasError = true;
        showFieldError(["retHour", "retMinute"], "Please select a return time");
      }

      // === Date logic check
      if (arrDate.value && retDate.value) {
        const arr = new Date(arrDate.value);
        const ret = new Date(retDate.value);
        arr.setHours(0, 0, 0, 0);
        ret.setHours(0, 0, 0, 0);

        const diffInDays = (ret - arr) / (1000 * 60 * 60 * 24);
        if (diffInDays < 1) {
          hasError = true;
          showFieldError(
            "retDate",
            "Return date must be at least one day after arrival",
          );
        }
      }

      if (hasError) {
        e.preventDefault();
        document
          .querySelectorAll("button .spinner")
          .forEach((spinner) => spinner.remove());
        if (typeof resizeQuoteEditForm === "function") resizeQuoteEditForm();
      }
    });
  }

  // === Details Form Validation ===
  const detailsForm = document.getElementById("detailsForm");

  if (detailsForm) {
    detailsForm.addEventListener("submit", function (e) {
      let hasError = false;
      let firstErrorId = null;

      const requiredFields = [
        "title",
        "firstName",
        "lastName",
        "email",
        "telephone",
        "vRegistration",
        "vManufacturer",
        "vModel",
        "vColor",
        "addrLine1",
        "townCity",
        "region",
        "postcode",
      ];

      const resetField = (id) => {
        const input = document.getElementById(id);
        const label = document.querySelector(`label[for="${id}"]`);
        input?.classList.remove("border-errorBorder");
        input?.classList.add("border-inputBorder");
        label?.classList.remove("text-errorText");

        const cont = document.getElementById(`${id}Cont`);
        const nextEl = cont?.nextElementSibling;

        if (nextEl && nextEl.classList.contains("error-wrapper")) {
          nextEl.remove();
        }
      };

      const showFieldError = (id, message) => {
        const input = document.getElementById(id);
        const label = document.querySelector(`label[for="${id}"]`);
        const cont = document.getElementById(`${id}Cont`);

        input?.classList.remove("border-inputBorder");
        input?.classList.add("border-errorBorder");
        label?.classList.add("text-errorText");

        const wrapper = document.createElement("div");
        wrapper.className =
          "error-wrapper flex flex-col md:flex-row lg:flex-col md:items-center lg:items-start mt-1";

        const spacer = document.createElement("div");
        spacer.className = "hidden md:flex md:w-2/5 lg:w-full";

        const messageBox = document.createElement("div");
        messageBox.className =
          "w-full md:w-3/5 lg:w-full text-sm text-errorText";
        messageBox.textContent = message;

        wrapper.appendChild(spacer);
        wrapper.appendChild(messageBox);

        cont?.insertAdjacentElement("afterend", wrapper);
      };

      // Hide any back-end error messages
      [
        "titleMsg",
        "firstNameMsg",
        "lastNameMsg",
        "emailMsg",
        "telephoneMsg",
        "vRegistrationMsg",
        "vManufacturereMsg",
        "vModelMsg",
        "vColorMsg",
        "addrLine1Msg",
        "townCityMsg",
        "regionMsg",
        "postcodeMsg",
      ].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.add("hidden");
      });

      // Reset all fields
      requiredFields.forEach(resetField);

      // Validate each required field
      requiredFields.forEach((id) => {
        const el = document.getElementById(id);
        if (el && !el.value.trim()) {
          hasError = true;
          if (!firstErrorId) firstErrorId = id;

          const label = document.querySelector(`label[for="${id}"]`);
          const fieldName =
            label?.textContent?.replace("*", "").trim() || "This field";
          showFieldError(id, `Please enter your ${fieldName.toLowerCase()}`);
        }
      });

      if (hasError) {
        e.preventDefault();
        document.querySelectorAll("button .spinner").forEach((spinner) => {
          spinner.remove();
        });
        const firstCont = document.getElementById(`${firstErrorId}Cont`);
        if (firstCont) {
          const rect = firstCont.getBoundingClientRect();
          const offset = window.scrollY + rect.top - 100;
          window.scrollTo({ top: offset, behavior: "smooth" });
        }
      }
    });
  }

  // === Personal Details Form Validation ===
  const personalDetailsForm = document.getElementById("personalDetailsForm");

  if (personalDetailsForm) {
    const requiredFields = [
      "title",
      "firstName",
      "lastName",
      "email",
      "telephone",
      "addrLine1",
      "townCity",
      "region",
      "postcode",
    ];

    const resetField = (id) => {
      const input = document.getElementById(id);
      const label = document.querySelector(`label[for="${id}"]`);
      const cont = document.getElementById(`${id}Cont`);

      input?.classList.remove("border-errorBorder");
      input?.classList.add("border-inputBorder");
      label?.classList.remove("text-errorText");

      const nextEl = cont?.nextElementSibling;
      if (nextEl && nextEl.classList.contains("custom-error-box")) {
        nextEl.remove();
      }
    };

    const showFieldError = (id, message) => {
      const input = document.getElementById(id);
      const label = document.querySelector(`label[for="${id}"]`);
      const cont = document.getElementById(`${id}Cont`);

      if (!input || !cont) return;

      input.classList.remove("border-inputBorder");
      input.classList.add("border-errorBorder");
      label?.classList.add("text-errorText");

      // Remove existing error box
      const existing = cont.nextElementSibling;
      if (existing && existing.classList.contains("custom-error-box")) {
        existing.remove();
      }

      const wrapper = document.createElement("div");
      wrapper.className = "custom-error-box mt-3 relative inline-block";

      const triangleWhite = document.createElement("div");
      triangleWhite.className =
        "absolute top-minus-6 left-6 w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-white z-10";

      const triangleBorder = document.createElement("div");
      triangleBorder.className =
        "absolute top-minus-8 left-6 w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-gray-300 z-9";

      const box = document.createElement("div");
      box.className =
        "inline-flex bg-white border border-gray-300 rounded-md shadow-md px-3 py-2 text-sm items-start";

      const icon = document.createElement("span");
      icon.className =
        "mr-[6px] pt-[4px] text-red-700 text-[12px] leading-none";
      icon.innerHTML = '<i class="fas fa-times-circle align-top"></i>';

      const msg = document.createElement("span");
      msg.className = "font-body";
      msg.style.color = "#6c6c6c";
      msg.innerText = message;

      box.appendChild(icon);
      box.appendChild(msg);

      wrapper.appendChild(triangleWhite);
      wrapper.appendChild(triangleBorder);
      wrapper.appendChild(box);

      cont.insertAdjacentElement("afterend", wrapper);
    };

    // === Real-time field cleanup ===
    requiredFields.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const eventType = el.tagName === "SELECT" ? "change" : "input";

      el.addEventListener(eventType, () => {
        if (el.value.trim()) {
          resetField(id);
        }
      });
    });

    // === Submit handler ===
    personalDetailsForm.addEventListener("submit", function (e) {
      let hasError = false;
      let firstErrorId = null;

      // Hide any back-end error messages
      [
        "titleMsg",
        "firstNameMsg",
        "lastNameMsg",
        "emailMsg",
        "telephoneMsg",
        "addrLine1Msg",
        "townCityMsg",
        "regionMsg",
        "postcodeMsg",
      ].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.add("hidden");
      });

      // Reset all fields
      requiredFields.forEach(resetField);

      // Validate each required field
      requiredFields.forEach((id) => {
        const el = document.getElementById(id);
        if (el && !el.value.trim()) {
          hasError = true;
          if (!firstErrorId) firstErrorId = id;

          const label = document.querySelector(`label[for="${id}"]`);
          const fieldName =
            label?.textContent?.replace("*", "").trim() || "This field";
          showFieldError(id, `Please enter your ${fieldName.toLowerCase()}`);
        }
      });

      if (hasError) {
        e.preventDefault();

        document.querySelectorAll("button .spinner").forEach((spinner) => {
          spinner.remove();
        });

        const firstCont = document.getElementById(`${firstErrorId}Cont`);
        if (firstCont) {
          const rect = firstCont.getBoundingClientRect();
          const offset = window.scrollY + rect.top - 100;
          window.scrollTo({ top: offset, behavior: "smooth" });
        }
      }
    });
  }

  // === Travel Details Form Validation ===
  const travelDetailsForm = document.getElementById("travelDetailsForm");

  if (travelDetailsForm) {
    const requiredFields = [
      "vRegistration",
      "vManufacturer",
      "vModel",
      "vColor",
    ];

    // === Reset error styles and remove custom error box ===
    const resetField = (id) => {
      const input = document.getElementById(id);
      const label = document.querySelector(`label[for="${id}"]`);
      const cont = document.getElementById(`${id}Cont`);

      input?.classList.remove("border-errorBorder");
      input?.classList.add("border-inputBorder");
      label?.classList.remove("text-errorText");

      const nextEl = cont?.nextElementSibling;
      if (nextEl && nextEl.classList.contains("custom-error-box")) {
        nextEl.remove();
      }
    };

    // === Create and display custom error box ===
    const showFieldError = (id, message) => {
      const input = document.getElementById(id);
      const label = document.querySelector(`label[for="${id}"]`);
      const cont = document.getElementById(`${id}Cont`);

      if (!input || !cont) return;

      input.classList.remove("border-inputBorder");
      input.classList.add("border-errorBorder");
      label?.classList.add("text-errorText");

      const existing = cont.nextElementSibling;
      if (existing && existing.classList.contains("custom-error-box")) {
        existing.remove();
      }

      const wrapper = document.createElement("div");
      wrapper.className = "custom-error-box mt-3 relative inline-block";

      const triangleWhite = document.createElement("div");
      triangleWhite.className =
        "absolute top-minus-6 left-6 w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-white z-10";

      const triangleBorder = document.createElement("div");
      triangleBorder.className =
        "absolute top-minus-8 left-6 w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-gray-300 z-9";

      const box = document.createElement("div");
      box.className =
        "inline-flex bg-white border border-gray-300 rounded-md shadow-md px-3 py-2 text-sm items-start";

      const icon = document.createElement("span");
      icon.className =
        "mr-[6px] pt-[4px] text-red-700 text-[12px] leading-none";
      icon.innerHTML = '<i class="fas fa-times-circle align-top"></i>';

      const msg = document.createElement("span");
      msg.className = "font-body";
      msg.style.color = "#6c6c6c";
      msg.innerText = message;

      box.appendChild(icon);
      box.appendChild(msg);
      wrapper.appendChild(triangleWhite);
      wrapper.appendChild(triangleBorder);
      wrapper.appendChild(box);

      cont.insertAdjacentElement("afterend", wrapper);
    };

    // === Live validation cleanup ===
    requiredFields.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      el.addEventListener("input", () => {
        if (el.value.trim()) resetField(id);
      });
    });

    travelDetailsForm.addEventListener("submit", function (e) {
      let hasError = false;
      let firstErrorId = null;

      // Hide back-end errors
      [
        "vRegistrationMsg",
        "vManufacturereMsg",
        "vModelMsg",
        "vColorMsg",
      ].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.add("hidden");
      });

      // Reset field styles and errors
      requiredFields.forEach(resetField);

      // Validate required fields
      requiredFields.forEach((id) => {
        const el = document.getElementById(id);
        if (el && !el.value.trim()) {
          hasError = true;
          if (!firstErrorId) firstErrorId = id;

          const label = document.querySelector(`label[for="${id}"]`);
          const fieldName =
            label?.textContent?.replace("*", "").trim() || "This field";

          showFieldError(id, `Please enter your ${fieldName.toLowerCase()}`);
        }
      });

      if (hasError) {
        e.preventDefault();
        document.querySelectorAll("button .spinner").forEach((spinner) => {
          spinner.remove();
        });
        const firstCont = document.getElementById(`${firstErrorId}Cont`);
        if (firstCont) {
          const rect = firstCont.getBoundingClientRect();
          const offset = window.scrollY + rect.top - 100;
          window.scrollTo({ top: offset, behavior: "smooth" });
        }
      }
    });
  }

  // === Create Account Form Validation ===
  const createAccountForm = document.getElementById("createAccountForm");

  if (createAccountForm) {
    createAccountForm.addEventListener("submit", function (e) {
      let hasError = false;
      let firstErrorId = null;

      const requiredFields = ["password", "confirmPassword"];
      const passwordInput = document.getElementById("password");
      const confirmPasswordInput = document.getElementById("confirmPassword");

      const resetField = (id) => {
        const input = document.getElementById(id);
        const label = document.querySelector(`label[for="${id}"]`);
        input?.classList.remove("border-errorBorder");
        input?.classList.add("border-inputBorder");
        label?.classList.remove("text-errorText");

        const cont = document.getElementById(`${id}Cont`);
        const nextEl = cont?.nextElementSibling;
        if (nextEl && nextEl.classList.contains("error-wrapper")) {
          nextEl.remove();
        }
      };

      const showFieldError = (id, message) => {
        const input = document.getElementById(id);
        const label = document.querySelector(`label[for="${id}"]`);
        const cont = document.getElementById(`${id}Cont`);

        input?.classList.remove("border-inputBorder");
        input?.classList.add("border-errorBorder");
        label?.classList.add("text-errorText");

        const wrapper = document.createElement("div");
        wrapper.className =
          "error-wrapper flex flex-col md:flex-row lg:flex-col md:items-center lg:items-start mt-1";

        const spacer = document.createElement("div");
        spacer.className = "hidden md:flex md:w-2/5 lg:w-full";

        const messageBox = document.createElement("div");
        messageBox.className =
          "w-full md:w-3/5 lg:w-full text-sm text-errorText";
        messageBox.textContent = message;

        wrapper.appendChild(spacer);
        wrapper.appendChild(messageBox);

        cont?.insertAdjacentElement("afterend", wrapper);
      };

      // Hide any back-end error messages
      ["passwordMsg", "confirmPasswordMsg"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.add("hidden");
      });

      // Reset all fields
      requiredFields.forEach(resetField);

      // Validate each required field
      requiredFields.forEach((id) => {
        const el = document.getElementById(id);
        if (el && !el.value.trim()) {
          hasError = true;
          if (!firstErrorId) firstErrorId = id;

          const label = document.querySelector(`label[for="${id}"]`);
          const fieldName =
            label?.textContent?.replace("*", "").trim() || "This field";
          showFieldError(id, `Please enter your ${fieldName.toLowerCase()}`);
        }
      });

      // === Additional password validation ===
      const passwordVal = passwordInput?.value || "";
      const confirmPasswordVal = confirmPasswordInput?.value || "";

      const pwPattern = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

      if (passwordVal && !pwPattern.test(passwordVal)) {
        hasError = true;
        showFieldError(
          "password",
          "Password must be at least 8 characters long and include 1 number and 1 uppercase letter.",
        );
      }

      if (
        passwordVal &&
        confirmPasswordVal &&
        passwordVal !== confirmPasswordVal
      ) {
        hasError = true;
        showFieldError("confirmPassword", "Passwords do not match.");
      }

      if (hasError) {
        e.preventDefault();
        document.querySelectorAll("button .spinner").forEach((spinner) => {
          spinner.remove();
        });
      }
    });
  }

  // === FAQ Accordion ===
  const faqItems = document.querySelectorAll("#faqContainer .faq-item");

  faqItems.forEach((item) => {
    const button = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    const icon = button.querySelector("span:last-child");
    const title = button.querySelector(".faq-title");

    button.addEventListener("click", () => {
      const isOpen = answer.style.maxHeight && answer.style.maxHeight !== "0px";

      if (isOpen) {
        answer.style.maxHeight = "0px";
        icon.textContent = "+";
        title.classList.remove("font-semibold");
        title.classList.add("font-normal");
      } else {
        answer.style.maxHeight = answer.scrollHeight + "px";
        icon.textContent = "–";
        title.classList.remove("font-normal");
        title.classList.add("font-semibold");
      }
    });
  });

  const toggleBtn = document.getElementById("toggleDetailsBtn");
  const chevronIcon = document.getElementById("chevronIcon");
  const detailsSection = document.getElementById("quoteDetails");

  if (toggleBtn && chevronIcon && detailsSection) {
    let isOpen = false;

    toggleBtn.addEventListener("click", () => {
      isOpen = !isOpen;

      toggleBtn.setAttribute("aria-expanded", isOpen);

      if (isOpen) {
        detailsSection.style.maxHeight = detailsSection.scrollHeight + "px";
        chevronIcon.style.transform = "rotate(180deg)";
      } else {
        detailsSection.style.maxHeight = "0px";
        chevronIcon.style.transform = "rotate(0deg)";
      }
    });

    window.addEventListener("resize", () => {
      if (isOpen) {
        detailsSection.style.maxHeight = detailsSection.scrollHeight + "px";
      }
    });
  }
});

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
      "spinner ml-2 inline-block w-4 h-4 border-2 border-[#244034] border-t-transparent rounded-full animate-spin";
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
    quoteForm.addEventListener("submit", function (e) {
      let hasError = false;

      const resetField = (id) => {
        const input = document.getElementById(id);
        input?.classList.remove("border-errorBorder");
        input?.classList.add("border-inputBorder");

        const errorMsg = document.getElementById(`${id}Msg`);
        if (errorMsg) errorMsg.remove();
      };

      const showFieldError = (id, message) => {
        const input = document.getElementById(id);
        input.classList.remove("border-inputBorder");
        input.classList.add("border-errorBorder");

        const errorEl = document.createElement("div");
        errorEl.id = `${id}Msg`;
        errorEl.className = "input-error text-sm text-red-600 mt-1";
        errorEl.textContent = message;

        const wrapper = input.closest(".form-row");
        wrapper?.appendChild(errorEl);
      };

      // Reset fields
      [
        "arrDate",
        "arrHour",
        "arrMinute",
        "retDate",
        "retHour",
        "retMinute",
      ].forEach(resetField);

      // Remove existing time-related error blocks
      document
        .querySelectorAll(
          "#arrTimeCont .input-error, #retTimeCont .input-error",
        )
        .forEach((el) => el.remove());

      // === Arrival Date ===
      const arrDate = document.getElementById("arrDate");
      if (!arrDate.value.trim()) {
        hasError = true;
        showFieldError("arrDate", "Please enter your arrival date");
      }

      // === Arrival Time ===
      const arrHour = document.getElementById("arrHour");
      const arrMinute = document.getElementById("arrMinute");
      const arrTimeCont = document.getElementById("arrTimeCont");

      const arrHourEmpty = !arrHour.value.trim();
      const arrMinuteEmpty = !arrMinute.value.trim();
      if (arrHourEmpty || arrMinuteEmpty) {
        hasError = true;
        if (arrHourEmpty)
          arrHour.classList.replace("border-inputBorder", "border-errorBorder");
        if (arrMinuteEmpty)
          arrMinute.classList.replace(
            "border-inputBorder",
            "border-errorBorder",
          );

        const error = document.createElement("div");
        error.className = "input-error text-sm text-red-600 mt-1";
        error.textContent = "Please select an arrival time";
        arrTimeCont.appendChild(error);
      }

      // === Return Date ===
      const retDate = document.getElementById("retDate");
      if (!retDate.value.trim()) {
        hasError = true;
        showFieldError("retDate", "Please enter your return date");
      }

      // === Return Time ===
      const retHour = document.getElementById("retHour");
      const retMinute = document.getElementById("retMinute");
      const retTimeCont = document.getElementById("retTimeCont");

      const retHourEmpty = !retHour.value.trim();
      const retMinuteEmpty = !retMinute.value.trim();
      if (retHourEmpty || retMinuteEmpty) {
        hasError = true;
        if (retHourEmpty)
          retHour.classList.replace("border-inputBorder", "border-errorBorder");
        if (retMinuteEmpty)
          retMinute.classList.replace(
            "border-inputBorder",
            "border-errorBorder",
          );

        const error = document.createElement("div");
        error.className = "input-error text-sm text-red-600 mt-1";
        error.textContent = "Please select a return time";
        retTimeCont.appendChild(error);
      }

      // === Date logic ===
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

  if (quoteEditForm) {
    let resizeTimeout;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        if (isOpen) {
          resizeQuoteEditForm();
        }
      }, 100);
    });
  }

  const detailsForm = document.getElementById("detailsForm");

  // === Details Form Validation ===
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

  const personalDetailsForm = document.getElementById("personalDetailsForm");

  // === Personal details Form Validation ===
  if (personalDetailsForm) {
    personalDetailsForm.addEventListener("submit", function (e) {
      console.log("personalDetailsForm...");

      let hasError = false;
      let firstErrorId = null;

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

  const travelDetailsForm = document.getElementById("travelDetailsForm");

  // === Details Form Validation ===
  if (travelDetailsForm) {
    travelDetailsForm.addEventListener("submit", function (e) {
      let hasError = false;
      let firstErrorId = null;

      const requiredFields = [
        "vRegistration",
        "vManufacturer",
        "vModel",
        "vColor",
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
        "vRegistrationMsg",
        "vManufacturereMsg",
        "vModelMsg",
        "vColorMsg",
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
});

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
      messageBox.className = "w-full md:w-3/5 lg:w-full text-sm text-errorText";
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

document.addEventListener("DOMContentLoaded", function () {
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

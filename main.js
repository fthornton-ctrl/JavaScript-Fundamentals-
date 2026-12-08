document.addEventListener("DOMContentLoaded", function () {
  // =========================================================
  // 1. DOM Manipulation: Study Tip Cycler (Home Page)
  // =========================================================
  const tipButton = document.querySelector("#tip-button");
  const welcomeMessage = document.querySelector("#welcome-message");

  if (tipButton && welcomeMessage) {
    const studyTips = [
      "Break a large programming task into smaller, testable steps.",
      "Practice writing a short piece of code, then explain what each line does.",
      "Test one layout or script change at a time so errors are easy to isolate."
    ];
    let tipIndex = 0;

    tipButton.addEventListener("click", function () {
      welcomeMessage.textContent = studyTips[tipIndex];
      tipIndex = (tipIndex + 1) % studyTips.length;
    });
  }

  // =========================================================
  // 2. DOM Manipulation: Expandable Details Drawer (Home Page)
  // =========================================================
  const detailsButton = document.querySelector("#details-button");
  const extraDetails = document.querySelector("#extra-details");

  if (detailsButton && extraDetails) {
    detailsButton.addEventListener("click", function () {
      const isExpanded = detailsButton.getAttribute("aria-expanded") === "true";
      extraDetails.hidden = isExpanded;
      detailsButton.setAttribute("aria-expanded", String(!isExpanded));
      detailsButton.textContent = isExpanded
        ? "Show More Information"
        : "Show Less Information";
    });
  }

  // =========================================================
  // 3. DOM Manipulation: Live Page Personalization (Home Page)
  // =========================================================
  const nameInput = document.querySelector("#name-input");
  const nameFeedback = document.querySelector("#name-feedback");

  if (nameInput && nameFeedback) {
    nameInput.addEventListener("input", function () {
      const enteredName = nameInput.value.trim();
      nameInput.classList.toggle("has-text", enteredName.length > 0);
      nameFeedback.textContent = enteredName
        ? "Welcome, " + enteredName + ". Faith's learning hub is personalized for you."
        : "Your page will respond as you type.";
    });
  }

  // =========================================================
  // 4. DOM Manipulation: Dynamic Skills List (Home Page)
  // =========================================================
  const skillForm = document.querySelector("#skill-form");
  const skillInput = document.querySelector("#skill-input");
  const skillsList = document.querySelector("#skills-list");
  const listStatus = document.querySelector("#list-status");

  if (skillForm && skillInput && skillsList && listStatus) {
    function updateListStatus() {
      const totalSkills = skillsList.querySelectorAll("li").length;
      listStatus.textContent =
        totalSkills + (totalSkills === 1 ? " skill listed." : " skills listed.");
    }

    function addSkill(skillName) {
      const listItem = document.createElement("li");
      const skillText = document.createElement("span");
      const removeButton = document.createElement("button");

      skillText.textContent = skillName;
      removeButton.textContent = "Remove";
      removeButton.type = "button";
      removeButton.className = "remove-button";
      removeButton.setAttribute("aria-label", "Remove " + skillName);

      listItem.appendChild(skillText);
      listItem.appendChild(removeButton);
      skillsList.appendChild(listItem);
      updateListStatus();
    }

    skillForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const skillName = skillInput.value.trim();

      if (!skillName) {
        listStatus.textContent = "Enter a skill before adding it.";
        skillInput.focus();
        return;
      }

      addSkill(skillName);
      skillInput.value = "";
      skillInput.focus();
    });

    skillsList.addEventListener("click", function (event) {
      if (event.target.classList.contains("remove-button")) {
        event.target.closest("li").remove();
        updateListStatus();
      }
    });

    updateListStatus();
  }

  // =========================================================
  // 5. Async API Fetch with Error Handling (Home Page)
  // =========================================================
  const factButton = document.querySelector("#fact-button");
  const factResult = document.querySelector("#fact-result");

  if (factButton && factResult) {
    factButton.addEventListener("click", async function () {
      factResult.textContent = "Loading a random fact...";
      factButton.disabled = true;

      try {
        const response = await fetch(
          "https://uselessfacts.jsph.pl/api/v2/facts/random?language=en"
        );
        if (!response.ok) {
          throw new Error("The API returned an error (HTTP " + response.status + ").");
        }

        const fact = await response.json();
        if (!fact.text) {
          throw new Error("The API response did not contain a fact.");
        }
        factResult.textContent = fact.text;
      } catch (error) {
        factResult.textContent =
          "Could not load a fact right now. Please check your connection and try again.";
      } finally {
        factButton.disabled = false;
      }
    });
  }

  // =========================================================
  // 6. DOM Manipulation: Next-Step Toggle (Projects Page)
  // =========================================================
  const goalButton = document.querySelector("#goal-button");
  const goalNote = document.querySelector("#goal-note");

  if (goalButton && goalNote) {
    goalButton.addEventListener("click", function () {
      const isExpanded = goalButton.getAttribute("aria-expanded") === "true";
      goalNote.hidden = isExpanded;
      goalButton.setAttribute("aria-expanded", String(!isExpanded));
      goalButton.textContent = isExpanded
        ? "Show My Next Step"
        : "Hide My Next Step";
    });
  }

  // =========================================================
  // 7. Form Validation Feature (About & Contact Page)
  // =========================================================
  const contactForm = document.querySelector("#contact-form");

  if (contactForm) {
    const contactName = document.querySelector("#contact-name");
    const contactEmail = document.querySelector("#contact-email");
    const contactSubject = document.querySelector("#contact-subject");
    const contactMessage = document.querySelector("#contact-message");
    const formStatus = document.querySelector("#form-status");

    const fieldErrorElements = {
      name: document.querySelector("#contact-name-error"),
      email: document.querySelector("#contact-email-error"),
      subject: document.querySelector("#contact-subject-error"),
      message: document.querySelector("#contact-message-error")
    };

    function showFieldError(field, errorElement, message) {
      errorElement.textContent = message;
      field.setAttribute("aria-invalid", "true");
    }

    function clearFieldError(field, errorElement) {
      errorElement.textContent = "";
      field.removeAttribute("aria-invalid");
    }

    function validateName() {
      const valid = contactName.value.trim().length > 0;
      if (!valid) {
        showFieldError(contactName, fieldErrorElements.name, "Please enter your name.");
      } else {
        clearFieldError(contactName, fieldErrorElements.name);
      }
      return valid;
    }

    function validateEmail() {
      const emailValue = contactEmail.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const valid = emailPattern.test(emailValue);

      if (!emailValue) {
        showFieldError(contactEmail, fieldErrorElements.email, "Please enter your email address.");
      } else if (!valid) {
        showFieldError(
          contactEmail,
          fieldErrorElements.email,
          "Enter a valid email address, such as name@example.com."
        );
      } else {
        clearFieldError(contactEmail, fieldErrorElements.email);
      }
      return valid;
    }

    function validateSubject() {
      const valid = contactSubject.value.trim().length > 0;
      if (!valid) {
        showFieldError(contactSubject, fieldErrorElements.subject, "Please enter a topic.");
      } else {
        clearFieldError(contactSubject, fieldErrorElements.subject);
      }
      return valid;
    }

    function validateMessage() {
      const valid = contactMessage.value.trim().length > 0;
      if (!valid) {
        showFieldError(contactMessage, fieldErrorElements.message, "Please enter a message.");
      } else {
        clearFieldError(contactMessage, fieldErrorElements.message);
      }
      return valid;
    }

    contactName.addEventListener("input", function () {
      validateName();
      formStatus.textContent = "";
    });

    contactEmail.addEventListener("input", function () {
      validateEmail();
      formStatus.textContent = "";
    });

    contactSubject.addEventListener("input", function () {
      validateSubject();
      formStatus.textContent = "";
    });

    contactMessage.addEventListener("input", function () {
      validateMessage();
      formStatus.textContent = "";
    });

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameIsValid = validateName();
      const emailIsValid = validateEmail();
      const subjectIsValid = validateSubject();
      const messageIsValid = validateMessage();

      if (!nameIsValid || !emailIsValid || !subjectIsValid || !messageIsValid) {
        formStatus.textContent = "Please correct the highlighted fields and submit again.";

        if (!nameIsValid) {
          contactName.focus();
        } else if (!emailIsValid) {
          contactEmail.focus();
        } else if (!subjectIsValid) {
          contactSubject.focus();
        } else {
          contactMessage.focus();
        }
        return;
      }

      formStatus.textContent =
        "Thank you, " +
        contactName.value.trim() +
        ". Your message for Faith Thornton passed validation and is ready to send.";
      contactForm.reset();

      clearFieldError(contactName, fieldErrorElements.name);
      clearFieldError(contactEmail, fieldErrorElements.email);
      clearFieldError(contactSubject, fieldErrorElements.subject);
      clearFieldError(contactMessage, fieldErrorElements.message);
    });
  }
});

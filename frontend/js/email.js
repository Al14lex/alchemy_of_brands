 // 1) Ініціалізація EmailJS
  (function() {
    emailjs.init("YOUR_PUBLIC_KEY"); // 🔹 Заміни на свій Public Key з EmailJS
  })();

  // 2) Обробка форми
  const contactForm = document.getElementById("contact-form");
  const submitBtn = document.getElementById("contact-form-submit");
  const statusText = document.getElementById("contact-form-status");

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Заблокувати кнопку, показати стан
    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Відправляю...";
    statusText.textContent = "";

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",   // 🔹 service_id з EmailJS
        "YOUR_TEMPLATE_ID",  // 🔹 template_id з EmailJS
        this
      )
      .then(
        function () {
          statusText.textContent = "Дякую! Форма успішно відправлена 💌";
          contactForm.reset();
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        },
        function (error) {
          console.error("EmailJS error:", error);
          statusText.textContent =
            "Упс, сталася помилка. Спробуй, будь ласка, ще раз або напиши в Instagram.";
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      );
  });
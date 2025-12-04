async function loadPartial(id, file) {
  const container = document.getElementById(id);
  if (container) {
    const response = await fetch(file);
    const html = await response.text();
    container.innerHTML = html;
  }
}

// load header
loadPartial("header", "/partials/header.html");

// load footer
loadPartial("footer", "/partials/footer.html");

// auto year
document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();
});

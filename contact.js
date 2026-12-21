// Set the support address here once for all languages.
(() => {
  const email = "duckstoryprod@gmail.com";
  if (!/^[^\s@<>]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)) return;

  for (const slot of document.querySelectorAll("[data-contact]")) {
    const link = document.createElement("a");
    link.textContent = email;
    link.href = "mailto:" + encodeURIComponent(email).replace("%40", "@");
    slot.append(link);
    slot.hidden = false;
  }
})();

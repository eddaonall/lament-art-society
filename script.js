


const searchForms = document.querySelectorAll("[data-site-search]");

searchForms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const input = form.querySelector("[data-search-input]");
        const searchText = input.value.trim().toLowerCase();
        const sections = document.querySelectorAll("main [data-searchable]");

        sections.forEach(function (section) {
            const sectionText = section.textContent.toLowerCase();
            section.hidden = searchText !== "" && !sectionText.includes(searchText);
        });
    });
});

// mail atmıyor sadece mail taslağı hazırlıyor, google üzerinden değil mail app üzerinden.
// uugulamada çalışıyor iki farklı bilgisayardan denendi (windows üzerinden bi kontrol et atmadan önce) 
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();
        const subject = encodeURIComponent("Message for Lament Art Society");
        const body = encodeURIComponent("From: " + name + " (" + email + ")\n\n" + message);
        const mailLink = "mailto:lamentartsociety@gmail.com?subject=" + subject + "&body=" + body;

        document.querySelector("#form-status").textContent = "Your email app is opening with the message ready to send.";
        window.location.href = mailLink;
    });
}

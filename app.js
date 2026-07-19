(function () {
  "use strict";

  /* ---------- Contact form -> mailto ---------- */
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("fname").value.trim();
      var phone = document.getElementById("fphone").value.trim();
      var soin = document.getElementById("fsoin").value.trim();
      var msg = document.getElementById("fmsg").value.trim();

      var subject = "Demande de rendez-vous — " + (name || "Site web");
      var bodyLines = [
        "Nom : " + name,
        "Téléphone : " + phone,
        soin ? "Soin souhaité : " + soin : null,
        "",
        "Message :",
        msg || "(non renseigné)"
      ].filter(Boolean);

      var mailto =
        "mailto:marwaluxuryspa@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(bodyLines.join("\n"));

      window.location.href = mailto;
    });
  }
})();

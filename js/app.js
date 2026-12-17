(function () {
  "use strict";

  var printerIpEl = document.getElementById("printer-ip");
  var printerLinkEl = document.getElementById("printer-link");
  var warningEl = document.getElementById("ip-warning");
  var updatedAtEl = document.getElementById("updated-at");

  var printerIp = printerIpEl ? printerIpEl.textContent.trim() : "";

  function isValidIpv4(ip) {
    var parts = ip.split(".");
    if (parts.length !== 4) return false;
    for (var i = 0; i < parts.length; i++) {
      if (!/^\d+$/.test(parts[i])) return false;
      var n = Number(parts[i]);
      if (n < 0 || n > 255) return false;
    }
    return true;
  }

  if (printerLinkEl && printerIp) {
    if (isValidIpv4(printerIp)) {
      printerLinkEl.href = "http://" + printerIp;
      printerLinkEl.textContent = "http://" + printerIp;
    } else {
      printerLinkEl.removeAttribute("href");
      printerLinkEl.textContent = "http://" + printerIp + " (endereço inválido)";
    }
  }

  if (warningEl && printerIp && !isValidIpv4(printerIp)) {
    warningEl.hidden = false;
    warningEl.textContent =
      "Aviso: o IP da impressora (" + printerIp +
      ") não é um endereço IPv4 válido (cada número deve estar entre 0 e 255). " +
      "Confirme o endereço no painel da impressora (por exemplo 192.168.1.25 ou 192.168.1.258 não é possível; talvez 192.168.1.58 ou 192.168.1.158).";
  }

  if (updatedAtEl) {
    var now = new Date();
    updatedAtEl.textContent = now.toLocaleString("pt-PT", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }
})();

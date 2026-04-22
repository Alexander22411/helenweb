function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

function buyProduct(product) {
  alert(product + added);
}

function sendMessage(e) {
  e.preventDefault();
  alert("message sent! We'll get back to you soon ");
}
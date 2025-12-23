const nama = document.getElementById("nama");
const email = document.getElementById("email");
const pesan = document.getElementById("pesan");
const sendButton = document.getElementById("send");

sendButton.addEventListener("click", () => {
  setTimeout(() => {
    nama.value = "";
    email.value = "";
    pesan.value = "";
  }, 1);
});
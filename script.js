const viewButton = document.getElementById("view-document");
const dialog = document.getElementById("document-dialog");
const closeButton = document.getElementById("close-dialog");
const okButton = document.getElementById("dialog-ok");

viewButton.addEventListener("click", () => {
  if (typeof dialog.showModal === "function") dialog.showModal();
  else window.alert("Demo only: no certificate is attached and no live verification is performed.");
});

function closeDialog() {
  if (dialog.open) dialog.close();
}

closeButton.addEventListener("click", closeDialog);
okButton.addEventListener("click", closeDialog);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});

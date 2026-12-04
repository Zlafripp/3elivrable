const champFichier = document.querySelector("#fichier");
const apercu = document.querySelector("#apercu");

champFichier.addEventListener("change", async () => {
  const fichier = champFichier.files[0];
  if (!fichier) return;

  const texte = await fichier.text();
  apercu.textContent = texte;
});
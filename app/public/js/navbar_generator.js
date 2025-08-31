// navbar_script.js //TODO SISTEMA SINTASSI, FLEX LAYOUT
(async () => { 
  const mainNavbar = document.getElementById("mainNavbar");
  const navbarMessage = document.getElementById("navbarMessage");
  const ul = document.createElement("ul");
  mainNavbar.appendChild(ul);

  const apiEndpoint = "/api/navbar";
  try {
    const res = await fetch(apiEndpoint); // Controlla se la risposta HTTP è andata a buon fine (status 2xx)
    if (!res.ok) {
      throw new Error(`Errore HTTP! Stato: ${res.status}`);
    }
    const fileList = await res.json(); //parsifica il body della risposta
    fileList.forEach((filename) => {
      const li = document.createElement("li"); // Crea un nuovo elemento <li>
      const a = document.createElement("a"); // Crea un nuovo elemento <a>
      const htmlExtensionRegex = /\.[^.]*$/;
      const cleanedFilename = filename.replace(htmlExtensionRegex, '');
      //console.log(cleanedFilename);
      a.href = "/"+cleanedFilename; // "/" per percorsi relativi!!
      a.textContent = '\u21a6'+" "+cleanedFilename; // Imposta il testo del link
      li.appendChild(a); // Aggiungi il link all'elemento <li>
      ul.appendChild(li); // Aggiungi l'elemento <li> alla lista <ul>
    });
    navbarMessage.remove(); //rimuovi il messaggio di caricamento
  } catch (error) {
    navbarMessage.innerText = "Errore durante il caricamento dei file HTML.";
    console.error("Errore durante il recupero dei file HTML:", error);
  }
})();

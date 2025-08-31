import {
  sendGETRequest,
} from "./lib_requests.js";

//fetch from the DB all the auctions won by the user
(async () => {
  //estrai dal backend tutte le aste dove l'utente è il vincitore
  const urlParams = new URLSearchParams(window.location.search); //estrazione ID dall'url
  const id = urlParams.get("id");
  if (!id) {
    window.location.href = "/all_users.html"; //ritorna alla pagina di tutte le aste
  }
  const auctions = await sendGETRequest(`/api/auctions?winnerId=${id}`);

  //user_div.innerText = `Aste vinte: ${JSON.stringify(auctions)}`;

  insertHTML(auctions);
})();

function insertHTML(auctions) {
  const auctions_list = document.getElementById("list");
  if (auctions.length === 0) {
    const no_auctions_msg = document.createElement("p");
    no_auctions_msg.innerText = "Nessuna asta vinta!";
    auctions_list.appendChild(no_auctions_msg);
  } else {
    auctions.forEach((auction) => {
      const listItem = document.createElement("li"); // Crea l'elemento <li>
      //crea due textarea per titolo e descrizione e dei p per gli altri campi:

      listItem.append(
        Object.assign(document.createElement("h2"), {
          innerText: auction.title,
        })
      );
      listItem.append(
        Object.assign(document.createElement("h3"), {
          innerText: auction.description,
        })
      );
      listItem.append(
        Object.assign(document.createElement("p"), {
          innerText: `ID: ${auction._id}`,
        })
      );
      listItem.append(
        Object.assign(document.createElement("p"), {
          innerText: `Prezzo di partenza: ${auction.startingBid}€`,
        })
      );
      listItem.append(
        Object.assign(document.createElement("p"), {
          innerText: `Prezzo finale: ${auction.currentBid}€`,
        })
      );
      listItem.append(
        Object.assign(document.createElement("p"), {
          innerText: `Scaduta il: ${auction.endDate}`,
        })
      );
      let bidsText = auction.bids.length
        ? `n° offerte: ` + auction.bids.length
        : "[nessuna offerta]";
      listItem.append(
        Object.assign(document.createElement("p"), { innerText: bidsText })
      );

      // Crea l'elemento <a> per il link alla pagina dell'asta
      const linkElement = document.createElement("a");
      //imposta il link
      linkElement.href = `/auction?id=${auction._id}`; // Imposta l'attributo href del link
      linkElement.textContent = "Link all'asta originale"; // Imposta il testo del link
      listItem.appendChild(linkElement); // Aggiungi il link al <li>

      auctions_list.appendChild(listItem); // Aggiungi l'elemento <li> completo alla lista principale
    });
  }
  const user_div = document.getElementById("auctions_preview");
  user_div.appendChild(auctions_list);
}

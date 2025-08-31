import { sendGETRequest, sendPOSTRequest } from "./lib_requests.js";

(async () => {
  const searchTextArea = document.getElementById("searchInput");
  const query = searchTextArea.value;
  const auctions = await sendGETRequest(`/api/auctions?title=${encodeURIComponent(query)}`);
  insertHTML(auctions);

  searchTextArea.addEventListener("input", async (event) => {
    const query = searchTextArea.value;
    const auctions = await sendGETRequest(`/api/auctions?title=${encodeURIComponent(query)}`);
    auctions_list.innerText = ""; // Pulisci la lista vecchia
    insertHTML(auctions);
  });
})();



function insertHTML(auctions)
{
    const auctions_list = document.getElementById('auctions_list');
    auctions.forEach((auction) => {
    const listItem = document.createElement("li");
    listItem.append(Object.assign(document.createElement("h2"), {innerText: auction.title,}));
    listItem.append(Object.assign(document.createElement("h3"), {innerText: auction.description,}));
    listItem.append(Object.assign(document.createElement("p"), {innerText: `ID: ${auction._id}`,}));
    listItem.append(Object.assign(document.createElement("p"), {innerText: `Prezzo di partenza: ${auction.startingBid}€`,}));
    listItem.append(Object.assign(document.createElement("p"), {innerText: `Prezzo attuale: ${auction.currentBid}€`,}));
    listItem.append(Object.assign(document.createElement("p"), {innerText: `Scadenza ${auction.endDate}`,}));
    let bidsText = auction.bids.length ? `n° offerte: `+auction.bids.length : '[nessuna offerta]';
    listItem.append(Object.assign(document.createElement("p"), {innerText: bidsText,}));

    // Crea l'elemento <a> per il link alla pagina dell'asta
    const linkElement = document.createElement("a");
    linkElement.href = `/auction?id=${auction._id}`; // Imposta l'attributo href del link
    linkElement.textContent = "BID NOW!"; // Imposta il testo del link
    listItem.appendChild(linkElement); // Aggiungi il link al <li>
    auctions_list.appendChild(listItem); // Aggiungi l'elemento <li> completo alla lista principale
  });
}

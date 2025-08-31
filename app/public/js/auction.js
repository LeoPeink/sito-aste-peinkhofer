import { sendGETRequest, sendPOSTRequest, sendPUTRequest } from "./lib_requests.js";

//INIZIALIZZAZIONE
const urlParams = new URLSearchParams(window.location.search); //estrazione ID dall'url
const id = urlParams.get("id");
if (id == null) {
  window.location.replace("/all_auctions.html"); //se non c'è l'id nell'url, redirecta alla pagina di tutte le aste
}
const intervalloTimer = setInterval(gestioneCountdown, 1000);
gestioneCountdown();

//PULSANTE PER INSERIRE NUOVE OFFERTE
const requestB = document.getElementById("requestB");
const responseP = document.getElementById("responseP");
requestB.addEventListener("click", async () => {
  const auction = await getAuction();
  const user = await sendGETRequest("/api/whoami");
  if (user._id && user._id != auction.creatorId) {
    //se sono autenticato
    const body = {
      bidderId: user._id,
      amount: parseFloat(document.getElementById("amount").value),
      bidDate: new Date().toISOString(),
    };
    const outputJson = await sendPOSTRequest(
      `/api/auctions/${auction._id}/bids`,
      body
    );

    responseP.innerText = JSON.stringify(outputJson.message);
  } else if(user._id == auction.creatorId) {
    responseP.innerText =
      "ERRORE: Il creatore dell'asta non può fare offerte sulla propria asta.";
  } else {
    responseP.innerText =
      "ERRORE: Bisogna essere autenticati per poter inserire offerte.";
  }
});



//TIMER BUSINESS
function fillHTML(auction) {

  const auction_div = document.getElementById("auction_div"); //estrai dal DOM il DIV di interesse
  const wrapper = document.getElementById("auction_div");
  wrapper.innerText = ""; //togli il messaggio di caricamento ed riempi la pagina html con i dettagli dell'asta

  let bids = auction.bids;
  //console.log(bids.length);
  let testoBids = auction.startingBid + "€" + " [nessuna offerta]";
  Object.assign(document.getElementById("amount"), {min:auction.startingBid});
  let sortedBids = [];
  if (bids.length>0) {  //formatta la pagina nel caso l'asta sia ancora bidless
    sortedBids = bids.slice().sort((a, b) => {return b.amount - a.amount;});    //ordina le offerte in ordine decrescente
    testoBids = "Prezzo attuale: " +sortedBids[0].amount + "€" + ", offerta fatta il " + sortedBids[0].bidDate; 
    Object.assign(document.getElementById("amount"), {min:sortedBids[0].amount});
  }


  let arr = [];
  arr.push(Object.assign(document.createElement("h2"),{innerText: auction.title }));
  arr.push(Object.assign(document.createElement("p"), {innerText: auction.description,}));
  arr.push(Object.assign(document.createElement("p"), {innerText: "Venditore:" + auction.creatorId,}));
  arr.push(Object.assign(document.createElement("p"), {innerText: "Prezzo di partenza: " + auction.startingBid + "€",}));
  arr.push(Object.assign(document.createElement("p"), {innerText: testoBids,}));
  arr.push(Object.assign(document.createElement("p"), {innerText: "Scade tra:" }));
  arr.push(Object.assign(document.createElement("p"), {innerText: "",id: "countdown",}));
  wrapper.append(...arr); //aggiungi al div tutti gli elementi


  //Qui ho deciso deliberatamente di non richiamare /api/auction/:id/bids per evitare di oberare (ulteriormente) il DB di richieste... Ho già i dati che mi servono in "auction".
  const bids_history_div = document.getElementById('bids_history_div'); 
  bids_history_div.innerText = 'Storico offerte:';
  sortedBids.forEach((bid) => bids_history_div.append(Object.assign(document.createElement("p"), {innerText: JSON.stringify(bid), })));

  auction.bids = sortedBids; //riordina le offerte nell'oggetto "auctions" per poterle riutilizzare in seguito

  return;
}

async function gestioneCountdown() 
{
  let auction = await getAuction();

  fillHTML(auction);

  const scad = new Date(auction.endDate).getTime();
  const now = new Date().getTime(); // Ottieni l'ora attuale in millisecondi
  const remaining_time = scad - now; // Calcola la distanza dalla scadenza

  const dd = Math.floor(remaining_time / (1000 * 60 * 60 * 24));
  const hh = Math.floor(
    (remaining_time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const mm = Math.floor((remaining_time % (1000 * 60 * 60)) / (1000 * 60));
  const ss = Math.floor((remaining_time % (1000 * 60)) / 1000);

  const displayGiorni = String(dd).padStart(2, "0");
  const displayOre = String(hh).padStart(2, "0");
  const displayMinuti = String(mm).padStart(2, "0");
  const displaySecondi = String(ss).padStart(2, "0");

  const pageTimer = document.getElementById("countdown"); // Recupera l'elemento HTML e aggiorna il suo contenuto
  if (remaining_time > 0) {   //SE L'ASTA È ANCORA IN CORSO
    pageTimer.innerText = `${displayGiorni} giorni, ${displayOre} ore, ${displayMinuti} minuti, ${displaySecondi} secondi`;
    //riordina le aste
  } 
  else                //SE INVECE È SCADUTA
    {
    pageTimer.innerText = "SCADUTO!";
    //rendi non clickabile il bottone di offerta
    document.getElementById("amount").disabled = true;
    document.getElementById("requestB").disabled = true;
    console.log(auction.bids[0].bidderId);
    clearInterval(intervalloTimer);
    if(auction.bids.length==0) {return;} //se non ci sono offerte non fare nulla
    else
    {
      const outputWinnerJson = await sendPUTRequest(
      `/api/auctions/${auction._id}/winner`,
      { winnerId: auction.bids[0].bidderId, }
    );
    }    
    
    
  }
}



//FUNZIONI AUSILIARIE
async function getAuction() {
  const outputJson = await sendGETRequest(`/api/auctions/${id}`); //invio richiesta al backend per avere tutti i dettagli dell'asta
  //console.log('oj: ' + JSON.stringify(outputJson)); //debug
  //console.log('oj.error ' + outputJson.error); //debug
  if (outputJson.error || outputJson.title == null) {
    //else superfluo, il redirect previene l'esecuzione di entrambi
    window.location.replace("/public/404");
  }
  const auction = { ...outputJson };
  return auction;
}



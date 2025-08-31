import { sendGETRequest, sendPOSTRequest } from "./lib_requests";

const fetchAuctionInsertButton = document.getElementById("addAuction");
const fetchRegisterAnswer = document.getElementById("auctionResponse");
fetchAuctionInsertButton.addEventListener("click", async () => {
  if(document.getElementById("endDate").value < Date.now()) { //se la data di fine è nel passato
    fetchRegisterAnswer.textContent = "ERRORE: La data di fine asta deve essere nel futuro.";
    return;
  }
  if(document.getElementById("startingPrice").value <= 0) { //se il prezzo di partenza è negativo
    fetchRegisterAnswer.textContent = "ERRORE: Il prezzo di partenza deve essere maggiore di 0.";
    return;
  }
  const user = await sendGETRequest("/api/whoami");
  if (user.username != null) {    //dovrebbe essere unreachable se non si è loggati... Just in case...
    const auctionData = {
      title: document.getElementById("title").value,
      description: document.getElementById("description").value,
      creatorId: user._id,
      startingBid: parseFloat(document.getElementById("startingPrice").value),
      currentBid: 0,
      endDate: document.getElementById("endDate").value,
      winnerId: "",
      bids: [],
    };
    if (auctionData.title.length < 1 || auctionData.title.length > 50 || auctionData.description.length < 1 || auctionData.description.length > 500) {
      fetchRegisterAnswer.textContent = "ERRORE: Titolo e descrizione devono rispettare i limiti di lunghezza.";
      return;
    }
    if(new Date(auctionData.endDate) <= new Date()) {
      fetchRegisterAnswer.textContent = "ERRORE: La data di fine asta deve essere nel futuro.";
      return;
    }
    if(isNaN(auctionData.startingBid) || auctionData.startingBid <= 0) {
      fetchRegisterAnswer.textContent = "ERRORE: Il prezzo di partenza deve essere un numero positivo.";
      return;
    }
    if(auctionData.startingBid % 1 != 0 && auctionData.startingBid.toString().split(".")[1].length > 2) {
      fetchRegisterAnswer.textContent = "ERRORE: Il prezzo di partenza può avere al massimo due cifre decimali.";
      return;
    }
    const response = await sendPOSTRequest("/api/auctions", auctionData);
    fetchRegisterAnswer.textContent = response.message; 
  }
  else
  {
      window.location.replace("/public/404");
  }
});

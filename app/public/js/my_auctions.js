import {sendGETRequest, sendPUTRequest, sendDELETERequest} from "./lib_requests.js";

( async () => {
    const user = await sendGETRequest('/api/whoami');   //controlla se l'utente è loggato, altrimenti 'whoami' lo redirecta a login
    if(user.username != null)   
    {
        const auctions = await sendGETRequest(`/api/auctions?uid=${user._id.toString()}`);
        insertHTML(auctions);                           //formatta i dati e mettili nella pagina
    }
})();

function insertHTML(auctions)
{
    const auctions_list = document.getElementById('list');
    auctions.forEach((auction) => {     //per ogni asta crea un elemento <li> con i suoi dati, un bottone "salva" e un bottone "elimina" asta
    const listItem = document.createElement("li"); 
    //crea due textarea per titolo e descrizione e dei p per gli altri campi:
    listItem.append(Object.assign(document.createElement("textarea"), {placeholder: "TITOLO",innerText: auction.title,id:`title${auction._id}`,}));
    listItem.append(Object.assign(document.createElement("textarea"), {placeholder: "descrizione",innerText:auction.description,id:`description${auction._id}`,}));
    listItem.append(Object.assign(document.createElement("p"), {innerText: `ID: ${auction._id}`,}));
    listItem.append(Object.assign(document.createElement("p"), {innerText: `starting bid: ${auction.startingBid}`,}));
    listItem.append(Object.assign(document.createElement("p"), {innerText: `current bid ${auction.currentBid}`,}));
    listItem.append(Object.assign(document.createElement("p"), {innerText: `End Date ${auction.endDate}`,}));
    listItem.append(Object.assign(document.createElement("p"), {innerText: `bids: ${auction.bids.length}`,}));

    // Crea l'elemento <a> per il link alla pagina dell'asta
    const linkElement = document.createElement("a");
    linkElement.href = `/auction?id=${auction._id}`; 
    linkElement.textContent = "All details"; 
    listItem.appendChild(linkElement);
    
    //crea il pulsante "salva"
    const saveButton = document.createElement("button");
    saveButton.innerText = 'SALVA';
    const responseP = document.createElement("p");
    responseP.id = `${auction._id}responseP`;
    saveButton.addEventListener("click",async () =>     //listener per il click sul bottone "salva"
    {
        //piglia gli elementi delle due textarea
        const editTitolo = document.getElementById(`title${auction._id}`).value;
        const editDescrizione = document.getElementById(`description${auction._id}`).value;
        const body = {
            title: editTitolo,
            description: editDescrizione,
        }
        const res = await sendPUTRequest(`/api/auctions/${auction._id}`,body);  //manda la richiesta di modifica
        responseP.innerText = `${JSON.stringify(res.message)}`;
    });


    //crea il bottone "elimina"
    const delButton = document.createElement("button");
    delButton.innerText = 'ELIMINA';
    delButton.addEventListener("click",async () =>  //listener per il click sul bottone "elimina"
    {
        const res = await sendDELETERequest(`/api/auctions/${auction._id}`); 
        if(res)
        {
            responseP.innerText = `Asta eliminata con successo`;
            auctions_list.removeChild(listItem);    
        }else
        responseP.innerText = `${JSON.stringify(res.status)} Errore nell'eliminazione dell'asta`;
    });


    listItem.appendChild(responseP);
    listItem.appendChild(saveButton);
    listItem.appendChild(delButton);

    auctions_list.appendChild(listItem); // Aggiungi l'elemento <li> completo alla lista principale
  });
}



/*
    --------------- HTML DA INSERIRE NELLA PAGINA -----------------
    <ul id="list">
          <li>
            <div class="sth">
              <h5><textarea placeholder="TITOLO ASTA">cane robot assassino...titolo</textarea></h5>
              <h6><textarea placeholder="descrizione dell'asta">cane robot assassino...descrizione</textarea></h6>
              <p>prop</p>
              <p>prop</p>
              <p>prop</p>
              <p>prop</p>
              <p>prop</p>
              <p>prop</p>
            <button id="save">Salva</button>
            </div>
          </li>
    </ul>
    */
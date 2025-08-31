import {sendGETRequest, sendPUTRequest, sendDELETERequest} from "./lib_requests.js";

(async () => {
  const searchTextArea = document.getElementById("searchInput");
  const users_list = document.getElementById("users_list");
  const query = searchTextArea.value;
  const users = await sendGETRequest(`/api/users?username=${encodeURIComponent(query)}`);
  insertHTML(users);
  searchTextArea.addEventListener("input", async (event) => {
    const query = searchTextArea.value;
    const users = await sendGETRequest(`/api/users?username=${encodeURIComponent(query)}`);
    insertHTML(users);
  });
})();



function insertHTML(users)
{
  const users_list = document.getElementById('users_list');
  users_list.innerText = '';      //pulisci la lista
  if(users.length === 0)
  {
    const noResultItem = document.createElement("li");
    noResultItem.textContent = "Nessun utente trovato";
    users_list.appendChild(noResultItem);
    return;
  }
  users.forEach((element) => {
    const listItem = document.createElement("li"); // Crea l'elemento <li>
    

        listItem.append(Object.assign(document.createElement("h3"), {innerText: 'username: '+element.username,}));
        listItem.append(Object.assign(document.createElement("h4"), {innerText: 'name: '+element.name,}));
        listItem.append(Object.assign(document.createElement("h4"), {innerText:'surname: '+ element.surname,}));
        listItem.append(Object.assign(document.createElement("p"), {innerText: 'user ID: '+element._id,}));

    const linkElement = document.createElement("a");     // Crea l'elemento <a>
    linkElement.href = `/users?id=${element._id}`; // Imposta l'attributo href del bottone
    linkElement.textContent = `Storico aste vinte da ${element.username}`; // Imposta il testo del bottone
    listItem.appendChild(linkElement); // Aggiungi il bottone al <li>
    users_list.appendChild(listItem); // Aggiungi l'elemento <li> completo alla lista principale
  });
}


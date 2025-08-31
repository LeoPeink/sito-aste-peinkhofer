import {sendGETRequest} from "./lib_requests.js";

(async () => {
  //MODIFICA ASYNC 
  const element = await sendGETRequest("/api/whoami");

  const user_props_div = document.getElementById("profile");

    user_props_div.innerText = '';      //pulisci la lista

        user_props_div.append(Object.assign(document.createElement("h3"), {innerText: 'username: '+element.username,}));
        user_props_div.append(Object.assign(document.createElement("h4"), {innerText: 'name: '+element.name,}));
        user_props_div.append(Object.assign(document.createElement("h4"), {innerText:'surname: '+ element.surname,}));
        user_props_div.append(Object.assign(document.createElement("p"), {innerText: 'user ID: '+element._id,}));

    const linkElement = document.createElement("a");     // Crea l'elemento <a>
    linkElement.href = `/users?id=${element._id}`; // Imposta l'attributo href del bottone
    linkElement.textContent = `Storico aste vinte da ${element.username}`; // Imposta il testo del bottone
    user_props_div.appendChild(linkElement); // Aggiungi il bottone al div
})();

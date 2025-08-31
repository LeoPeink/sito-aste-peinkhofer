async function sendGETRequest(url) {
  try {
    const request = new Request(url, {});   //prepara la richiesta
    const response = await fetch(request); 
    checkRequestResponse(response);         //1) controllo lo status della risposta
    const data = await response.json();     //2) estraggo i dati dalla risposta
    return data;                            //3) restituisco i dati
  } catch (error) {
    console.error("Si è verificato un errore durante l'operazione GET", error);
    return { error: error.message };
  }
}

async function sendPOSTRequest(url, objectBody) {
  try {
    const request = new Request(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(objectBody),
    });
    const response = await fetch(request);
    checkRequestResponse(response);
    const data = await response.json(); 
    return data;
  } catch (error) {
    console.error("Si è verificato un errore durante l'operazione POST", error);
    return { error: error.message };
  }
}

async function sendPUTRequest(url, objectBody) {
  try {
    const request = new Request(url, { method: "PUT", headers: { "Content-Type": "application/json",},
      body: JSON.stringify(objectBody),
    });

    const response = await fetch(request);
    checkRequestResponse(response);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Si è verificato un errore durante l'operazione PUT", error);
    return { error: error.message };
  }
}

async function sendDELETERequest(url, objectBody) {
  try {
    const request = new Request(url, { method: "DELETE", headers: { "Content-Type": "application/json",},
      body: JSON.stringify(objectBody),
    });
    const response = await fetch(request);
    checkRequestResponse(response);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Si è verificato un errore durante l'operazione DELETE", error);
    return { error: error.message };
  }
}

//UTILS
function checkRequestResponse(response) {
  if (!response.ok) {
    //se lo status non è ok
    throw new Error(`Errore HTTP! Stato: ${response.status}`);
  }
}

export { sendGETRequest, sendPOSTRequest, sendPUTRequest, sendDELETERequest };

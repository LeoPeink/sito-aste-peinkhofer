import { sendPOSTRequest } from "./lib_requests.js";

const requestB = document.getElementById("requestB");
const responseP = document.getElementById("responseP");
requestB.addEventListener("click", async (event) => {
  const userData = {
    name: document.getElementById("name").value,
    surname: document.getElementById("surname").value,
    username: document.getElementById("username").value,
    password: document.getElementById("password").value,
  };

  const response = await sendPOSTRequest("/api/auth/signup", userData);
  if (response.error) {
    console.log(response);
    responseP.innerText = `${response.error}`;
    return;
  } else {
    responseP.innerText = response.message;
    const loginLink = document.createElement("a");
    loginLink.href = "/login";
    loginLink.textContent = "Accedi";
    requestB.disabled = true;
    const div = document.getElementById("reg_div");
    div.append(loginLink);
  }
});

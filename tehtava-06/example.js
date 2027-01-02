// example.js

const getMembers = count => new Promise((resolve, reject) => {
  const apiUrl = `https://api.randomuser.me/?nat=FI&results=${count}`;
  const request = new XMLHttpRequest();
  request.open("GET", apiUrl);
  request.onload = () => {
    if (request.status === 200) {
        const data = JSON.parse(request.response);
        resolve(data.results);
    } else {
        reject(new Error("HTTP " + request.status));
    }
  };
  request.onerror = () => reject(new Error("Verkkovirhe"));
  request.send();
});

const displayFiveFinnishFakeMembers = () => {
  getMembers(5)
    //.then(olio => olio.results)
    .then(oliotIhmiset => oliotIhmiset.map(olioIhminen => olioIhminen.name))
    .then(oliotNames => oliotNames.map(olioName => `${olioName.first} ${olioName.last}`))
    .then(names => {
      document.querySelector("#list").replaceChildren();
      document.querySelector("#error").textContent = "";
      for (const name of names) {
        const li = document.createElement("li");
        li.textContent = name;
        document.querySelector("#list").append(li);
      }
    })
    .catch(err => document.querySelector("#error").textContent = err.message);
};

function initiateApplication() {
  const fetchButton = document.querySelector("#b1");
  fetchButton.addEventListener("click", displayFiveFinnishFakeMembers);
}

window.addEventListener("load", () => {
  initiateApplication();
});
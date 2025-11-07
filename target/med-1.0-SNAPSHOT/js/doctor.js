"use strict";

function initDateSelector() {
  document.querySelector(
    "#randevouzListTop"
  ).innerHTML = `<label for="start">Choose a date:</label>
  <input type="date" id="date" name="date"
   value=${new Date().toLocaleDateString("en-CA")}
   onchange="showRandevouz()">
  `;
  showRandevouz();
}

function createRandevouzTable() {
  document.querySelector(
    "#randevouzListBody"
  ).innerHTML = ` <table class="table table-striped table-responsive-md btn-table" id="docAppointmentTable">
  <thead>
    <tr>
      <th>#</th>
      <th>Patient's Name</th>
      <th>Time of Appointment</th>
      <th>Cancel</th>
      <th>Done</th>
    </tr>
  </thead>
  <tbody id="docRandevouzTblBody"> </tbody>
          
  </table>
  `;
}

function createRandevouzList(randevouzList) {
  const tbodyElement = document.getElementById("docRandevouzTblBody");
  let trElement,
    th,
    tdName,
    tdTime,
    tdButtonC,
    cancelButton,
    doneButton,
    tdButtonD;

  const noneFound = document.createElement("h4");
  noneFound.innerHTML = "No appointments found for this date";
  if (randevouzList.length == 0) {
    tbodyElement.appendChild(noneFound);
  } else {
    for (let index = 0; index < randevouzList.length; index++) {
      const randevouz = randevouzList[index];
      let patientName = randevouz.firstname;
      let time = randevouz.date_time;
      trElement = document.createElement("tr");
      trElement.id = randevouz.randevouz_id;
      th = document.createElement("th");
      th.innerHTML = index;

      tdName = document.createElement("td");
      tdName.innerHTML = patientName;

      tdTime = document.createElement("td");
      tdTime.innerHTML = time;

      tdButtonC = document.createElement("td");
      cancelButton = document.createElement("button");
      cancelButton.setAttribute("class", "btn btn-primary btn-xs");
      cancelButton.setAttribute("id", "cancelBtn");
      cancelButton.innerHTML = "Cancel";
      cancelButton.onclick = () => {
        cancel(randevouz.randevouz_id);
      };
      tdButtonC.appendChild(cancelButton);

      tdButtonD = document.createElement("td");
      doneButton = document.createElement("button");
      doneButton.setAttribute("class", "btn btn-primary btn-xs");
      doneButton.setAttribute("id", "doneBtn");
      doneButton.innerHTML = "Done";
      doneButton.onclick = () => {
        done(randevouz.randevouz_id);
      };
      tdButtonD.appendChild(doneButton);

      trElement.appendChild(th);
      trElement.appendChild(tdName);
      trElement.appendChild(tdTime);
      trElement.appendChild(tdButtonC);
      trElement.appendChild(tdButtonD);

      tbodyElement.appendChild(trElement);
    }
  }
}

function showRandevouz() {
  let date = document.getElementById("date").value;
  const xhr = new XMLHttpRequest();
  // xhr.withCredentials = true;

  xhr.addEventListener("readystatechange", function () {
    if (this.readyState === this.DONE && this.status == 200) {
      createRandevouzTable();
      createRandevouzList(JSON.parse(this.responseText));
    }
  });

  xhr.open("GET", "/med/Randevouz?docId=" + 1 + "&date=" + date);
  xhr.send();
}

function cancel(randevouzId) {
  document.getElementById(randevouzId).style.background = "orange";

  // let xhr = new XMLHttpRequest();
  // xhr.onload = function () {
  //   if (xhr.readyState === 4 && xhr.status === 200) {
  //     document.getElementById("login-error").innerHTML = "";
  //     document.querySelector("#header-title").innerHTML = "Welcome " + username;
  //     document.querySelector("#singInForm").remove();
  //     document.querySelector("#user-options").style = "display:flex";
  //     changeView("edit");
  //   } else if (xhr.status !== 200) {
  //     // 2 show error message
  //     document.getElementById("login-error").innerHTML =
  //       "Please make sure your username & password are correct..";
  //   }
  // };
  // //let data = document.getElementById("singIn").serialize();
  // xhr.open("GET", "GetUser?username=" + username + "&password=" + password);
  // xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  // xhr.send();
}

function done(randevouzId) {
  document.getElementById(randevouzId).style.background = "lightgreen";
}

function showPatientHistory() {
  const xhr = new XMLHttpRequest();
  // xhr.withCredentials = true;

  xhr.addEventListener("readystatechange", function () {
    if (this.readyState === this.DONE && this.status == 200) {
      let randevouzList = JSON.parse(this.responseText);

      document.querySelector(
        "#historyBody"
      ).innerHTML = ` <table class="table table-striped table-responsive-md btn-table" id="docAppointmentTable">
      <thead>
        <tr>
          <th>#</th>
          <th>Patient's Name</th>
          <th>Time of Appointment</th>
          <th>Cancel</th>
          <th>Appointment is complete</th>
        </tr>
      </thead>
      <tbody id="docRandevouzTblBody"> </tbody>
              
      </table>
      `;
      let tbodyElement = document.getElementById("docRandevouzTblBody");
      let trElement,
        th,
        tdName,
        tdTime,
        tdButtonC,
        cancelButton,
        doneButton,
        tdButtonD;

      for (let index = 0; index < randevouzList.length; index++) {
        const randevouz = randevouzList[index];
        let patientName = randevouz.firstname;
        let time = randevouz.date_time;
        trElement = document.createElement("tr");
        th = document.createElement("th");
        th.innerHTML = index;

        tdName = document.createElement("td");
        tdName.innerHTML = patientName;

        tdTime = document.createElement("td");
        tdTime.innerHTML = time;

        tdButtonC = document.createElement("td");
        cancelButton = document.createElement("button");
        cancelButton.setAttribute("class", "btn btn-primary btn-xs");
        cancelButton.setAttribute("id", "cancelBtn");
        cancelButton.innerHTML = "Cancel";
        tdButtonC.appendChild(cancelButton);

        tdButtonD = document.createElement("td");
        doneButton = document.createElement("button");
        doneButton.setAttribute("class", "btn btn-primary btn-xs");
        doneButton.setAttribute("id", "doneBtn");
        doneButton.innerHTML = "Done";

        tdButtonD.appendChild(doneButton);

        trElement.appendChild(th);
        trElement.appendChild(tdName);
        trElement.appendChild(tdTime);
        trElement.appendChild(tdButtonC);
        trElement.appendChild(tdButtonD);

        tbodyElement.appendChild(trElement);

        // table.appendChild(tbodyElement);

        // document.querySelector("#docMainBody").appendChild();
      }
    }
  });

  xhr.open("GET", "/med/Randevouz?docId=" + 1 + "&date=" + date);
  xhr.send();

  // tdButtonH = document.createElement("td");
  // historyButton = document.createElement("button");
  // historyButton.setAttribute("class", "btn btn-primary btn-xs");
  // historyButton.setAttribute("id", "historyBtn");
  // historyButton.innerHTML = "history";
  // historyButton.addEventListener("click", showPatientHistory);
  // tdButtonH.appendChild(historyButton);
}

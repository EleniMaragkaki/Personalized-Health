

"use strict";
function showRandevouz() {
    document.querySelector("#edit-btn").style = "";
    document.querySelector("#bmi-btn").style = "";
    document.querySelector("#doctors-btn").style =
      "border-bottom: 7px solid blue;";
    const xhr = new XMLHttpRequest();
    // xhr.withCredentials = true;
  
    xhr.addEventListener("readystatechange", function () {
      if (this.readyState === this.DONE && this.status == 200) {
        let doctorList = JSON.parse(this.responseText);
        let docCards = "";
        for (let index = 0; index < doctorList.length; index++) {
          const doctor = doctorList[index];
          docCards =
            docCards +
            `
           <div class="doctor-card">
             <h1>${doctor.firstname + " " + doctor.lastname}</h1>
             <h2>${doctor.specialty}</h2>
             <h2>${doctor.city + "," + doctor.address}</h2>
             <h3>${doctor.telephone}</h3>
             <p>${doctor.doctor_info}</p>
           </div>
           `;
        }
  
        document.querySelector("#outerDiv").innerHTML =
          '<div class="doctor-card-list">' + docCards + "</div>";
      }
    });
  
    xhr.open("GET", "/med/getDoctors");
    xhr.send();
  }
  
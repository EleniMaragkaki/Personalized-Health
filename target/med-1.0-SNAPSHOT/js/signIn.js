/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
"use strict";
var username = "";
var password = "";

function signInRequest(event) {
  event.preventDefault();
  username = document.getElementById("username").value;
  password = document.getElementById("password").value;
  var xhr = new XMLHttpRequest();
  xhr.onload = function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
      // 1 Create session - delayed
      // 1 Fetch logged in page (user page)
      document.getElementById("login-error").innerHTML = "";
      document.querySelector("#header-title").innerHTML = "Welcome " + username;
      document.querySelector("#singInForm").remove();
      document.querySelector("#user-options").style = "display:flex";
      changeView("edit");
    } else if (xhr.status !== 200) {
      // 2 show error message
      document.getElementById("login-error").innerHTML =
        "Please make sure your username & password are correct..";
    }
  };

  //var data = document.getElementById("singIn").serialize();
  xhr.open("GET", "GetUser?username=" + username + "&password=" + password);
  xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  xhr.send();
}

function changeView(typeOfView) {
  switch (typeOfView) {
    case "edit":
      showEditForm();
      break;
    case "bmi":
      showBmi();
      break;
    case "doctors":
      showDoctors();
      break;
    default:
      break;
  }
}

function showEditForm() {
  document.querySelector("#edit-btn").style = "border-bottom: 7px solid blue;";
  document.querySelector("#bmi-btn").style = "";
  document.querySelector("#doctors-btn").style = "";
  const xhr = new XMLHttpRequest();
  // xhr.withCredentials = true;

  xhr.addEventListener("readystatechange", function () {
    if (this.readyState === this.DONE && this.status == 200) {
      let user = JSON.parse(this.responseText);
      const username = user.username;
      const email = user.email;
      const password = user.password;
      const conf = user.password;
      const firstname = user.firstname;
      const lastname = user.lastname;
      const birthdate = user.birthdate;
      const male = user.gender === "male" ? true : false;
      const female = user.gender === "female" ? true : false;
      const other = user.gender === "N/A" ? true : false;
      const amka = user.amka;
      const country = user.country;
      const city = user.city;
      const address = user.address;
      //const map =  user.;
      const telephone = user.telephone;
      const height = user.height;
      const weight = user.weight;
      const blooddonor = user.blooddonor === 1 ? true : false;
      const no = user.blooddonor === 0 ? true : false;
      const bloodtype = user.bloodtype;
      //   console.log(document.querySelector("#outerDiv"));
      document.querySelector("#outerDiv").innerHTML = `
  <form id="editForm" onsubmit="updateUserData(event)">
  <label for="username">*Username:        
  <input
    disabled
    id="username"
    value="${username}"
    name="username"
    pattern="[A-Za-z0-9]{8,}"
    title="Your username should be at least 8 chars long"
  />
 
  <span id="usernameErrorsame"></span></label>
 </label>
 
  <label for="email">*E-mail:
  <input
  onchange="validateEmail(event)"
    type="email"
    id="email"
    name="email"
    value="${email}"
    pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$"
    title="Please input a valid e-mail adress"
  />
 
  <span id="emailErrorsame"></span></label>
 
  <label for="password">*Password:
  <input
    type="password"
    id="password"
    name="password"
    value="${password}"
    title="Please input 8-15 characters  with  at least one character, one
  number and one symbol (e.g., ‘#’, ‘$’, ‘%’)"
 
  />
  
 
  <input type="checkbox" onclick="passwordStrength()" />     Show Password strength
 
  <span id="passwordStrength"></span>
 
 
  <input type="checkbox" onclick="showPassword()" />Show Password
 </label>
 
 
 
 
  <label for="conf-password">*Confirm Password:
  <input
    type="password"
    id="conf-password"
    name="conf-password"
    title="Confirm password"
    value="${password}"
    onchange="passwordMatch(event)"
  />
  <span id="passwordError"></span>
  </span>
  </label>
 
  <label for="firstname">*Name:
  <input
 
    id="firstname"
    name="firstname"
    value="${firstname}"
    pattern="[A-Za-z ]{3,30}"
    title="3 to 30 chars"
  />
 </label>
 
  <label for="lastname">*Surname:
  <input
 
    id="lastname"
    name="lastname"
    value="${lastname}"
    pattern="[A-Za-z ]{3,30}"
    title="3 to 30 chars"
  />
 </label>
 
  <label for="birthdate">*Birth Date:
  <input  value="${birthdate}" id ="birthdate" type="date"/>
 </label>
 
  <label>
  <p>Please select your gender:</p>
  <span class="gender">
    <label class="checkradio-label" for="male"
      >Male
      <input checked="${male}" type="radio" id="male" name="sex" value="male" />
    </label>
 
  <label class="checkradio-label" for="female">Female
      <input  checked="${female}" type="radio" id="female" name="sex" value="female" />
    </label>
 
  <label class="checkradio-label" for="other">N/A
      <input type="radio" id="N/A" name="sex" value="N/A" />
    </label>
  </span>
  </label>
 
  <label for="amka">*AMKA:
  <input id="amka" disabled value="${amka}" name="amka" pattern="[0-9]{11}" title="11 integers" onchange="handleAmkaChange(event)" />
  </label>

  <label for="country">Change your country:
   <input
     value="${country}"
     id="country"
     name="country"
     />
  </label>
  <label for="city">*Town:
  <input
    value="${city}"
    id="city"
    name="city"
    pattern="[A-Za-z ]{3,50}"
    title="3 to 50 chars"
  />
 </label>
 
  <label for="address">
    
    <span id="addressLabel">*Address:</span>
  <input
    value="${address}"
    id="address"
    name="address"
    pattern="[A-Za-z ]{3,50}"
    title="3 to 50 chars"
    onchange="validateAddress()"
  />
  
 </label>

 <label for="map">
 <span id="addressError"></span>
 
 
  <button id="showMap" type="button" onclick="showMapOnClick()">Refresh Map</button>
  <span id="map"></span>
  <span id="marker"></span>
 </label>
 
  <label for="telephone">*Phone:
  <input
    value="${telephone}"
    type="number"
    id="telephone"
    name="telephone"
    pattern="{0,14}"
    title="Up to 14 integers"
  />
 </label>
 
  <label for="height">*Height:
  <input
    value="${height}"
    type="number"
    id="height"
    name="height"
    min="100"
    max="250"
    title="From 100cm to 250cm"
  />
 </label>
 
  <label for="weight">*Weight:
  <input
    value="${weight}"
    type="number"
    step="0.01"
    id="weight"
    name="weight"
    min="20"
    max="300"
    title="From 20cm to 300cm"
  />
 </label>
 
  <label class="radio-btns">
  <p>*Blood Donor:</p>
  <span class="blooddonor">
    <label for="blooddonor_yes" class="checkradio-label"
      >Yes
      <input checked="${blooddonor}" type="radio" id="donor_yes" name="blooddonor_yes"  />
    </label>
 
  <label for="blooddonor_no" class="checkradio-label">No
      <input checked="${no}" type="radio" id="donor_no" name="blooddonor_no"  />
    </label>
  </span>
  </label>
 
  <label for="bloodtype">*Blood Type:
  <select id="bloodtype" name="bloodtype">
    <option value="A-">A-</option>
    <option value="A+">A+</option>
    <option value="B-">B-</option>
    <option value="B+">B+</option>
    <option value="AB">AB</option>
    <option value="0-">0-</option>
 
    <option value="0+">0+</option>
    <option value="Unknown">Unknown</option>
  </select>
 </label>
 
  <label for="submit">
  <input name="submit" type="submit" />
 </label>
 </form>

 `;
    }
  });

  xhr.open(
    "GET",
    "/med/EditSimpleUser?username=" + username + "&password=" + password
  );
  xhr.send();
}

function showBmi() {
  const xhr = new XMLHttpRequest();
  xhr.addEventListener("readystatechange", function () {
    if (this.readyState === this.DONE && this.status == 200) {
      let user = JSON.parse(this.responseText);
      const height = user.height;
      const weight = user.weight;
      document.querySelector("#edit-btn").style = "";
      document.querySelector("#bmi-btn").style =
        "border-bottom: 7px solid blue;";
      document.querySelector("#doctors-btn").style = "";
      document.querySelector("#outerDiv").innerHTML = `
  <div class="bmi-section">
    <label for="height">*Height:
    <input
      value="${height}"
      type="number"
      id="height"
      name="height"
      min="100"
      max="250"
      title="From 100cm to 250cm"
    />
    </label>
  
    <label for="weight">*Weight:
      <input
        value="${weight}"
        type="number"
        step="0.01"
        id="weight"
        name="weight"
        min="20"
        max="300"
        title="From 20cm to 300cm"
      />
    </label>
    <button onclick="refreshBmi()">Refresh</button>
    <h1>Your BMI: <span id="bmi-value"></span> </h1>
    <h1>Your health condition: <span id="health-value"></span> </h1>
    <h1>Your Ideal weight: <span id="ideal-weight-value"></span> </h1>
 </div>
 `;
      refreshBmi();
    }
  });
  xhr.open(
    "GET",
    "/med/EditSimpleUser?username=" + username + "&password=" + password
  );
  xhr.send();
}

function showDoctors() {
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

function refreshBmi() {
  //API CALL
  const weight = parseInt(document.querySelector("#weight").value);
  const height = parseInt(document.querySelector("#height").value);

  const xhr = new XMLHttpRequest();
  xhr.addEventListener("readystatechange", function () {
    if (this.readyState === this.DONE && this.status == 200) {
      let user = JSON.parse(this.responseText);
      const gender = user.gender;
      console.log(user.birthdate);
      // console.log(user.birthdate.getFullYear())
      // (user.birthdate).substring(0, 4);
      let birthdate = new Date(user.birthdate);

      // let birthdate = user.birthdate;
      console.log(birthdate);

      var difference = Date.now() - birthdate.getTime();
      var ageDate = new Date(difference);
      var age = Math.abs(ageDate.getUTCFullYear() - 1970);
      const xhrFitness = new XMLHttpRequest();
      // xhr.withCredentials = true;

      xhrFitness.addEventListener("readystatechange", function () {
        if (this.readyState === this.DONE) {
          const responseData = JSON.parse(this.response).data;
          console.log(responseData);
          document.querySelector("#bmi-value").innerHTML = responseData.bmi;
          document.querySelector("#health-value").innerHTML =
            responseData.health + "(" + responseData.healthy_bmi_range + ")";
          getIdealWeight(gender, height);
        }
      });
      xhrFitness.open(
        "GET",
        "https://fitness-calculator.p.rapidapi.com/bmi?age=" +
          age +
          "&weight=" +
          weight +
          "&height=" +
          height,
        true
      );
      xhrFitness.setRequestHeader(
        "x-rapidapi-host",
        "fitness-calculator.p.rapidapi.com"
      );
      xhrFitness.setRequestHeader(
        "x-rapidapi-key",
        "38ab31a8efmsh133dbe7d5e6ea81p14729bjsn2bc4eeb420fe"
      );
      xhrFitness.send();
    }
  });
  xhr.open(
    "GET",
    "/med/EditSimpleUser?username=" + username + "&password=" + password
  );
  xhr.send();
}

function getIdealWeight(gender, height) {
  console.log(gender, height);
  try {
    const xhr = new XMLHttpRequest();

    xhr.addEventListener("readystatechange", function () {
      if (this.readyState === this.DONE) {
        document.querySelector("#ideal-weight-value").innerHTML = JSON.parse(
          this.responseText
        ).data.Devine;
      }
    });

    xhr.open(
      "GET",
      "https://fitness-calculator.p.rapidapi.com/idealweight?gender=" +
        gender.toLowerCase() +
        "&height=" +
        height,
      true
    );
    xhr.setRequestHeader(
      "x-rapidapi-host",
      "fitness-calculator.p.rapidapi.com"
    );
    xhr.setRequestHeader(
      "x-rapidapi-key",
      "38ab31a8efmsh133dbe7d5e6ea81p14729bjsn2bc4eeb420fe"
    );
    xhr.send();
  } catch (err) {
    throw new Error("mothefaka");
  }
}

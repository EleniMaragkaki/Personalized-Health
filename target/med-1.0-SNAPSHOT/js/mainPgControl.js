function loadSignIn()
{ 
    document.querySelector("#mainPg").innerHTML = `
   
    <h1 id="createAcclogo">Σύνδεση</h1>
      <form id="singInForm" onsubmit="signInRequest(event)">
        <div id="detectError"></div>
        <label for="username"
          >*Username:
          <input
            id="username"
            name="username"
            title="Please enter your username"
          />
        </label>

        <label for="password"
          >*Password:
          <input
            id="password"
            name="password"
            type="password"
            title="Please enter your password"
          />
        </label>

        <label for="loginLabel">
          <input name="Login" type="submit" />
        </label>
      </form>
      <div id="login-error" class="unsuccesful-login"></div>
    </div>
  </body>
</html>
`;
}
function loadSignUp(){
  
    document.querySelector("#mainPg").innerHTML = `
    
    <div id="mainContent">
    <h1 id="createAcclogo">Δημιουργία Λογαριασμού</h1>
        <form id="medForm" onsubmit="validate(event)">
        
            <label for="username">*Username:        
            <input
              onchange="validateUsername(event)"
              id="username"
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
              pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$"
              title="Please input a valid e-mail adress"
            />
    
            <span id="emailErrorsame"></span></label>
          </label>
    
            <label for="password">*Password:
            <input
              type="password"
              id="password"
              name="password"
              pattern="(?=.*\d)(?=.*[A-Za-z])(?=.*[!@#$%^&*]).{8,15}"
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
              onchange="passwordMatch(event)"
            />
            <span id="passwordError"></span>
          </label>
    
            <label>
            <p>Please select type of user:</p>
            <span class="typeUser">
              <label for="simpleUser" class="checkradio-label"
                >Simple User (Default)
                <input
                  type="radio"
                  id="simpleUser"
                  name="typeUser"
                  value="simpleUser"
                  onclick="Usertype()"
                />
              </label>
    
            <label for="doctor" class="checkradio-label">Doctor
                <input type="radio" id="doctor" name="typeUser" value="doctor" onclick="Usertype()" />
              </label>
            </span>
            </label>
    
    
            <label id="ifDoctor" style="display:none">
    
                <p>Please select your speciality:</p>
                <span class="speciality">
                    <label class="checkradio-label" for="internist">Internist
                  <input type="radio" id="internist" name="speciality" value="internist" />
                </label>
    
            <label class="checkradio-label" for="general">General Practitioner
                  <input type="radio" id="general" name="speciality" value="general" />
                </label>
            </span>
    
            <label id="docInfolabel" for="docInfo">*Information about the doctor:
                <input id="docInfo" name="docInfo" pattern="[A-Za-z]{3,50}" title="3 to 50 chars" />
            </label>
    
            </label>
    
            <label for="firstname">*Name:
            <input
         
              id="firstname"
              name="firstname"
              pattern="[A-Za-z ]{3,30}"
              title="3 to 30 chars"
            />
          </label>
    
            <label for="lastname">*Surname:
            <input
     
              id="lastname"
              name="lastname"
              pattern="[A-Za-z ]{3,30}"
              title="3 to 30 chars"
            />
          </label>
    
            <label for="birthdate">*Birth Date:
            <input id ="birthdate" type="date"/>
          </label>
    
            <label>
            <p>Please select your gender:</p>
            <span class="gender">
              <label class="checkradio-label" for="male"
                >Male
                <input type="radio" id="male" name="sex" value="male" />
              </label>
    
            <label class="checkradio-label" for="female">Female
                <input type="radio" id="female" name="sex" value="female" />
              </label>
    
            <label class="checkradio-label" for="other">N/A
                <input type="radio" id="N/A" name="sex" value="N/A" />
              </label>
            </span>
            </label>
    
            <label for="amka">*AMKA:
            <input id="amka" name="amka" pattern="[0-9]{11}" title="11 integers" onchange="handleAmkaChange(event)" />
          
            <span id="amkaError"></span>
            <span id="amkaErrorexists"></span></label>
    
    
            <input type="button" id="getlocation" value="Find my location" onclick="getLocation()">
    
            <label for="country">*Choose your country:
            <select id="country" name="country">
              <option value="GR">Greece</option>
              <option value="AF">Afghanistan</option>
              <option value="AX">&Aring;land Islands</option>
              <option value="AL">Albania</option>
              <option value="DZ">Algeria</option>
              <option value="AS">American Samoa</option>
              <option value="AD">Andorra</option>
              <option value="AO">Angola</option>
              <option value="AI">Anguilla</option>
              <option value="AQ">Antarctica</option>
              <option value="AG">Antigua and Barbuda</option>
              <option value="AR">Argentina</option>
              <option value="AM">Armenia</option>
              <option value="AW">Aruba</option>
              <option value="AU">Australia</option>
              <option value="AT">Austria</option>
              <option value="AZ">Azerbaijan</option>
              <option value="BS">Bahamas</option>
              <option value="BH">Bahrain</option>
              <option value="BD">Bangladesh</option>
              <option value="BB">Barbados</option>
              <option value="BY">Belarus</option>
              <option value="BE">Belgium</option>
              <option value="BZ">Belize</option>
              <option value="BJ">Benin</option>
              <option value="BM">Bermuda</option>
              <option value="BT">Bhutan</option>
              <option value="BO">Bolivia, Plurinational State of</option>
              <option value="BA">Bosnia and Herzegovina</option>
              <option value="BW">Botswana</option>
              <option value="BV">Bouvet Island</option>
              <option value="BR">Brazil</option>
              <option value="IO">British Indian Ocean Territory</option>
              <option value="BN">Brunei Darussalam</option>
              <option value="BG">Bulgaria</option>
              <option value="BF">Burkina Faso</option>
              <option value="BI">Burundi</option>
              <option value="KH">Cambodia</option>
              <option value="CM">Cameroon</option>
              <option value="CA">Canada</option>
              <option value="CV">Cape Verde</option>
              <option value="KY">Cayman Islands</option>
              <option value="CF">Central African Republic</option>
              <option value="TD">Chad</option>
              <option value="CL">Chile</option>
              <option value="CN">China</option>
              <option value="CX">Christmas Island</option>
              <option value="CC">Cocos (Keeling) Islands</option>
              <option value="CO">Colombia</option>
              <option value="KM">Comoros</option>
              <option value="CG">Congo</option>
              <option value="CD">Congo, the Democratic Republic of the</option>
              <option value="CK">Cook Islands</option>
              <option value="CR">Costa Rica</option>
              <option value="CI">C&ocirc;te d'Ivoire</option>
              <option value="HR">Croatia</option>
              <option value="CU">Cuba</option>
              <option value="CY">Cyprus</option>
              <option value="CZ">Czech Republic</option>
              <option value="DK">Denmark</option>
              <option value="DJ">Djibouti</option>
              <option value="DM">Dominica</option>
              <option value="DO">Dominican Republic</option>
              <option value="EC">Ecuador</option>
              <option value="EG">Egypt</option>
              <option value="SV">El Salvador</option>
              <option value="GQ">Equatorial Guinea</option>
              <option value="ER">Eritrea</option>
              <option value="EE">Estonia</option>
              <option value="ET">Ethiopia</option>
              <option value="FK">Falkland Islands (Malvinas)</option>
              <option value="FO">Faroe Islands</option>
              <option value="FJ">Fiji</option>
              <option value="FI">Finland</option>
              <option value="FR">France</option>
              <option value="GF">French Guiana</option>
              <option value="PF">French Polynesia</option>
              <option value="TF">French Southern Territories</option>
              <option value="GA">Gabon</option>
              <option value="GM">Gambia</option>
              <option value="GE">Georgia</option>
              <option value="DE">Germany</option>
              <option value="GH">Ghana</option>
              <option value="GI">Gibraltar</option>
    
              <option value="GL">Greenland</option>
              <option value="GD">Grenada</option>
              <option value="GP">Guadeloupe</option>
              <option value="GU">Guam</option>
              <option value="GT">Guatemala</option>
              <option value="GG">Guernsey</option>
              <option value="GN">Guinea</option>
              <option value="GW">Guinea-Bissau</option>
              <option value="GY">Guyana</option>
              <option value="HT">Haiti</option>
              <option value="HM">Heard Island and McDonald Islands</option>
              <option value="VA">Holy See (Vatican City State)</option>
              <option value="HN">Honduras</option>
              <option value="HK">Hong Kong</option>
              <option value="HU">Hungary</option>
              <option value="IS">Iceland</option>
              <option value="IN">India</option>
              <option value="ID">Indonesia</option>
              <option value="IR">Iran, Islamic Republic of</option>
              <option value="IQ">Iraq</option>
              <option value="IE">Ireland</option>
              <option value="IM">Isle of Man</option>
              <option value="IL">Israel</option>
              <option value="IT">Italy</option>
              <option value="JM">Jamaica</option>
              <option value="JP">Japan</option>
              <option value="JE">Jersey</option>
              <option value="JO">Jordan</option>
              <option value="KZ">Kazakhstan</option>
              <option value="KE">Kenya</option>
              <option value="KI">Kiribati</option>
              <option value="KP">Korea, Democratic People's Republic of</option>
              <option value="KR">Korea, Republic of</option>
              <option value="KW">Kuwait</option>
              <option value="KG">Kyrgyzstan</option>
              <option value="LA">Lao People's Democratic Republic</option>
              <option value="LV">Latvia</option>
              <option value="LB">Lebanon</option>
              <option value="LS">Lesotho</option>
              <option value="LR">Liberia</option>
              <option value="LY">Libyan Arab Jamahiriya</option>
              <option value="LI">Liechtenstein</option>
              <option value="LT">Lithuania</option>
              <option value="LU">Luxembourg</option>
              <option value="MO">Macao</option>
              <option value="MK">Macedonia, the former Yugoslav Republic of</option>
              <option value="MG">Madagascar</option>
              <option value="MW">Malawi</option>
              <option value="MY">Malaysia</option>
              <option value="MV">Maldives</option>
              <option value="ML">Mali</option>
              <option value="MT">Malta</option>
              <option value="MH">Marshall Islands</option>
              <option value="MQ">Martinique</option>
              <option value="MR">Mauritania</option>
              <option value="MU">Mauritius</option>
              <option value="YT">Mayotte</option>
              <option value="MX">Mexico</option>
              <option value="FM">Micronesia, Federated States of</option>
              <option value="MD">Moldova, Republic of</option>
              <option value="MC">Monaco</option>
              <option value="MN">Mongolia</option>
              <option value="ME">Montenegro</option>
              <option value="MS">Montserrat</option>
              <option value="MA">Morocco</option>
              <option value="MZ">Mozambique</option>
              <option value="MM">Myanmar</option>
              <option value="NA">Namibia</option>
              <option value="NR">Nauru</option>
              <option value="NP">Nepal</option>
              <option value="NL">Netherlands</option>
              <option value="AN">Netherlands Antilles</option>
              <option value="NC">New Caledonia</option>
              <option value="NZ">New Zealand</option>
              <option value="NI">Nicaragua</option>
              <option value="NE">Niger</option>
              <option value="NG">Nigeria</option>
              <option value="NU">Niue</option>
              <option value="NF">Norfolk Island</option>
              <option value="MP">Northern Mariana Islands</option>
              <option value="NO">Norway</option>
              <option value="OM">Oman</option>
              <option value="PK">Pakistan</option>
              <option value="PW">Palau</option>
              <option value="PS">Palestinian Territory, Occupied</option>
              <option value="PA">Panama</option>
              <option value="PG">Papua New Guinea</option>
              <option value="PY">Paraguay</option>
              <option value="PE">Peru</option>
              <option value="PH">Philippines</option>
              <option value="PN">Pitcairn</option>
              <option value="PL">Poland</option>
              <option value="PT">Portugal</option>
              <option value="PR">Puerto Rico</option>
              <option value="QA">Qatar</option>
              <option value="RE">R&eacute;union</option>
              <option value="RO">Romania</option>
              <option value="RU">Russian Federation</option>
              <option value="RW">Rwanda</option>
              <option value="BL">Saint Barth&eacute;lemy</option>
              <option value="SH">
                Saint Helena, Ascension and Tristan da Cunha
              </option>
              <option value="KN">Saint Kitts and Nevis</option>
              <option value="LC">Saint Lucia</option>
              <option value="MF">Saint Martin (French part)</option>
              <option value="PM">Saint Pierre and Miquelon</option>
              <option value="VC">Saint Vincent and the Grenadines</option>
              <option value="WS">Samoa</option>
              <option value="SM">San Marino</option>
              <option value="ST">Sao Tome and Principe</option>
              <option value="SA">Saudi Arabia</option>
              <option value="SN">Senegal</option>
              <option value="RS">Serbia</option>
              <option value="SC">Seychelles</option>
              <option value="SL">Sierra Leone</option>
              <option value="SG">Singapore</option>
              <option value="SK">Slovakia</option>
              <option value="SI">Slovenia</option>
              <option value="SB">Solomon Islands</option>
              <option value="SO">Somalia</option>
              <option value="ZA">South Africa</option>
              <option value="GS">
                South Georgia and the South Sandwich Islands
              </option>
              <option value="ES">Spain</option>
              <option value="LK">Sri Lanka</option>
              <option value="SD">Sudan</option>
              <option value="SR">Suriname</option>
              <option value="SJ">Svalbard and Jan Mayen</option>
              <option value="SZ">Swaziland</option>
              <option value="SE">Sweden</option>
              <option value="CH">Switzerland</option>
              <option value="SY">Syrian Arab Republic</option>
              <option value="TW">Taiwan, Province of China</option>
              <option value="TJ">Tajikistan</option>
              <option value="TZ">Tanzania, United Republic of</option>
              <option value="TH">Thailand</option>
              <option value="TL">Timor-Leste</option>
              <option value="TG">Togo</option>
              <option value="TK">Tokelau</option>
              <option value="TO">Tonga</option>
              <option value="TT">Trinidad and Tobago</option>
              <option value="TN">Tunisia</option>
              <option value="TR">Turkey</option>
              <option value="TM">Turkmenistan</option>
              <option value="TC">Turks and Caicos Islands</option>
              <option value="TV">Tuvalu</option>
              <option value="UG">Uganda</option>
              <option value="UA">Ukraine</option>
              <option value="AE">United Arab Emirates</option>
              <option value="GB">United Kingdom</option>
              <option value="US">United States</option>
              <option value="UM">United States Minor Outlying Islands</option>
              <option value="UY">Uruguay</option>
              <option value="UZ">Uzbekistan</option>
              <option value="VU">Vanuatu</option>
              <option value="VE">Venezuela, Bolivarian Republic of</option>
              <option value="VN">Viet Nam</option>
              <option value="VG">Virgin Islands, British</option>
              <option value="VI">Virgin Islands, U.S.</option>
              <option value="WF">Wallis and Futuna</option>
              <option value="EH">Western Sahara</option>
              <option value="YE">Yemen</option>
              <option value="ZM">Zambia</option>
              <option value="ZW">Zimbabwe</option>
            </select>
          </label>
    
            <label for="city">*Town:
            <input
              id="city"
              name="city"
              pattern="[A-Za-z ]{3,50}"
              title="3 to 50 chars"
            />
          </label>
    
    
    
          
            <label for="address">
              
              <span id="addressLabel">*Address:</span>
            <input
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
              type="number"
              id="telephone"
              name="telephone"
              pattern="{0,14}"
              title="Up to 14 integers"
            />
          </label>
    
            <label for="height">*Height:
            <input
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
              <label for="blooddonor" class="checkradio-label"
                >Yes
                <input type="radio" id="donor_yes" name="blooddonor" value="yes" />
              </label>
    
            <label for="no" class="checkradio-label">No
                <input type="radio" id="donor_no" name="blooddonor" value="no" />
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
    
            <label>
            <input type="checkbox" id="terms" name="terms" value="terms" />
            <label for="terms" class="no-margin">
              I agree with the terms and conditions</label
            >
            <span id="checkboxError"></span>
          </label>
    
            <label for="submit">
            <input name="submit" type="submit" onclick="validate(event)" />
          </label>
        </form>
      </div>
    </body>
    
    </html>`;

}
function loadMainPg()
{
    document.getElementById("header-title").innerHTML="Personalized Health"
    document.querySelector("#mainPg").innerHTML = `<div id="outer">
    <button id="signInBtn"onclick="loadSignIn()"; >Σύνδεση</button>
      <button id="signUpBtn" onclick="loadSignUp()";>Δημιουργία Λογαριασμού</button>
    </div>
  `; 
}
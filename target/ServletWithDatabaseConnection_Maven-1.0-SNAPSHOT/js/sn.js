/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
"use strict";


let searchResponseArray = [];
var isMapCreated = false;
var map;
var markerLayer;
var reverseResponse;
/** 
 * Checks if two given passwords match
 */
function passwordMatch(event) {
    const password = document.getElementById("password").value;
    const secondPassword = event.target.value;
    if (password != secondPassword) {
        document.getElementById("passwordError").innerText =
            "Passwords must match!";
    } else {
        document.getElementById("passwordError").innerText = "";
    }
}
/**
 * Show the password on click
 */
function showPassword() {
    var password = document.getElementById("password");
    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}

function passwordStrength() {
   let numbers = 0;
//     //  weak ,  medium, strong
    let PasswordStrength = "medium";
    var password = document.getElementById("password").value;
   var charArray = new Array();
    let maxSum = 0;
    let sum =0;
charArray = password.split("");
for (let i = 0; i < password.length; i++) {
    console.log(password.charAt(i));

    let x = parseInt(charArray[i]);

    if (x >= 0 && x <= 9) {
        numbers++;
        console.log("mphkeee arithmos");
    } else {

        var reg = new RegExp(charArray[i], 'g');
        let match = password.match(reg);
        if (match !== null) {
            sum = match.length;
        }
        if (maxSum < sum) { maxSum = sum; }
    }
    //ama exei katw apo 8 input einai weak
    if(password.length<8)
    {PasswordStrength = "weak";}
    }//ama arihmoi>50% tote einai weak
    if (numbers > password.length / 2) { PasswordStrength = "weak";        
         }
    //gia na vrw ama kapoio char emfanizetai panw apo to 50%
    if (maxSum > password.length / 2) { PasswordStrength = weak;}
document.getElementById("passwordStrength").innerText="Password Strength :"+PasswordStrength;
}

/**
 * If the user is a doctr it shows more data to be filled
 */
function Usertype() {
    if (document.getElementById('doctor').checked) {
        document.getElementById("ifDoctor").style.display = "block";
        document.getElementById("docInfo").style.display = "block;"
        document.getElementById("addressLabel").innerHTML = 'Doctors office address';
    } else {
        document.getElementById("ifDoctor").style.display = "none";
        document.getElementById("docInfo").style.display = "none";
        document.getElementById("addressLabel").innerHTML = "Address"
    }
}
/**
 * checks if the given amka matches the birthdate
 */
function amkaCheck() {
    let bdate = new Date(document.getElementById("birthdate").value);
    let day = bdate.getDate();
    let month = bdate.getMonth() + 1;
    let year = bdate.getFullYear();
    let twoDigitYear = year.toString().substr(-2);
    if (month < 10) {
        month = 0 + month.toString();
    } else { month = month.toString(); }
    if (day < 10) {
        day = 0 + day.toString();
    } else { day = day.toString(); }

    bdate = day + month + twoDigitYear;

    let amka = document.getElementById("amka").value;

    amka = amka.slice(0,6);


    if (amka !== bdate) {
        document.getElementById("amkaError").innerText =
            "Amka is not correct!";
    } else {
        document.getElementById("amkaError").innerText = "";
    }
}
/**
 * checks if the terms and conditions button is checked
 */
function checkbox() {
    let check = document.getElementById("terms");
    if (!check.checked) {
        alert("You have to check terms and conditions");
    }
}


/**
 * Handles logic for address validation
 */
function validateAddress() {
    const country = document.getElementById("country").value;
    const town = document.getElementById("city").value;
    const address = document.getElementById("address").value;
    const url =
        "https://nominatim.openstreetmap.org/search?street=" +
        address +
        "&city=" +
        town +
        "&country=" +
        country +
        "&format=json";

    let xhttp = new XMLHttpRequest();

    xhttp.onreadystatechange = function() {
        if (this.status == 200 && this.readyState == 4) {
            searchResponseArray = JSON.parse(this.response);
            console.table(searchResponseArray[0]);
            
            if (searchResponseArray.length === 0) {
                document.getElementById("addressError").innerText =
                    "Address was not found";
                document.getElementById("showMap").style.display = "none";
                document.getElementById("map").style.display = "none";
            }
            
            else {
                if (document.getElementById("address").value == "") {
                    document.getElementById("showMap").style.display = "none";
                    document.getElementById("map").style.display = "none";
                    document.getElementById("addressError").innerText =
                        "";
                } else {

                    document.getElementById("showMap").style.display = "block";
                    document.getElementById("addressError").innerText =
                        "";
                }
            }
        }
      };

    xhttp.open("GET", url, true);
    xhttp.send();
}

/**
 * Focuses map when relevant button is clicked
 */
function showMapOnClick() {
    focusMap(searchResponseArray[0].lon, searchResponseArray[0].lat);
}

/**
 * Focuses map & adds a marker at the given coordinates.
 * @param {number} lon Longitude coordinate number
 * @param {number} lat Latitude coordinate number
 */
function focusMap(lon, lat) {
    if (!isMapCreated) {
        isMapCreated = true;
        map = new OpenLayers.Map("map");
        map.addLayer(new OpenLayers.Layer.OSM());
        markerLayer = new OpenLayers.Layer.Markers("marker");
        map.addLayer(markerLayer);
    }
    let from = new OpenLayers.Projection("EPSG:4326"); // Transform from WGS 1984
    let to = new OpenLayers.Projection("EPSG:900913"); // to Spherical Mercator Projection
    let position = new OpenLayers.LonLat(lon, lat).transform(from, to);
    let zoom = 15;

    document.getElementById("map").style.display = "block";
    //remove previous markers and add the new one
    markerLayer.clearMarkers();
    markerLayer.addMarker(new OpenLayers.Marker(position));
    map.setCenter(position, zoom);
}


/**
 * Checks if browser supports geolocation and calls showPosition
 */
function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    } else {
        document.getElementById("addressError").innerHTML = "Geolocation is not supported by this browser.";
    }
}

/**
 * Shows given position on map and calls reverseGeocode
 * in order to automatically fill address info
 * @param {*} position An object containing longitude/latitude coordinates
 */
function showPosition(position) {
    var lon = position.coords.longitude;
    var lat = position.coords.latitude;
    focusMap(lon, lat);

    reverseGeocode(lon, lat)
}

function showError(error) {
    switch (error.code) {
        case error.PERMISSION_DENIED:
            document.getElementById("addressError").innerHTML = "User denied the request for Geolocation."
            break;
        case error.POSITION_UNAVAILABLE:
            document.getElementById("addressError").innerHTML = "Location information is unavailable."
            break;
        case error.TIMEOUT:
            document.getElementById("addressError").innerHTML = "The request to get user location timed out."
            break;
        case error.UNKNOWN_ERROR:
            document.getElementById("addressError").innerHTML = "An unknown error occurred."
            break;
    }
}
/**
 * Reverse geocode using longitude and latitude.
 * Calls setAddressInfo to fill address information.
 * @param {number} lon Longitude coordinate number
 * @param {number} lat Latitude coordinate number
 */
function reverseGeocode(lon, lat) {

    let xhttp = new XMLHttpRequest();

    const url =
        "https://nominatim.openstreetmap.org/reverse?lon=" +
        lon +
        "&lat=" +
        lat +
        "&format=json";

    xhttp.onreadystatechange = function() {
        if (this.status == 200 && this.readyState == 4) {
            reverseResponse = JSON.parse(this.response);
            var country = reverseResponse.address.country_code.toUpperCase();
            var town = reverseResponse.address.municipality;
            var street = reverseResponse.address.road;
            setAddressInfo(country, town, street);
if(reverseResponse.address.state_district!= "Περιφέρεια Κρήτης")
{document.getElementById("addressError").innerText =
"This is only provided for Crete";}
        }
    };

    xhttp.open("GET", url, true);
    xhttp.send();
}

/**
 * Sets address info on UI input elements
 * @param {string} country The country string 
 * @param {string} town  The town string
 * @param {string} street The street string
 */
function setAddressInfo(country, town, street) {
    document.getElementById("country").value = country;
    document.getElementById("city").value = town;
    document.getElementById("address").value = street;
}


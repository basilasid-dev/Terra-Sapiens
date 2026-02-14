function searchCity(){
    let city = document.getElementById("cityInput").value;

    if(city === ""){
        alert("Please enter a city");
        return;
    }

    window.location.href = "/place?city=" + city;
}
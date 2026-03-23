let searchBtn = document.getElementById('search-btn');
let countryInp = document.getElementById('country-inp');

function formatPopulation(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace(".0", "") + "M";
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1).replace(".0", "") + "K";
    } else {
        return num.toString();
    }
}

searchBtn.addEventListener('click', () => {
    let countryName = countryInp.value;
    let finalURL = `https://restcountries.com/v3.1/name/${countryName}?fullText=true`;
    console.log(finalURL);
    fetch(finalURL)
        .then((res) => res.json())
        .then((data) => {
            result.innerHTML = `
                <img src="${data[0].flags.svg}" class="flag-img"/>
                <h2>${data[0].name.common}</h2>
                <div class="wrapper">
                    <div class="data-wrapper">
                        <h4>Capital:</h4>
                        <span>${data[0].capital[0]}</span>
                    </div>
                </div>
                 <div class="wrapper">
                    <div class="data-wrapper">
                        <h4>Continent:</h4>
                        <span>${data[0].continents[0]}</span>
                    </div>
                </div>
                <div class="wrapper">
                    <div class="data-wrapper">
                        <h4>Population:</h4>
                        <span>${formatPopulation(data[0].population)}</span>
                </div>
                <div class="wrapper">
                    <div class="data-wrapper">
                        <h4>Currency:</h4>
                        <span>${data[0].currencies[Object.keys(data[0].currencies)].name} - ${Object.keys(data[0].currencies)[0]}</span>
                    </div>
                </div>
                <div class="wrapper">
                    <div class="data-wrapper">
                        <h4>Common languages:</h4>
                        <span>${Object.values(data[0].languages).toString().split(',').join(', ')}</span>
                    </div>
                </div>
            `
        }).catch(()=>{
            if(countryName.length == 0){
                result.innerHTML = `<h3>The input field cannot be empty.</h3>`
            } else{
                result.innerHTML = `<h3>Please enter a valid country name.</h3>`
            }
        })
});
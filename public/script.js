// /api/horinac
const for_input = document.querySelector(".for_input");
const btn = document.querySelector(".btn");
const form = document.querySelector("form");
const all = document.querySelector('.all')
const hidden = document.querySelector('.hidden')
const c = document.querySelector('.c')
const max_c = document.querySelector('.max_c')
const siti_name = document.querySelector('.siti_name')
const nameS = document.querySelector('.name')
const time = document.querySelector('.time')



form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const city = for_input.value.trim();

    try {
        const for_fetch = await fetch(`/api/horinac?city=${encodeURIComponent(city)}`)
        const orinak = await for_fetch.json();
        console.log(orinak);
        hidden.style.display = 'block'
        c.textContent = "C'" + ' : ' + orinak.data.current_condition[0].FeelsLikeC
        max_c.textContent = "maxC'" + " " + ':' + ' ' + orinak.data.weather[0].maxtempC
        siti_name.textContent = orinak.data.nearest_area[0].country[0].value
        nameS.textContent = orinak.data.nearest_area[0].areaName[0].value
        time.textContent = orinak.data.current_condition[0].localObsDateTime

        all.append(c)
        all.append(max_c)
        all.append(siti_name)
        all.append(nameS)
        all.append(time)
    }
    catch (err) {
        console.log(err);
    }
});







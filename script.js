// DARK MODE
function toggleDarkMode(){
    document.body.classList.toggle("dark");
}

// BILL + SAVE DATA
function calculateBill(){
    let units = document.getElementById("units").value;

    if(units === "" || units <= 0){
        document.getElementById("result").innerText = "Enter valid units";
        return;
    }

    let bill = units * 5;
    document.getElementById("result").innerText = "Bill: ₹" + bill;

    // SAVE DATA
    let data = JSON.parse(localStorage.getItem("usage")) || [];
    data.push(units);
    localStorage.setItem("usage", JSON.stringify(data));
}

// GRAPH
window.onload = function () {

    let ctx = document.getElementById("myChart");

    let data = JSON.parse(localStorage.getItem("usage")) || [120,150,180];

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map((_, i) => "Data " + (i+1)),
            datasets: [{
                label: "Energy Usage",
                data: data,
                borderWidth: 2
            }]
        }
    });

    // SCROLL ANIMATION
    const sections = document.querySelectorAll(".section");

    window.addEventListener("scroll", () => {
        sections.forEach(sec => {
            const top = sec.getBoundingClientRect().top;
            if(top < window.innerHeight - 100){
                sec.classList.add("show");
            }
        });
    });
};
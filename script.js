let services = JSON.parse(localStorage.getItem("services")) || [];
let historyData = JSON.parse(localStorage.getItem("historyData")) || [];

window.onload = function(){
    if(document.getElementById("billList")){
        displayBill();
        displayHistory();
    }
};

function addService(name,price){
    services.push({name,price});
    localStorage.setItem("services",JSON.stringify(services));
    alert("Service Added Successfully!");
}

function displayBill(){
    let total=0;
    let output="";

    services.forEach((s,index)=>{
        total+=s.price;
        output+=`<p>${s.name} - ₹${s.price}</p>`;
    });

    document.getElementById("billList").innerHTML=output;
    document.getElementById("total").innerText=total;
}

function payNow(){

    let name = document.getElementById("custName").value.trim();
    let date = document.getElementById("appDate").value;
    let time = document.getElementById("appTime").value;

    if(name === ""){
        alert("Please enter your name");
        return;
    }

    if(date === "" || time === ""){
        alert("Please select appointment date and time");
        return;
    }

    if(services.length === 0){
        alert("Please select at least one service");
        return;
    }

    let total = services.reduce((sum,s)=>sum+s.price,0);

    document.getElementById("paymentMessage").innerHTML =
    "<p style='color:green;font-weight:bold;'>Payment Successful via Paytm ✅</p>";

    // Save to history
    historyData.push({
        name,
        date,
        time,
        services,
        total
    });

    localStorage.setItem("historyData",JSON.stringify(historyData));

    // Clear cart
    services = [];
    localStorage.removeItem("services");

    displayBill();
    displayHistory();

    // Clear form
    document.getElementById("custName").value="";
    document.getElementById("appDate").value="";
    document.getElementById("appTime").value="";
}

function displayHistory(){
    let output="";
    historyData.forEach(h=>{
        output+=`<p>
        ${h.name} | ${h.date} | ${h.time} | ₹${h.total}
        </p>`;
    });
    document.getElementById("history").innerHTML=output;
}
function addService(name,price){

    services.push({name,price});
    localStorage.setItem("services",JSON.stringify(services));

    alert("Service Added Successfully!");

    // 🔥 Automatically go to Billing page
    window.location.href = "billing.html";
}
function rate(starCount){

    let stars = document.querySelectorAll(".star");

    stars.forEach((star,index)=>{
        if(index < starCount){
            star.classList.add("active");
        } else {
            star.classList.remove("active");
        }
    });

    document.getElementById("ratingMessage").innerText =
    "Thank you for rating us " + starCount + " ⭐";

    localStorage.setItem("rating",starCount);
}
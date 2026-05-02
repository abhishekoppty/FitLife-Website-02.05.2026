// LOAD MEMBERS
let members = JSON.parse(localStorage.getItem("members")) || [];


//ADD MEMBER
function addMember() {

    let name = document.getElementById("name").value;
    let address = document.getElementById("address").value;
    let phone = document.getElementById("phone").value;
    let plan = document.getElementById("plan").value;
    let months = document.getElementById("months").value;

    if (name === "" || address === "" || phone === "" || months === "") {
        alert("Please fill all the details");
        return;
    }

    let today = new Date();

    let expiry = new Date();
    expiry.setMonth(expiry.getMonth() + Number(months));

    let member = {
        name: name,
        address: address,
        phone: phone,
        plan: plan,
        months: months,
        startDate: today.toDateString(),
        expiryDate: expiry.toDateString()
    };

    members.push(member);

    localStorage.setItem("members", JSON.stringify(members));

    alert("Member Added Successfully");

    location.href = "members.html";
}

//SHOW ALL MEMBERS + REMOVE BUTTON

if (document.getElementById("details")) {

    let box = document.getElementById("details");
    box.innerHTML = "";

    let today = new Date();

    members.forEach((m, i) => {

        let expiry = new Date(m.expiryDate);

        let diff = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

        let card = document.createElement("div");
        card.className = "card";

        card.innerHTML =
            "<h3>" + m.name + "</h3>" +
            "<p><b>Plan:</b> " + m.plan + "</p>" +
            "<p><b>Start:</b> " + m.startDate + "</p>" +
            "<p><b>Expiry:</b> " + m.expiryDate + "</p>" +
            "<p><b>Days Left:</b> " + diff + "</p>" +
            "<button onclick='removeMember(" + i + ")'>Remove</button>";

        box.appendChild(card);
    });
}

//REMOVE MEMBER FUNCTION

function removeMember(index) {

    let confirmDelete = confirm("Are you sure you want to delete this member?");

    if (confirmDelete) {

        members.splice(index, 1);

        localStorage.setItem("members", JSON.stringify(members));

        location.reload();
    }
}
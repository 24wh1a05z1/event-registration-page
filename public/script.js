const form = document.getElementById("registrationForm");

form.addEventListener("submit", async function(e){

    e.preventDefault();
    const registration = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        event: document.getElementById("event").value,
        date: document.getElementById("date").value
    };

    const response = await fetch("/register",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(registration)
    });

    const result = await response.json();
    alert(result.message);
    document.getElementById("dName").innerHTML = result.registration.name;
    document.getElementById("dPhone").innerHTML = result.registration.phone;
    document.getElementById("dEmail").innerHTML = result.registration.email;
    document.getElementById("dEvent").innerHTML = result.registration.event;
    document.getElementById("dDate").innerHTML = result.registration.date;
    document.getElementById("details").style.display = "block";
    form.reset();
});
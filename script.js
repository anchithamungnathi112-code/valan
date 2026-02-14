function updateAnniversary(){

    const startDate = new Date(2025, 6, 14, 0, 0, 0);
    const now = new Date();

    const diff = now.getTime() - startDate.getTime();
    const totalSeconds = Math.floor(diff / 1000);

    const days = Math.floor(totalSeconds / (24 * 60 * 60));

    const hours = String(Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60))).padStart(2,'0');
    const minutes = String(Math.floor((totalSeconds % (60 * 60)) / 60)).padStart(2,'0');
    const seconds = String(totalSeconds % 60).padStart(2,'0');

    document.getElementById("time").innerHTML = `
        <div class="days">${days} Days</div>
        <div class="clock">${hours} hr : ${minutes} min : ${seconds} sec</div>
    `;
}

setInterval(updateAnniversary, 1000);
updateAnniversary();


function showLogin(){
    document.getElementById("slide").style.display="none";
    document.getElementById("loginBox").classList.add("active");
}

function login(){
    const pass = document.getElementById("password").value;
    if(pass === "14072025"){  // เปลี่ยนรหัสได้ตรงนี้
        window.location.href = "love.html";
    } else {
        alert("รหัสไม่ถูกต้อง 💔");
    }
}

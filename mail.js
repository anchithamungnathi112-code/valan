function openLetter(){
    const envelope = document.querySelector(".envelope");
    const paper = document.querySelector(".paper");

    envelope.classList.add("open");

    setTimeout(()=>{
        paper.classList.add("full-open");
    },800);
}

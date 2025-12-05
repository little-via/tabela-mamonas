btnGravar.onclick = gravar;
btnOpenPopup.onclick = openPopup;
btnClose.onclick = closePopup;

function gravar(){
     newLine(inBanda.value, inMusica.value) 
     inBanda.value = "";
     inMusica.value = "";
     inBanda.focus();
     closePopup();
}
function newLine(texto1,testo2){
     let linha = document.createElement("tr");
     let c1 = document.createElement("td");
     let c2 = document.createElement("td");
     let c3 = document.createElement("td")

     c1.innerText = texto1;
     c2.innerText = testo2;
     c3.appendChild(CreateDeleteButton());

     linha.appendChild(c1);
     linha.appendChild(c2);
     linha.appendChild(c3);
     musicas.appendChild(linha);
     
}
     function openPopup(){
     Popup.style.display = "block";
}
     function closePopup(){
     Popup.style.display = "none";
}
songs = [
    ["Mamonas Assasinas", "Lá vem o alemão"],
    ["Mamonas Assasinas", "Robocop Gay"],
    ["Mamonas Assasinas", "Debil mental"],
    ["Mamonas Assasinas", "Vira-Vira"],
    ["Mamonas Assasinas", "sabão crá-crá"],
    ["Mamonas Assasinas", "Sabado de sol"],
    ["Mamonas Assasinas", "Pelados em Santos"],
    ["Mamonas Assasinas", "Chopis Centis"],
    ["Mamonas Assasinas", "Jumento celestino"],
    ["Mamonas Assasinas", "1406"],
    ["Mamonas Assasinas", "Mundo Aninal"]
]
songs.forEach((l) =>{
    newLine(l[0],l[1])
});

function CreateDeleteButton(){
 let btn = document.createElement("button");
 btn.innerText = "X";
 btn.className = "delete";
 btn.onclick = () => {deleteLine(btn);}
 return btn;

}
function deleteLine(btn){
    btn.parentNode.parentNode.remove();
}
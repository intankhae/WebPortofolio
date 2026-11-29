//DOM selction
//deklarasikan 
const judul = document.getElementById("judul");

judul.innerHTML = "INI DIUBAH DENGAN JAVASCRIPT";
judul.style.backgroundColor = "pink";
judul.style.color = "white";
judul.style.fontFamily ="roboto";
judul.style.fontStyle = "italic";

//deklarasi by tag name
const p = document.getElementsByTagName("p");

p[0].style.backgroundColor = "yellow";
p[1].style.backgroundColor = "pink";
p[2].style.backgroundColor = "lightgreen";
p[3].style.backgroundColor = "green";

for (i = 0; i < p.length; i++){
    p[i].style.color = "white";
    p[i].innerHTML = "paragraf diubah ke " +[i];
    p[i].style.fontStyle = "italic";
    p[i].style.fontSize = "25px";   
}

//deklarasi by class name
const l1 = document.getElementsByClassName ("l1")
[0];

l1.style.backgroundColor = "cyan";
l1.innerHTML = "urutan ke- 1";

const l2 = document.getElementsByClassName ("l2")
[0];

l2.style.backgroundColor = "blue";

const l3 = document.getElementsByClassName ("l3")
[0];

l3.style.backgroundColor = "pink";

//deklarasi query selection
const sectionA = document.querySelector 
("Section#a");

sectionA.style.backgroundColor = "lightblue";

const sectionB = document.querySelector
("Section#b");

sectionB.style.backgroundColor = "pink";

//deklarasi 
const a = document.querySelector('a[href="https://instagram.com/testing"]');

a.textContent = "Instagram";
a.style.backgroundColor = "orange";
a.style.color = "white";
a.style.textAlign = "center";
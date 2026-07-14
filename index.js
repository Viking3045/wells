


// __МОДАЛЬНЕ ВІКНО ІДЕНТИФІКАЦІЇ
// Отримати модальне вікно
const modal1 = document.getElementById("myModal1");
const modal2 = document.getElementById("myModal2");
const modal3 = document.getElementById("myModal3");
const modal4 = document.getElementById("myModal4");
const modal5 = document.getElementById("myModal5");
const modal6 = document.getElementById("myModal6");
const modal7 = document.getElementById("myModal7");
const modal8 = document.getElementById("myModal8");
const modal9 = document.getElementById("myModal9");


// Отримати кнопку, яка відкриває модальне вікно
const openModal1 = document.getElementById("openModal1");
const openModal2 = document.getElementById("openModal2");
const openModal3 = document.getElementById("openModal3");
const openModal4 = document.getElementById("openModal4");
const openModal5 = document.getElementById("openModal5");
const openModal6 = document.getElementById("openModal6");
const openModal7 = document.getElementById("openModal7");
const openModal8 = document.getElementById("openModal8");
const openModal9 = document.getElementById("openModal9");

// Отримати елемент <span>, який закриває модальне вікно
const close1 = document.getElementsByClassName("close1")[0];
const close2 = document.getElementsByClassName("close2")[0];
const close3 = document.getElementsByClassName("close3")[0];
const close4 = document.getElementsByClassName("close4")[0];
const close5 = document.getElementsByClassName("close5")[0];
const close6 = document.getElementsByClassName("close6")[0];
const close7 = document.getElementsByClassName("close7")[0];
const close8 = document.getElementsByClassName("close8")[0];
const close9 = document.getElementsByClassName("close9")[0];

// Коли користувач натискає на кнопку, відкрити модальне вікно
openModal1.onclick = function() {
    modal1.style.display = "block";
}
openModal2.onclick = function() {
    modal2.style.display = "block";
}
openModal3.onclick = function() {
    modal3.style.display = "block";
}
openModal4.onclick = function() {
    modal4.style.display = "block";
}
openModal5.onclick = function() {
    modal5.style.display = "block";
}
openModal6.onclick = function() {
    modal6.style.display = "block";
}
openModal7.onclick = function() {
    modal7.style.display = "block";
}
openModal8.onclick = function() {
    modal8.style.display = "block";
}
openModal9.onclick = function() {
    modal9.style.display = "block";
}

// Коли користувач натискає на <close1> (x), закрити модальне вікно
close1.onclick = function() {
    modal1.style.display = "none";
}
close2.onclick = function() {
    modal2.style.display = "none";
}
close3.onclick = function() {
    modal3.style.display = "none";
}
close4.onclick = function() {
    modal4.style.display = "none";
}
close5.onclick = function() {
    modal5.style.display = "none";
}
close6.onclick = function() {
    modal6.style.display = "none";
}
close7.onclick = function() {
    modal7.style.display = "none";
}
close8.onclick = function() {
    modal8.style.display = "none";
}
close9.onclick = function() {
    modal9.style.display = "none";
}
// Коли користувач натискає будь-де поза модальним вікном, закрити його
window.onclick = function(event) {
    if (event.target == modal1) {
        modal1.style.display = "none";
    }
       if (event.target == modal2) {
        modal2.style.display = "none";
    }
       if (event.target == modal3) {
        modal3.style.display = "none";
    }
       if (event.target == modal3) {
        modal3.style.display = "none";
    }
       if (event.target == modal4) {
        modal4.style.display = "none";
    }
       if (event.target == modal5) {
        modal5.style.display = "none";
    }
       if (event.target == modal6) {
        modal6.style.display = "none";
    }
       if (event.target == modal7) {
        modal7.style.display = "none";
    }
       if (event.target == modal8) {
        modal8.style.display = "none";
    }
        if (event.target == modal9) {
        modal9.style.display = "none";
    }
}
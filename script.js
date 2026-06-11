let score = 0;
let bestScore = 0;
let totalClicks = 0;

// ======================
// CRIAR COOKIE
// ======================

function setCookie(name, value, days){

    const date = new Date();

    date.setTime(
        date.getTime() +
        (days * 24 * 60 * 60 * 1000)
    );

    const expires =
        "expires=" + date.toUTCString();

    /*
    document.cookie cria ou atualiza
    um cookie com nome e valor.
    */
    document.cookie =
        name + "=" + value +
        ";" + expires +
        ";path=/";
}

// ======================
// LER COOKIE
// ======================

function getCookie(name){

    const cookieName = name + "=";

    /*
    document.cookie retorna todos
    os cookies existentes.
    */
    const cookies =
        document.cookie.split(";");

    for(let cookie of cookies){

        cookie = cookie.trim();

        if(cookie.indexOf(cookieName) === 0){

            return cookie.substring(
                cookieName.length
            );
        }
    }

    return "";
}

// ======================
// VERIFICAR COOKIE
// ======================

function cookieExists(name){

    return getCookie(name) !== "";

}

// ======================
// APAGAR COOKIE
// ======================

function deleteCookie(name){

    /*
    Define uma data passada.
    O navegador remove o cookie.
    */
    document.cookie =
        name +
        "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

// ======================
// ATUALIZAR TELA
// ======================

function updateScreen(){

    document.getElementById("score")
        .textContent = score;

    document.getElementById("bestScore")
        .textContent = bestScore;

    document.getElementById("totalClicks")
        .textContent = totalClicks;
}

// ======================
// SALVAR
// ======================

function saveGame(){

    setCookie("score", score, 30);
    setCookie("bestScore", bestScore, 30);
    setCookie("totalClicks", totalClicks, 30);
}

// ======================
// CARREGAR
// ======================

function loadGame(){

    if(cookieExists("score")){
        score =
        Number(getCookie("score"));
    }

    if(cookieExists("bestScore")){
        bestScore =
        Number(getCookie("bestScore"));
    }

    if(cookieExists("totalClicks")){
        totalClicks =
        Number(getCookie("totalClicks"));
    }

    updateScreen();
}

// ======================
// CLIQUE NO COOKIE
// ======================

document
.getElementById("cookieBtn")
.addEventListener("click", () => {

    score++;
    totalClicks++;

    if(score > bestScore){
        bestScore = score;
    }

    updateScreen();
    saveGame();

});

// ======================
// RESET
// ======================

document
.getElementById("resetBtn")
.addEventListener("click", () => {

    score = 0;
    bestScore = 0;
    totalClicks = 0;

    deleteCookie("score");
    deleteCookie("bestScore");
    deleteCookie("totalClicks");

    updateScreen();

});

// Inicialização
loadGame();
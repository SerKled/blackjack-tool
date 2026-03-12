let runningCount = 0;
let trueCount = 0;
let currentBet = 0;
let lastCardsList = [];
const STOP_LOSS_PERCENT = 0.30;

const buyinInput = document.getElementById("buyin");
const bankrollInput = document.getElementById("bankroll");

// Sync bankroll automatically when buy-in changes
buyinInput.addEventListener("input", ()=>{
    bankrollInput.value = buyinInput.value;
    updateProfit();
});

function cardValue(card){
    if(card==='2'||card==='3'||card==='4'||card==='5'||card==='6') return 1;
    if(card==='10'||card==='J'||card==='Q'||card==='K'||card==='A') return -1;
    return 0;
}

function addCard(card){
    runningCount += cardValue(card);
    calculateTrueCount();
    updateLastCards(card);
}

function calculateTrueCount(){
    let decks=parseInt(document.getElementById("decks").value);
    trueCount=Math.floor(runningCount/decks);
    document.getElementById("trueCount").innerText=trueCount;
    recommendBet();
}

function recommendBet(){
    let unit=parseFloat(document.getElementById("betUnit").value);
    let currency=document.getElementById("currency").value;
    if(trueCount<=1) currentBet=unit;
    else if(trueCount==2) currentBet=unit*2;
    else if(trueCount==3) currentBet=unit*4;
    else currentBet=unit*6;
    document.getElementById("betMessage").innerText="Recommended Bet: "+currency+currentBet;
}

function win(){
    bankrollInput.value = parseFloat(bankrollInput.value) + currentBet;
    updateProfit();
}

function lose(){
    bankrollInput.value = parseFloat(bankrollInput.value) - currentBet;
    updateProfit();
}

function updateProfit(){
    let bankroll = parseFloat(bankrollInput.value);
    let buyin = parseFloat(buyinInput.value);
    let goal = parseFloat(document.getElementById("goal").value);
    let profit = bankroll - buyin;
    let profitField = document.getElementById("profit");
    profitField.value = profit;
    profitField.classList.remove("positive","negative");
    if(profit>0) profitField.classList.add("positive");
    else if(profit<0) profitField.classList.add("negative");
    checkStopLoss(bankroll,buyin);
    checkGoal(profit,goal);
}

function checkStopLoss(bankroll,buyin){
    let stopLoss=buyin*(1-STOP_LOSS_PERCENT);
    if(bankroll<=stopLoss){
        document.getElementById("stopLossMessage").innerText="STOP LOSS reached. Change Table.";
    } else {
        document.getElementById("stopLossMessage").innerText="";
    }
}

function checkGoal(profit,goal){
    if(profit>=goal){
        document.getElementById("goalMessage").innerText="Goal Achieved. Consider Ending Session.";
    } else {
        document.getElementById("goalMessage").innerText="";
    }
}

function updateLastCards(card){
    lastCardsList.push(card);
    if(lastCardsList.length>5) lastCardsList.shift();
    document.getElementById("lastCards").innerText=lastCardsList.join(", ");
}

function resetAll(){
    runningCount=0;
    trueCount=0;
    currentBet=0;
    lastCardsList=[];
    bankrollInput.value = buyinInput.value;
    document.getElementById("trueCount").innerText=0;
    document.getElementById("profit").value=0;
    document.getElementById("profit").classList.remove("positive","negative");
    document.getElementById("betMessage").innerText="Start counting cards";
    document.getElementById("stopLossMessage").innerText="";
    document.getElementById("goalMessage").innerText="";
    document.getElementById("lastCards").innerText="-";
}
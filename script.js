let candy = 0;
let candyPerSecond = 0;
let clickPower = 1;
let demonSpawnChance = 1;
let robberSpawnChance = 1;
let devastationSpawnChance = 1;
let rebirth = 1;

let aborted = false;

let pyLogic = null

let activationCode = "";

let mouseY = 0;
let mouseX = 0;

BigInt.prototype.toJSON = function () { return this.toString(); };

const CANDY = document.getElementById("candy");
const CANDY_DISPLAY = document.getElementById("candyDisplay");
const CLICK_POWER_DISPLAY = document.getElementById("clickPowerDisplay");
const CPS_DISPLAY = document.getElementById("cpsDisplay");

const ALPHANUMERICBET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890"

const UPGRADE_DATA = [
    { name: "Bronze Cursor", displayCost: "25", cost: 25, cat: 1, displayPower: "1", power: 1, imgName: "images/Bronze Cursor.png" },
    { name: "Auto Candy", displayCost: "100", cost: 100, cat: 2, displayPower: "1", power: 1, imgName: "images/Auto Candy.png" },
    { name: "Candy Farm", displayCost: "500", cost: 500, cat: 2, displayPower: "10", power: 10, imgName: "images/Candy Farm.png" },
    { name: "Candy Mine", displayCost: "4.75K", cost: 4750, cat: 2, displayPower: "100", power: 100, imgName: "images/Candy Mine.png" },
    { name: "Silver Cursor", displayCost: "150K", cost: 150_000, cat: 1, displayPower: "2K", power: 2000, imgName: "images/Silver Cursor.png" },
    { name: "Candy Factory", displayCost: "2M", cost: 2_000_000, cat: 2, displayPower: "15K", power: 15_000, imgName: "images/Candy Factory.png" },
    { name: "Candy Lab", displayCost: "15M", cost: 15_000_000, cat: 2, displayPower: "125K", power: 125_000, imgName: "images/Candy Lab.png" },
    { name: "Candy Temple", displayCost: "125M", cost: 125_000_000, cat: 2, displayPower: "5M", power: 5_000_000, imgName: "images/Candy Temple.png" },
    { name: "Gold Cursor", displayCost: "400M", cost: 400_000_000, cat: 1, displayPower: "2M", power: 2_000_000, imgName: "images/Gold Cursor.png" },
    { name: "Candy Rocket", displayCost: "5B", cost: 5_000_000_000, cat: 2, displayPower: "100M", power: 100_000_000, imgName: "images/Candy Rocket.png" },
    { name: "Candy Man", displayCost: "100B", cost: 100_000_000_000, cat: 2, displayPower: "2.5B", power: 2_500_000_000, imgName: "images/Candy Man.png" },
    { name: "Candy King", displayCost: "2T", cost: 2_000_000_000_000, cat: 2, displayPower: "150B", power: 150_000_000_000, imgName: "images/Candy King.png" },
    { name: "Jade Cursor", displayCost: "150T", cost: 150_000_000_000_000, cat: 1, displayPower: "2T", power: 2_000_000_000_000, imgName: "images/Jade Cursor.png" },
    { name: "Candy Planet", displayCost: "10Q", cost: 10_000_000_000_000_000n, cat: 2, displayPower: "100T", power: 100_000_000_000_000, imgName: "images/Candy Planet.png" },
    { name: "Candy Star", displayCost: "75Q", cost: 75_000_000_000_000_000n, cat: 2, displayPower: "1Q", power: 1_000_000_000_000_000, imgName: "images/Candy Star.png" },
    { name: "Candy System", displayCost: "250Q", cost: 250_000_000_000_000_000n, cat: 2, displayPower: "10Q", power: 10_000_000_000_000_000n, imgName: "images/Candy System.png" },
    { name: "Illuminati Cursor", displayCost: "15Qi", cost: 15_000_000_000_000_000_000n, cat: 1, displayPower: "2Q", power: 2_000_000_000_000_000n, imgName: "images/Illuminati Cursor.png" },
    { name: "Candy Galaxy", displayCost: "75Qi", cost: 75_000_000_000_000_000_000n, cat: 2, displayPower: "50Q", power: 50_000_000_000_000_000n, imgName: "images/Candy Galaxy.png" },
    { name: "Candy Universe", displayCost: "250Qi", cost: 250_000_000_000_000_000_000n, cat: 2, displayPower: "800Q", power: 800_000_000_000_000_000n, imgName: "images/Candy Universe.png" },
    { name: "Candy Multiverse", displayCost: "10S", cost: 10_000_000_000_000_000_000_000n, cat: 2, displayPower: "150Qi", power: 150_000_000_000_000_000_000n, imgName: "images/Candy Multiverse.png" },
    { name: "Epic Cursor", displayCost: "250S", cost: 250_000_000_000_000_000_000_000n, cat: 1, displayPower: "2S", power: 2_000_000_000_000_000_000_000n, imgName: "images/Epic Cursor.png" },
    { name: "Candy Metaverse", displayCost: "100Se", cost: 100_000_000_000_000_000_000_000_000n, cat: 2, displayPower: "100S", power: 100_000_000_000_000_000_000_000n, imgName: "images/Candy Metaverse.png" },
    { name: "Candy Xenoverse", displayCost: "350Se", cost: 350_000_000_000_000_000_000_000_000n, cat: 2, displayPower: "1Se", power: 1_000_000_000_000_000_000_000_000n, imgName: "images/Candy Xenoverse.png" },
    { name: "Candy Gigaverse", displayCost: "1O", cost: 1_000_000_000_000_000_000_000_000_000n, cat: 2, displayPower: "100Se", power: 100_000_000_000_000_000_000_000_000n, imgName: "images/Candy Gigaverse.png" },
    { name: "Legendary Cursor", displayCost: "150O", cost: 150_000_000_000_000_000_000_000_000_000n, cat: 1, displayPower: "2O", power: 2_000_000_000_000_000_000_000_000_000n, imgName: "images/Legendary Cursor.png" },
    { name: "Candy Omniverse", displayCost: "2N", cost: 2_000_000_000_000_000_000_000_000_000_000n, cat: 2, displayPower: "100O", power: 100_000_000_000_000_000_000_000_000_000n, imgName: "images/Candy Omniverse.png" },
    { name: "Demon Slayer", displayCost: "10D", cost: 10_000_000_000_000_000_000_000_000_000_000_000n, cat: 3, displayPower: "-", power: 0, imgName: "images/Demon Slayer.png" },
    { name: "The Blessing", displayCost: "10D", cost: 10_000_000_000_000_000_000_000_000_000_000_000n, cat: 4, displayPower: "-", power: 0, imgName: "images/The Blessing.png" },
    { name: "The Candykeeper", displayCost: "10D", cost: 10_000_000_000_000_000_000_000_000_000_000_000n, cat: 5, displayPower: "-", power: 0, imgName: "images/The Candykeeper.png" },
    { name: "The GUT of Candy", displayCost: "1.5U", cost: 1_500_000_000_000_000_000_000_000_000_000_000_000n, cat: 2, displayPower: "100D", power: 100_000_000_000_000_000_000_000_000_000_000_000n, imgName: "images/GUT of Candy.png" }
];

function loadUpgrades() {
    for (let i = 0; i < UPGRADE_DATA.length; i++) {
        const box = document.createElement("div");
        box.className = "upgrade";
        
        const data = UPGRADE_DATA[i];
        
        const img = document.createElement('img');
        img.className = 'upgradeImg';
        img.src = data.imgName;
        
        const textContainer = document.createElement('div');
        textContainer.className = 'upgradeTextContainer';
        
        const titleDiv = document.createElement('div');
        titleDiv.className = 'upgradeTitle';
        titleDiv.textContent = data.name;
        
        const costDiv = document.createElement('div');
        costDiv.className = 'upgradeCost';
        costDiv.textContent = `${data.displayCost} Candy`;
        
        const effectDiv = document.createElement('div');
        effectDiv.className = 'upgradeEffect';
        if (data.cat == 1) {
            effectDiv.textContent = `Increases click power by ${data.displayPower}`;
        } else if (data.cat == 2) {
            effectDiv.textContent = `Increases CPS by ${data.displayPower}`;
        } else if (data.cat == 3) {
            effectDiv.textContent = `Reduces the chance of demon candies spawning`;
        } else if (data.cat == 4) {
            effectDiv.textContent = `Reduces the chance of devastation candies spawning`;
        } else {
            effectDiv.textContent = `Reduces the chance of robber candies spawning`;
        }
            
        textContainer.appendChild(titleDiv);
        textContainer.appendChild(costDiv);
        textContainer.appendChild(effectDiv);
        
        box.appendChild(img);
        box.appendChild(textContainer);

        if (data.cat === 1) {
            box.addEventListener("click", function() {addClickPower(this, i)});
        } else if (data.cat == 2) {
            box.addEventListener("click", function() {addCPS(this, i)});
        } else if (data.cat == 3) {
            box.addEventListener("click", function() {decreaseDemonSpawn(this)});
        } else if (data.cat == 4) {
            box.addEventListener("click", function() {decreaseDevastationSpawn(this)});
        } else {
            box.addEventListener("click", function() {decreaseRobberSpawn(this)});
        }
        
        const holder = document.getElementById("holder");
        holder.appendChild(box);
        
        if (i > rebirth * 4 - 1) {
            box.style.display = "none";
        }
    }
};


const RESET_BUTTON = document.getElementById("reset");
const REBIRTH_BUTTON = document.getElementById("rebirth");
const CODE_BUTTON = document.getElementById("codeButton");
const SAVE_BUTTON = document.getElementById("savebutton");

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const maxTrackHeight = window.innerHeight - 50;
const suffixes = ['', 'K', 'M', 'B', 'T', 'Q', 'Qi', 'Sx', 'Sp', 'Oc', 'Nn', 'Dc', 'Un', 'Du', 'Tr', 'Qa'];
let candyTime = [0, 0, 0, 0, 0, 0, 0, 0];
let candySpawn = [createSpawns(0, 60), createSpawns(60, 120), createSpawns(120, 240), createSpawns(600, 900), createSpawns(40, 120), createSpawns(30, 100), createSpawns(80, 240), createSpawns(180, 360)];
let threshold = UPGRADE_DATA[rebirth * 4 - 1].cost * 10;

function createSpawns(initial, final) {
    return ((Math.random() * (final - initial)) + initial);
}

CANDY.addEventListener("click", clickedCandy);
CANDY.addEventListener("mouseover", onHoverCandy);
CANDY.addEventListener("mouseout", offHoverCandy);

RESET_BUTTON.addEventListener("mouseover", resetHover);
RESET_BUTTON.addEventListener("mouseout", resetOff);
RESET_BUTTON.addEventListener("click", resetGame);

REBIRTH_BUTTON.addEventListener("click", rebirthPurchased);
CODE_BUTTON.addEventListener("click", askCode);
SAVE_BUTTON.addEventListener("click", createSave);

window.addEventListener("pagehide", () => {aborted = true;});

if (localStorage.getItem("candy") !== null) {
    loadGame();
} 

function loadGame() {
    candy = parseInt(localStorage.getItem("candy"), 10);
    candyPerSecond = parseInt(localStorage.getItem("candyPerSecond"), 10);
    clickPower = parseInt(localStorage.getItem("clickPower"), 10);
    candyTime = JSON.parse(localStorage.getItem("candyTime"));
    candySpawn = JSON.parse(localStorage.getItem("candySpawn"));
    demonSpawnChance = localStorage.getItem("demonSpawn");
    robberSpawnChance = localStorage.getItem("robberSpawn");
    devastationSpawnChance = localStorage.getItem("devastationSpawn");
    threshold = localStorage.getItem("rebirthThreshold");
    rebirth = localStorage.getItem("rebirthLevel");
}

function saveGame() {
    localStorage.setItem("candy", candy);
    localStorage.setItem("candyPerSecond", candyPerSecond);
    localStorage.setItem("clickPower", clickPower);
    localStorage.setItem("candyTime", JSON.stringify(candyTime));
    localStorage.setItem("candySpawn", JSON.stringify(candySpawn));
    localStorage.setItem("demonSpawn", demonSpawnChance);
    localStorage.setItem("robberSpawn", robberSpawnChance);
    localStorage.setItem("devastationSpawn", devastationSpawnChance);
    localStorage.setItem("rebirthThreshold", threshold);
    localStorage.setItem("rebirthLevel", rebirth);
}

window.addEventListener("mousemove", (e) => {mouseX = e.pageX; mouseY = e.pageY});

async function clickedCandy() {
    candy += clickPower;
    CANDY.style.filter = 'brightness(10)';
    CLICK_POWER_DISPLAY.innerHTML = "+" + splitNumber(clickPower);
    await delay(100);
    CANDY.style.filter = 'brightness(1)';
    CLICK_POWER_DISPLAY.innerHTML = "";
    refreshDisplay();
}

function onHoverCandy() {
    CANDY.style.width = "20%";
}

function offHoverCandy() {
    CANDY.style.width = "15%";
}

function refreshDisplay() {
    CANDY_DISPLAY.innerHTML = "Candy: " + splitNumber(candy);
    CPS_DISPLAY.innerHTML = "CPS: " + splitNumber(candyPerSecond);
}

async function addClickPower(element, id) {
    const data = UPGRADE_DATA[id];
    if (candy >= data.cost) {
        candy -= data.cost;
        clickPower += data.power;
        element.style.transform = "scale(1.1)";
        await delay(100);
        element.style.transform = "scale(1)";
        refreshDisplay();
    }
}

async function addCPS(element, id) {
    const data = UPGRADE_DATA[id];
    if (candy >= data.cost) {
        candy -= data.cost;
        candyPerSecond += data.power;
        element.style.transform = "scale(1.1)";
        await delay(100);
        element.style.transform = "scale(1)";
        refreshDisplay();
    }
}

async function decreaseDemonSpawn(element) {
    const data = UPGRADE_DATA[id];
    if (candy >= data.cost) {
        candy -= data.cost;
        demonSpawnChance -= 0.01;
        element.style.transform = "scale(1.1)";
        await delay(100);
        element.style.transform = "scale(1)";
        refreshDisplay();
    }
}

async function decreaseDevastationSpawn(element) {
    const data = UPGRADE_DATA[id];
    if (candy >= data.cost) {
        candy -= data.cost;
        devastationSpawnChance -= 0.01;
        element.style.transform = "scale(1.1)";
        await delay(100);
        element.style.transform = "scale(1)";
        refreshDisplay();
    }
}

async function decreaseRobberSpawn(element) {
    const data = UPGRADE_DATA[id];
    if (candy >= data.cost) {
        candy -= data.cost;
        robberSpawnChance -= 0.01;
        element.style.transform = "scale(1.1)";
        await delay(100);
        element.style.transform = "scale(1)";
        refreshDisplay();
    }
}

async function runCPS() {
    while (!aborted) {
        candy += candyPerSecond;
        for (let i = 0; i < candyTime.length; i++) {
            candyTime[i]++;
        }
        checkCandySpawns();
        refreshDisplay();
        rebirthAllowed();
        saveGame();
        await delay(1000);
    }
}

function splitNumber(value) {
    const bigNum = typeof value === 'number' 
    ? BigInt(Math.trunc(value)) 
    : BigInt(value);

    const isNegative = bigNum < 0n;
    const absNum = isNegative ? -bigNum : bigNum;

    if (absNum < 1000n) return bigNum.toString();

    const numStr = absNum.toString();
    const tier = Math.floor((numStr.length - 1) / 3);
    const suffixIndex = Math.min(tier, suffixes.length - 1);
    const suffix = suffixes[suffixIndex];

    const scale = 10n ** BigInt(suffixIndex * 3 - 1);
    const scaled = absNum / scale;

    const wholePart = scaled / 10n;
    const decimalPart = scaled % 10n;

    return `${isNegative ? '-' : ''}${wholePart}.${decimalPart}${suffix}`;
}

class Candy {
    constructor(type, power, image) {
        let flyCandy;
        this.power = power;
        if (type == "code") {
            flyCandy = document.createElement("div");
        } else {
            flyCandy = document.createElement("img");
            flyCandy.src = image;
        }
        flyCandy.className = type;
        flyCandy.style.top = `${Math.floor(Math.random() * maxTrackHeight)}px`;
        this.element = flyCandy;
        if (type == 'robberCandy') {
            flyCandy.addEventListener("animationend", () => {this.addRobber();});
            flyCandy.addEventListener("pointerdown", () => {this.element.remove();});
        } else if (type == 'devastationCandy') {
            flyCandy.style.top = `${mouseY}px`;
            flyCandy.addEventListener("animationend", () => {this.element.remove();});
            flyCandy.addEventListener("mouseover", () => {this.addDevastation();});
        } else if (type == "code") {
            flyCandy.addEventListener("animationend", () => {this.element.remove()});
            flyCandy.addEventListener("pointerdown", () => {this.addCode()}, {once : true});
        } else {
            flyCandy.addEventListener("animationend", () => {this.element.remove();});
            flyCandy.addEventListener("pointerdown", () => {this.addFlyCandy();});
        }
        document.body.appendChild(this.element);
    }

    addFlyCandy() {
        candy += this.power * clickPower;
        this.element.remove();
        refreshDisplay();
    }

    addRobber() {
        candyPerSecond *= this.power;
        this.element.remove();
        refreshDisplay();
    }

    addDevastation() {
        candy = Math.abs(candy) * -1;
        candyPerSecond = Math.floor(Math.abs(candyPerSecond * -0.1));
        clickPower = Math.floor(clickPower * 0.75);
        this.element.remove();
        refreshDisplay();
    }

    async addCode() {
        this.element.style.animation = "none";
        const left = (window.innerWidth - 200) / 2;
        const top = (window.innerHeight - 100) / 2;
        this.element.style.left = `${left}px`;
        this.element.style.top = `${top}px`;
        activationCode = "";
        for (let i = 0; i < 6; i++) {
            activationCode += ALPHANUMERICBET[Math.floor(Math.random() * 36)];
            if (i % 3 == 1) {
                activationCode += "-";
            }
        }
        this.element.innerHTML = activationCode;
        this.element.style.transform = "scale(3)";
        await delay(2000);
        this.element.remove();
    }
}

async function checkCandySpawns() {
    if (candyTime[0] >= candySpawn[0]) {
        new Candy("regCandy", 10, "images/Regular Candy.svg");
        candySpawn[0] = (Math.random() * 60);
        candyTime[0] = 0;
    }
    if (candyTime[1] >= candySpawn[1]) {
        new Candy("goldCandy", 100, "images/Regular Candy.svg");
        candySpawn[1] = (Math.random() * 60) + 60;
        candyTime[1] = 0;
    }
    if (candyTime[2] >= candySpawn[2]) {
        new Candy("rainbowCandy", 10_000, "images/Regular Candy.svg");
        candySpawn[2] = (Math.random() * 120) + 120;
        candyTime[2] = 0;
    }
    if (candyTime[3] >= candySpawn[3]) {
        new Candy("diamondCandy", 1_000_000_000, "images/Regular Candy.svg");
        candySpawn[3] = (Math.random() * 300) + 600;
        candyTime[3] = 0;
    }
    if (candyTime[4] >= candySpawn[4]) {
            if (Math.random() <= demonSpawnChance) {
            new Candy("demonCandy", -500, "images/Demon Candy.svg");
            candySpawn[4] = (Math.random() * 80) + 40;
            candyTime[4] = 0;
        }
    }
    if (candyTime[5] >= candySpawn[5]) {
        if (Math.random() <= robberSpawnChance) {
            new Candy("robberCandy", 0.5, "images/Robber Candy.svg");
            candySpawn[5] = (Math.random() * 70) + 30;
            candyTime[5] = 0;
        }
    }
    if (candyTime[6] >= candySpawn[6]) {
        if (Math.random() <= devastationSpawnChance) {
            console.log(true)
            candySpawn[6] = (Math.random() * 160) + 80;
            candyTime[6] = 0;
            for (let i = 0; i < 5; i++) {
                new Candy("demonCandy", -500, "images/Demon Candy.svg")
                await delay(500);
            }
            await delay(2000)
            new Candy("devastationCandy", -10, "images/Devastation Candy.svg");
        }
    }
    if (candyTime[7] >= candySpawn[7]) {
        new Candy("code", 0, "");
        candySpawn[7] = (Math.random() * 180) + 180;
        candyTime[7] = 0;
    }
}

function resetHover() {
    RESET_BUTTON.style.backgroundColor = "red";
    RESET_BUTTON.style.border = "2px solid red";
}

function resetOff() {
    RESET_BUTTON.style.backgroundColor = "black";
    RESET_BUTTON.style.border = "2px solid black";
}

function resetGame() {
    if (confirm("Do you want to reset you game?")) {
        if (confirm("Are you sure?")) {
            if (confirm("Are you very sure - this is irreversible")) {
                candy = 0;
                clickPower = 1;
                candyPerSecond = 0;
                candyTime = [0, 0, 0, 0, 0, 0, 0, 0];
                candySpawn = [createSpawns(0, 60), createSpawns(60, 120), createSpawns(120, 240), createSpawns(600, 900), createSpawns(40, 120), createSpawns(30, 100), createSpawns(80, 240), createSpawns(180, 360)];
                demonSpawnChance = 1;
                robberSpawnChance = 1;
                devastationSpawnChance = 1;
                rebirth = 1;
                threshold = UPGRADE_DATA[rebirth * 4 - 1].cost * 10;
                saveGame();
                window.location.reload();
            }
        }
    }
}

function rebirthPurchased() {
    if (candy >= threshold) {
        candy = 0;
        clickPower = Math.ceil(0.001 * clickPower);
        candyPerSecond = Math.floor(0.000001 * candyPerSecond);
        candyTime = [0, 0, 0, 0, 0, 0, 0, 0];
        candySpawn = [createSpawns(0, 60), createSpawns(60, 120), createSpawns(120, 240), createSpawns(600, 900), createSpawns(40, 120), createSpawns(30, 100), createSpawns(80, 240), createSpawns(180, 360)];
        rebirth++;
        threshold = BigInt(UPGRADE_DATA[rebirth * 4 - 1].cost) * 10n;
        saveGame();
        window.location.reload();
    }
}

function rebirthAllowed() {
    if (candy < threshold) {
        REBIRTH_BUTTON.style.opacity = "0.25";
    } else {
        REBIRTH_BUTTON.style.opacity = "1";
    }
}

function askCode() {
    if (prompt("Enter Code:") == activationCode && activationCode != "") {
        activationCode = "";
        selectCodeOutput();
    }
}

async function selectCodeOutput() {
    await delay(1000);
    if (Math.random() <= 0.6) {
        new Candy("rainbowCandy", 10_000, "images/Regular Candy.svg");
    } else {
        new Candy("diamondCandy", 1_000_000_000, "images/Regular Candy.svg");
    }
}

async function initPy() {
    const pyodide = await loadPyodide();

    const response = await fetch("main.py");
    const pythonCode = await response.text();
    pyodide.FS.writeFile("main.py", pythonCode);

    pyLogic = pyodide.pyimport("main");
}

async function createSave() {
    await pythonready;
    const content = [candy, clickPower, candyPerSecond, candySpawn, candyTime, devastationSpawnChance, robberSpawnChance, demonSpawnChance, threshold, rebirth]
    const filename = pyLogic.saveFile(content);
    const fileContent = pyodide.FS.readFile(filename, { encoding: "utf8" });
    pyodide.FS.unlink(filename);

    const blob = new Blob([fileContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

const pythonready = initPy()

loadUpgrades();
runCPS();

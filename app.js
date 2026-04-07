import { loadData, saveData } from "./storage.js";
import { renderUI } from "./ui.js";
import { renderChart } from "./chart.js";

let entries = loadData();

window.addEntry = () => {
const date = document.getElementById("date").value;
const hours = parseFloat(document.getElementById("hours").value);
if (!date || !hours) return;
entries.push({ date, hours });
saveData(entries);
update();
};

window.deleteEntry = (i) => {
entries.splice(i, 1);
saveData(entries);
update();
};

function groupData() {
const grouped = {};
entries.forEach((e, i) => {
const [year, month] = e.date.split("-");
const half = month <= 6 ? "H1" : "H2";
grouped[year+" "+half] ??= { total:0, months:{} };
grouped[year+" "+half].months[month] ??= { total:0, entries:[] };
grouped[year+" "+half].months[month].entries.push({...e,index:i});
grouped[year+" "+half].months[month].total += e.hours;
grouped[year+" "+half].total += e.hours;
});
return grouped;
}

function update(){
const data = groupData();
renderUI(data);
renderChart(data);
}

window.showScreen = (s)=>{
document.querySelectorAll(".screen").forEach(el=>el.classList.remove("active"));
document.getElementById("screen-"+s).classList.add("active");
};

window.toggleForm = ()=>{
document.getElementById("modal").classList.toggle("hidden");
};

update();

let chart;
export function renderChart(data){
const screen=document.getElementById("screen-chart");
screen.innerHTML='<canvas id="c"></canvas>';
const ctx=document.getElementById("c");
const labels=Object.keys(data);
const values=labels.map(l=>data[l].total);
if(chart) chart.destroy();
chart=new Chart(ctx,{type:"bar",data:{labels,datasets:[{data:values}]}})
}

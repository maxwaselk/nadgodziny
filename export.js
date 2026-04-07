window.exportToExcel=function(){
const data=JSON.parse(localStorage.getItem("overtime"))||[];
const ws=XLSX.utils.json_to_sheet(data);
const wb=XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb,ws,"Dane");
XLSX.writeFile(wb,"nadgodziny.xlsx");
}

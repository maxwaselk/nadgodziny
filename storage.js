export const loadData=()=>JSON.parse(localStorage.getItem("overtime"))||[];
export const saveData=(d)=>localStorage.setItem("overtime",JSON.stringify(d));

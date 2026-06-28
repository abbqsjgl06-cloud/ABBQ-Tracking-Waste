const Master = (() => {
let items=[], selected=null;
function load(){ items = typeof MASTER_ITEMS!=="undefined" ? MASTER_ITEMS : []; }
function search(k){
 k=(k||"").toLowerCase().trim();
 if(!k) return [];
 return items.filter(x =>
   String(x.code).toLowerCase().includes(k) ||
   String(x.name).toLowerCase().includes(k)
 );
}
function setSelected(item){
 selected=item;
 document.getElementById("itemCode").value=item.code;
 document.getElementById("itemName").value=item.name;
 document.getElementById("uom").value=item.uom || "";
}
function getSelected(){return selected;}
function bind(){
 const input=document.getElementById("searchItem");
 const result=document.getElementById("searchResult");
 if(!input || !result)return;
 input.addEventListener("input",()=>{
   result.innerHTML="";
   selected=null;
   let d=search(input.value).slice(0,15);
   d.forEach(item=>{
     let div=document.createElement("div");
     div.className="search-item";
     div.innerHTML=`${item.code} - ${item.name} (${item.uom})`;
     div.onclick=()=>{
       setSelected(item);
       input.value=item.code+" - "+item.name;
       result.innerHTML="";
     };
     result.appendChild(div);
   });
 });
 input.addEventListener("focus",()=>{ if(input.value) input.dispatchEvent(new Event("input"));});
}
return {load,bind,search,setSelected,getSelected};
})();
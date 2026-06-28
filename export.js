const Export=(()=>{
let records=[];
async function exportExcel(){
 records=await DB.getWasteByDate(
 document.getElementById("fromDate").value,
 document.getElementById("toDate").value
 );
 if(!records.length){UI.toast("Belum ada data waste","error");return;}
 const text=records.map(r=>`${r.item} | ${r.uom} | ${r.qty}`).join("\n");
 if(!confirm("Preview Waste:\n\n"+text+"\n\nExport sekarang?")) return;
 const wb=new ExcelJS.Workbook();
 const ws=wb.addWorksheet("Waste");
 ws.addRow(["Tanggal","Item","UOM","Qty","Category"]);
 records.forEach(r=>ws.addRow([r.date,r.item,r.uom,r.qty,r.category]));
 const buf=await wb.xlsx.writeBuffer();
 const blob=new Blob([buf]);
 const a=document.createElement("a");
 a.href=URL.createObjectURL(blob);
 a.download="Waste_Report_"+Helper.today()+".xlsx";
 a.click();
 UI.toast("Export berhasil");
}
function init(){
 const b=document.getElementById("exportBtn");
 if(b)b.onclick=exportExcel;
}
return {init,exportExcel};
})();
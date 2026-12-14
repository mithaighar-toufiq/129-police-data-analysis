
"use strict";
var $=function(id){return document.getElementById(id)};
var TYPES=["Theft","Traffic Violation","Assault","Burglary","Fraud","Vandalism","Missing Person","Drug Offence"];
var ZONES=["North Zone","South Zone","East Zone","West Zone","Central Zone"];
var MONTHS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
var STATUS=["Open","Under Investigation","Closed"];
var seed=7;function rnd(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;}
var DATA=[];
for(var i=0;i<480;i++){
 DATA.push({id:"SMP-"+(1000+i),type:TYPES[Math.floor(rnd()*TYPES.length)],
  zone:ZONES[Math.floor(rnd()*ZONES.length)],month:Math.floor(rnd()*12),
  status:STATUS[rnd()<0.25?0:rnd()<0.55?1:2],
  response:5+Math.floor(rnd()*55)}); // minutes, sample
}
function fill(id,items,all){$(id).innerHTML='<option value="">'+all+"</option>"+
 items.map(function(x,i){return '<option value="'+(id==="fMonth"?i:x)+'">'+x+"</option>"}).join("");}
fill("fType",TYPES,"All types");fill("fZone",ZONES,"All zones");fill("fMonth",MONTHS,"All months");
function bars(el,rows,gold){
 var max=Math.max.apply(null,rows.map(function(r){return r[1]}).concat([1]));
 el.innerHTML=rows.map(function(r){
  return '<div class="bar-row"><span>'+r[0]+'</span><span class="bar'+(gold?" gold":"")+'"><i style="width:'+Math.round(r[1]/max*100)+'%"></i></span><span>'+r[1]+"</span></div>";}).join("");
}
function countBy(list,key,order){
 return order.map(function(o){return[o,list.filter(function(d){return d[key]===o}).length];});
}
function render(){
 var t=$("fType").value,z=$("fZone").value,s=$("fStatus").value,m=$("fMonth").value;
 var list=DATA.filter(function(d){return(!t||d.type===t)&&(!z||d.zone===z)&&
  (!s||d.status===s)&&(m===""||d.month===+m);});
 var closed=list.filter(function(d){return d.status==="Closed"}).length;
 var avgResp=list.length?(list.reduce(function(a,d){return a+d.response},0)/list.length):0;
 $("stats").innerHTML=[["Sample incidents",list.length],
  ["Closed share",list.length?Math.round(closed/list.length*100)+"%":"—"],
  ["Avg response (sample)",list.length?avgResp.toFixed(1)+" min":"—"],
  ["Open cases",list.filter(function(d){return d.status==="Open"}).length]]
  .map(function(x){return '<div class="stat"><b>'+x[1]+"</b>"+x[0]+"</div>"}).join("");
 if(!list.length){
  $("chartType").innerHTML="<p>No sample records match those filters.</p>";
  $("chartMonth").innerHTML="";$("chartStatus").innerHTML="";
  $("insights").innerHTML='<div class="insight">No insights — widen the filters.</div>';
  $("tableWrap").innerHTML="<p>Nothing to show.</p>";return;
 }
 bars($("chartType"),countBy(list,"type",TYPES).sort(function(a,b){return b[1]-a[1]}),false);
 bars($("chartMonth"),MONTHS.map(function(mo,i){return[mo,list.filter(function(d){return d.month===i}).length];}),true);
 bars($("chartStatus"),countBy(list,"status",STATUS),false);
 var topType=countBy(list,"type",TYPES).sort(function(a,b){return b[1]-a[1]})[0];
 var topZone=countBy(list,"zone",ZONES).sort(function(a,b){return b[1]-a[1]})[0];
 var slowZone=ZONES.map(function(zn){var l=list.filter(function(d){return d.zone===zn});
  return[zn,l.length?l.reduce(function(a,d){return a+d.response},0)/l.length:0];})
  .sort(function(a,b){return b[1]-a[1]})[0];
 $("insights").innerHTML=[
  "Most common sample incident type: <b>"+topType[0]+"</b> ("+topType[1]+" of "+list.length+").",
  "Busiest fictional zone: <b>"+topZone[0]+"</b> with "+topZone[1]+" sample incidents.",
  "Slowest average sample response: <b>"+slowZone[0]+"</b> at "+slowZone[1].toFixed(1)+" min — in a real dataset this is where you'd investigate staffing/distance.",
  "Closure rate in this slice: <b>"+Math.round(closed/list.length*100)+"%</b> of sample cases are Closed."
 ].map(function(x){return '<div class="insight">'+x+"</div>"}).join("");
 $("tableWrap").innerHTML="<table><tr><th>ID</th><th>Type</th><th>Zone</th><th>Month</th><th>Status</th><th>Response</th></tr>"+
  list.slice(0,15).map(function(d){return "<tr><td>"+d.id+"</td><td>"+d.type+"</td><td>"+d.zone+"</td><td>"+MONTHS[d.month]+"</td><td>"+d.status+"</td><td>"+d.response+" min</td></tr>"}).join("")+"</table>"+
  '<p style="font-size:13px">Showing 15 of '+list.length+" sample records.</p>";
}
["fType","fZone","fStatus","fMonth"].forEach(function(id){$(id).addEventListener("change",render);});
render();

msgs2=["wlh n7ibek TOT !","bras omek","amaan :(","haya pookie","ya onns :'(","aman zah ta3rif 3Andi ken inti","nosnos AMANNN","belehi zah :'(","ena b koli w bich t5Alini","aman!!"]
msgs=["3leh mat7bnich","bras omek 7ebni","bjeh li 5Al9Ik ","ti e5i ena man7Abch ?","ya onns :'(","aman denti rak","nosnos AMANNN","ken mat7Ebnich nwali nebki","ena b koli w bichh w mat7bnich","aman!!"]

i=0
function af(){
    x=document.querySelector(".card");
    y=document.getElementById("msg");
    z=document.getElementById("sa");
    z.src='yey.webp';
    x.innerHTML="";
    y.innerHTML="lezem tdhelni yalatif!"
}
function nos(){
    x=document.querySelector(".card");
    y=document.getElementById("bt2");
    z=document.getElementById("txs");
    z1=document.getElementById("tex");
    z.innerHTML=msgs[(i+1)%10];
    i++;
    a=parseFloat(window.getComputedStyle(z1).fontSize);
   
    if(a>89){
       x.style="flex-direction: column";
    }
    if(i>11 ){
        y.style.display ="none";
        y.innerHTML=""
    }
    z1.style.fontSize=`${a*1.5}px`;
    
    


}
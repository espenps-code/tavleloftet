(function(){
var Q=window.QUIZ,box=document.getElementById("quizbox");if(!Q||!box)return;
var svar={},sum,btns=[];
function tegn(){
  box.innerHTML="";btns=[];
  Q.forEach(function(it,i){
    var fs=document.createElement("fieldset");fs.className="q";
    var lg=document.createElement("legend");lg.textContent=(i+1)+". "+it.q;fs.appendChild(lg);
    var fb=document.createElement("p");fb.className="fb";fb.setAttribute("aria-live","polite");
    var rad=[];
    it.o.forEach(function(t,k){
      var b=document.createElement("button");b.type="button";b.textContent=t;
      b.addEventListener("click",function(){
        if(svar[i]!==undefined)return;svar[i]=k;
        rad.forEach(function(x,j){x.disabled=true;
          if(j===it.a){x.className="r";x.textContent=it.o[j]+"  (riktig svar)";}
          else if(j===k){x.className="f";x.textContent=it.o[j]+"  (ditt svar)";}});
        fb.textContent=(k===it.a?"Riktig! ":"Ikke helt. ")+it.f;poeng();});
      rad.push(b);fs.appendChild(b);});
    fs.appendChild(fb);box.appendChild(fs);});
  var d=document.createElement("div");d.className="qsum";
  sum=document.createElement("p");sum.setAttribute("aria-live","polite");d.appendChild(sum);
  var r=document.createElement("button");r.type="button";r.textContent="Start quizen på nytt";
  r.addEventListener("click",function(){svar={};tegn();box.scrollIntoView();});d.appendChild(r);
  box.appendChild(d);poeng();}
function poeng(){var n=0;Q.forEach(function(it,i){if(svar[i]===it.a)n++;});sum.textContent=n+" av "+Q.length+" riktige";}
tegn();})();

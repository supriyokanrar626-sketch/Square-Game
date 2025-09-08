let m1 = document.getElementById("F1");
m1.addEventListener("mouseenter",function(){
    let r = Math.floor(Math.random()*1000);
    m1.innerHTML = `${r}`;
});
m1.addEventListener("mouseleave",function(){
    m1.innerHTML = "1";
});

///

let m2 = document.getElementById("F2");
let clr = "yellow";
   m2.addEventListener("mouseenter",function(){
    if(clr == "yellow"){
        m2.style.backgroundColor = "yellow";
        clr = "red";
    }
    else if(clr == "red"){
           m2.style.backgroundColor = "red";
           clr = "white";
    }
    else{
        m2.style.backgroundColor = "white";
        clr = "yellow"
    }
});
m2.addEventListener("mouseleave",function(){
    m2.style.backgroundColor = "aqua";
});

///

let m3 = document.getElementById("F3");
m3.addEventListener("mouseenter",function(){
    let r1 = Math.floor(Math.random()*256);
    let r2 = Math.floor(Math.random()*256);
    let r3 = Math.floor(Math.random()*256);
      m3.style.backgroundColor = `rgb(${r1},${r2},${r3})`;
      m4.style.backgroundColor = `rgb(${r3},${r1},${r2})`;
});
m3.addEventListener("mouseleave",function(){
    m3.style.backgroundColor = "aqua";
    m4.style.backgroundColor = "aqua";
});

/////   

let m4 = document.getElementById("F4");
m4.addEventListener("click",function(){
    let r1 = Math.floor(Math.random()*256);
    let r2 = Math.floor(Math.random()*256);
    let r3 = Math.floor(Math.random()*256);
      m1.style.backgroundColor = `rgb(${r1},${r2},${r3})`;
      m2.style.backgroundColor = `rgb(255,${r1},${r3})`;
      m3.style.backgroundColor = `rgb(${r3},${r2},255)`;
});
m4.addEventListener("mouseleave",function(){
    m1.style.backgroundColor = "aqua";
    m2.style.backgroundColor = "aqua";
    m3.style.backgroundColor = "aqua";
});
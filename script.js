let x=0;
const standard = document.querySelector("#standard");
const metric = document.querySelector("#metric");
const metValues = document.querySelector("#met-values");
const standValues = document.querySelector("#stand-values");

standard.addEventListener("click", ()=>{
    x=0;
    standard.setAttribute("class","clicked");
    metric.setAttribute("class","not-clicked");
    standValues.style.display = "block";
    metValues.style.display = "none";
} )

metric.addEventListener("click", ()=>{
    x=1;
    metric.setAttribute("class","clicked");
    standard.setAttribute("class","not-clicked");
    standValues.style.display = "none";
    metValues.style.display = "block";
})

const ranges=document.querySelectorAll(".category");

document.querySelector("#calculate").addEventListener("click", ()=>{
    let bmi=0;
    if(x==0){
        let feet=Number(document.querySelector("#feet").value);
        let inches=Number(document.querySelector("#inches").value);
        let pounds=Number(document.querySelector("#pounds").value);
        bmi=((pounds*703)/(feet*12 + inches)**2).toFixed(1);
    }
    else{
        let meters=Number(document.querySelector("#cm").value)/100;
        let kg=Number(document.querySelector("#kg").value);
        bmi=(kg/(meters**2)).toFixed(1);
    }
    document.querySelector("#result").innerHTML = `<h1>BMI = ${bmi}</h1>`;
    ranges.forEach( (range)=>{
        range.classList.remove("bmi-range");
    })
    if(bmi<18.5){
        ranges[1].classList.add("bmi-range");
    }
    else if(bmi>=18.5 && bmi<=24.9){
        ranges[2].classList.add("bmi-range");
    }
    else if(bmi>=25 && bmi<=29.9){
        ranges[3].classList.add("bmi-range");
    }
    else if(bmi>=30){
        ranges[4].classList.add("bmi-range");
    }
})
alert("Welcome to Shamsuzzaha's Website. After visiting please give your feedback. Thank you for your browsing.");

function sumfun() {
    document.getElementById('sum').innerHTML= 5 + 6;
}

function zcal() {
    var x, y, z;
    x=6;
    y=7;
    z=x+y;
    document.getElementById("zcal").innerHTML= z;
    document.getElementById("zcal").style.cssText = "color: green;";
}

if(true){
    let x = 2;
    var y = 3;
    console.log(x);
    console.log(y);
}

function myRolling(min, max){
       return Math.floor(Math.random()*(max - min + 1)) + min;
      

}

function fontSize() {
    const outputElement = document.getElementById("rolling");
       outputElement.innerHTML = myRolling(1,6);
    outputElement.style.fontSize = "50px"; // Set font-size to 50px
  }




  function checkLeap(){
   const year = document.getElementById('year').value;
   const par = document.getElementById('result');
    let text = '';

if(year === ''){
    text = 'Please enter any year to check leap year';
    par.classList.add('worning');
    par.classList.remove("true", "false");
}else{
    const yearvalue = parseInt(year);

    if((yearvalue % 4 === 0 && yearvalue % 100 !== 0) || yearvalue % 400 === 0 ){
        text = yearvalue + " is a leap year.";
        par.classList.add("true");
        par.classList.remove("worning", "false");
    }else{
        text = yearvalue + ' is not a leap year';
        par.classList.add("false");
        par.classList.remove("true", "worning");
    }
}
document.getElementById('result').innerHTML = text;
}



const vow = ["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"];

function countVowels(){
    let count = 0;
    const sentence = document.getElementById('vowels').value;
    const sent = Array.from(sentence);

   sent.forEach(function(value){
    if(vow.includes(value)){
        count++;
    }
   });
   document.getElementById('countresult').innerHTML = 'Total Vowel(s): ' + count;
}
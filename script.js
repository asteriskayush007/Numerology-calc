
// meaning map
const meanings={
1:"Leader, independent and ambitious",
2:"Diplomatic, emotional and cooperative",
3:"Creative, expressive and social",
4:"Hardworking, practical and disciplined",
5:"Adventurous, freedom loving",
6:"Caring, responsible and family oriented",
7:"Analytical thinker and spiritual",
8:"Powerful, business minded and authoritative",
9:"Humanitarian and generous",
11:"Highly intuitive spiritual teacher",
22:"Master builder, turns dreams into reality",
33:"Natural healer and compassionate guide"
};

// reduce number to life path
function reduceNumber(num){
  while(num>9 && num!==11 && num!==22 && num!==33){
    num=num.toString().split('').reduce((a,b)=>a+Number(b),0);
  }
  return num;
}

function calculateNumerology(){
  const dob=document.getElementById('dob').value;
  if(!dob){
    document.getElementById('output').innerHTML="Please select date";
    return;
  }

  // remove dashes and add digits
  const digits=dob.replaceAll('-','').split('');
  const total=digits.reduce((sum,d)=>sum+Number(d),0);

  // life path
  const lifePath=reduceNumber(total);

  document.getElementById('output').innerHTML=`
    <b>Life Path Number:</b> ${lifePath}<br>
    <b>Meaning:</b> ${meanings[lifePath]}`;
}

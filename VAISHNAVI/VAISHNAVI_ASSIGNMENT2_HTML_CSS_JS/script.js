let q = [
  {
    ques: "Water formula?",
    opt: ["H2O","CO2","O2"],
    ans: "H2O"
  },
  {
    ques: "Sun is a?",
    opt: ["Planet","Star","Moon"],
    ans: "Star"
  },
  {
    ques: "Gravity by?",
    opt: ["Newton","Einstein","Tesla"],
    ans: "Newton"
  }
];

let i = 0;
let score = 0;

function loadQ() {
  document.getElementById("question").innerText = q[i].ques;
  let ops = "";
  q[i].opt.forEach(o=>{
    ops += `<div><input type="radio" name="op" value="${o}"> ${o}</div>`;
  });
  document.getElementById("options").innerHTML = ops;
}

function nextQ() {
  let selected = document.querySelector('input[name="op"]:checked');
  if(selected && selected.value === q[i].ans) score++;

  i++;
  if(i < q.length){
    loadQ();
  } else {
    document.querySelector(".quiz-box").innerHTML =
      "Score: " + score + "/" + q.length;
  }
}

loadQ();
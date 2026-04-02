const submissions = [
  ["Alice", "Math", 80],
  ["Bob", "Math", 70],
  ["Alice", "Science", 90],
  ["Bob", "Science", 60],
  ["Alice", "Math", 85],
];

const studObj = [];
let names = [];


function obJectify(){
const grouped = submissions.reduce(function(acc, row) {
  let student = row[0];
  let subject = row[1];
  let score   = row[2];

  if (!acc[student]) {
    acc[student] = {};
  }
  if (!acc[student][subject]) {
    acc[student][subject] = [];
  }

  let studentDetails = acc[student][subject].push(score);
  console.log(acc)
  studObj.push(studentDetails)
  return acc;
  
}, {});
}

obJectify()




const ROLES={"Android developer":["Kotlin","Java","Jetpack","REST APIs","SQL","Git"],"Flutter developer":["Dart","Flutter","State management","REST APIs","Firebase","Git"],"Web developer":["HTML/CSS","JavaScript","React","Node.js","SQL","Git"],"Software engineer (SDE)":["C++/Java/Python","OOP","DBMS","Operating systems","Computer networks","Git"]};
const DSA=["Arrays","Strings","Linked lists","Stacks and queues","Trees","Graphs","Dynamic programming","Sorting and searching"];
const RES=["Fits on one page","Projects show measurable results","Has GitHub or portfolio links"];
function report(S){
 const miss=ROLES[S.role].filter(k=>!S.skills.includes(k)),have=6-miss.length;
 const d=DSA.filter(k=>!S.dsa.includes(k));
 const lvl=(n,ok,good)=>n>=good?3:n>=ok?2:1;
 return [
  ["Role skills",lvl(have,3,5),`${have} of 6 core skills.`,miss[0]&&`Learn ${miss[0]} and use it in a project`],
  ["DSA",lvl(8-d.length,4,7),`${8-d.length} of 8 topics practised.`,d[0]&&`Solve 10 problems on ${d[0].toLowerCase()}`],
  ["Projects",S.live>0&&S.projects>1?3:S.projects>0?2:1,`${S.projects} finished, ${S.live} with real users or deployed.`,S.projects<2?"Finish a second project with a README":!S.live&&"Deploy one project and get 5 people to use it"],
  ["Experience",S.intern>0?3:1,S.intern?`${S.intern} internship(s).`:"No internship listed.",!S.intern&&"Apply to 5 internships or contribute to open source"],
  ["Resume",lvl(S.resume.length,2,3),`${S.resume.length} of 3 checks passed.`,RES.find(r=>!S.resume.includes(r))&&"Fix your resume: "+RES.find(r=>!S.resume.includes(r)).toLowerCase()]
 ];
}
function daysLeft(date,now=new Date()){const[y,m,d]=date.split("-").map(Number);return Math.round((Date.UTC(y,m-1,d)-Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()))/864e5)}
if(typeof module!="undefined")module.exports={ROLES,DSA,RES,report,daysLeft};

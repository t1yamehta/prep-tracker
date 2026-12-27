const test=require("node:test"),assert=require("node:assert");
const {report,daysLeft,ROLES,DSA,RES}=require("./score.js");
const empty={role:"Android developer",skills:[],dsa:[],projects:0,live:0,intern:0,resume:[]};
test("empty profile needs work everywhere",()=>assert.ok(report(empty).every(r=>r[1]==1&&r[3])));
test("complete profile is strong",()=>{const s={...empty,skills:ROLES[empty.role],dsa:DSA,projects:2,live:1,intern:1,resume:RES};assert.ok(report(s).every(r=>r[1]==3))});
test("days left",()=>assert.strictEqual(daysLeft("2027-01-02",new Date(2026,11,28)),5));

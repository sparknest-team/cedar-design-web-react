import {expect,it} from "vitest";
import {applySchedulerTransaction,diffSchedulerEvents,getSchedulerCapacityIssues,getSchedulerDependencyIssues,type SchedulerEvent} from "../core";
it("validates the final roster of an atomic swap and restores the initial assignment through a compensating transaction",()=>{
  const base={start:"2026-09-09T08:00",end:"2026-09-09T12:00"};
  const initial:SchedulerEvent[]=[{...base,id:"a",title:"Lab",resourceIds:["east"]},{...base,id:"b",title:"Ward",resourceIds:["west"]}];
  const resources=[{id:"east",label:"East",capacity:1},{id:"west",label:"West",capacity:1}];
  const changes=initial.map((event,i)=>({type:"move" as const,event:{...event,resourceIds:initial[1-i].resourceIds}}));
  expect(getSchedulerCapacityIssues(changes[0].event,initial,resources)).toHaveLength(1);
  const final=applySchedulerTransaction(initial,changes);
  expect(final.every(event=>getSchedulerCapacityIssues(event,final,resources).length===0)).toBe(true);
  expect(applySchedulerTransaction(final,diffSchedulerEvents(final,initial))).toEqual(initial);
  expect(initial[0].resourceIds).toEqual(["east"]);
});
it("identifies a missing dependency and a dependency cycle",()=>{
  const events=[{id:"a",title:"First"},{id:"b",title:"Next"}];
  const edge={id:"ab",fromId:"a",toId:"b"};
  expect(getSchedulerDependencyIssues(events,[edge])).toEqual([]);
  expect(getSchedulerDependencyIssues(events,[edge,{id:"ba",fromId:"b",toId:"a"}]).some(issue=>issue.code==="cycle")).toBe(true);
  expect(getSchedulerDependencyIssues(events,[{...edge,toId:"missing"}])[0].code).toBe("missing-event");
});

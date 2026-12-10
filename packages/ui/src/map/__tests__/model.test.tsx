import {expect,it} from "vitest";
import {mapFields} from "../model";

it("uses aliased zero coordinates before default centers and keeps unrelated controlled data",()=>{
  const fields=mapFields(["latitude","longitude","address"],{latitude:"y",longitude:"x",address:"street"});
  const value={x:0,y:0,street:"Current",tenant:5};
  expect(fields.initial(value,{x:100,y:20},true)).toEqual({x:0,y:0,street:"Current"});
  const moved=fields.reverse({longitude:93,latitude:44,address:"Moved",city:"Berlin"},0,52);
  const next=fields.proposal(value,moved);
  expect(next.value).toEqual({x:0,y:52,street:"Moved",tenant:5});
  expect(next.full.city).toBe("Berlin");
  expect(next.changes).not.toHaveProperty("tenant");
  expect(value.street).toBe("Current");
});
it("preserves the selected point and its label when reverse geocoding returns conflicting data",()=>{
  const fields=mapFields(undefined,{adcode:"code"});
  const selected=fields.selection({longitude:0,latitude:1,name:"Depot",address:"Gate",city:"Old"},
    {longitude:9,latitude:8,name:"Nearby",address:"Road",city:"New",adcode:"ABC"});
  expect(selected).toMatchObject({longitude:0,latitude:1,name:"Depot",address:"Gate",city:"New",code:"ABC"});
  expect(fields.initial({}, {},true)).toMatchObject({longitude:151.2195,latitude:-33.8688});
});

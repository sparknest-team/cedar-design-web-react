import type {MapPoiKeys} from "./types";

export type MapValue=Record<string,unknown>;
export const poiFields:readonly MapPoiKeys[]=["longitude","latitude","address","name","adcode","countryCode","city","country"];

export function mapFields(scope:readonly MapPoiKeys[]=poiFields,aliases:Partial<Record<MapPoiKeys,string>>={}) {
  const key=(field:MapPoiKeys)=>aliases[field] ?? field;
  function scoped(value:MapValue) {
    return Object.fromEntries(scope.map(field=>[key(field),value[key(field)]]));
  }
  function fromSdk(value:MapValue) {
    return Object.fromEntries(poiFields.filter(field=>value[field]!=null).map(field=>[key(field),value[field]]));
  }
  function initial(value:MapValue,defaults:MapValue={},international=false) {
    const point=scoped(value);
    const lng=key("longitude"),lat=key("latitude");
    point[lng]??=defaults[lng] ?? (international ? 151.2195 : 116.307503);
    point[lat]??=defaults[lat] ?? (international ? -33.8688 : 39.984104);
    return point;
  }
  function reverse(result:MapValue,longitude:number,latitude:number) {
    return {...fromSdk(result),[key("longitude")]:longitude,[key("latitude")]:latitude};
  }
  function selection(option:MapValue,details:MapValue) {
    const value=fromSdk(option);
    for(const field of scope) {
      if(field!=="address" && field!=="name" && field!=="longitude" && field!=="latitude")value[key(field)]=details[field];
    }
    return value;
  }
  function proposal(model:MapValue,full:MapValue) {
    const changes=scoped(full);
    return {value:{...model,...changes},changes,full:{...full}};
  }
  return {key,initial,reverse,selection,proposal,fromSdk,scoped};
}

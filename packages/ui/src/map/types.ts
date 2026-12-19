export type MapPoiKeys = 'longitude' | 'latitude' | 'address' | 'name' | 'adcode' | 'countryCode' | 'city' | 'country'
export interface MapGeocoderResult {
  address?: string
  poi?: string
  area_code?: string
  country_code?: string
  city?: string
  country?: string
}
export type MapGeocoderHandler = (longitude: number, latitude: number) => MapGeocoderResult | Promise<MapGeocoderResult>
export interface MapFetch {
  get: (...args: any[]) => any
  post: (...args: any[]) => any
}
export interface MapModelValue {
  adcode?: string
  city?: string
  country?: string
  countryCode?: string
  address?: string
  latitude?: number
  longitude?: number
  name?: string
}

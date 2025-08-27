import { API_CONFIG } from "./config";
import type { WeatherData, Coordinates, ForecastData  , GeocodingResponse } from "./types";

// HERE we are writing class to manage all endpoints
class WeatherAPI{
  private createUrl(endpoint : string,
    // (key value pair are written in records) 
    params: Record<string,string | number>){
    const searchParams = new URLSearchParams({
        appid : API_CONFIG.API_KEY,
        ...params, // api key + parameters , which will be passed
    });

    return `${endpoint}?${searchParams.toString()}`; // making endpoint which will attach with the base url
  }

  // from here wee are fetching data
  // for different routes
  // for weather
  // for forecast
  // for location
  private async fetchData<T>(url:string): Promise<T> {
        const response = await fetch(url);
      
        if(!response.ok){
          throw new Error(`Weather API Error: ${response.statusText}`);
        }

        return response.json();
  }

   async getCurrentWeather({lat,lon} : Coordinates):Promise<WeatherData> {
    const url = this.createUrl(`${API_CONFIG.BASE_URL}/weather`, {
      lat: lat.toString(),
      lon: lon.toString(),
      // metric -- celcius
      units: API_CONFIG.DEFAULT_PARAMS.units,
    });

    // we can return data in dynamic type
    return this.fetchData<WeatherData>(url);
   }


   async getForecast({lat,lon} : Coordinates):Promise<ForecastData> {
    const url = this.createUrl(`${API_CONFIG.BASE_URL}/forecast`, {
      lat: lat.toString(),
      lon: lon.toString(),
      units: API_CONFIG.DEFAULT_PARAMS.units,
    });

    return this.fetchData<ForecastData>(url);
   }


   async reverseGeocode({lat,lon} : Coordinates):Promise<GeocodingResponse[]> {
    const url = this.createUrl(`${API_CONFIG.GEO}/reverse`, {
      lat: lat.toString(),
      lon: lon.toString(),
      limit:1,
    });

    return this.fetchData<GeocodingResponse[]>(url);
    // Fetches and returns location details like name, country, etc.
   }
}


//now making object with WeatherAPI() class

export const weatherAPI = new WeatherAPI();
import type { Coordinates } from "@/api/types";

import { useState,useEffect } from "react";

interface GeolocationState{
  coordinates : Coordinates | null;
  error : string | null;
  isLoading : boolean;
}

export function useGeolocation(){
  const [locationData, setLocationData] = useState<GeolocationState>({
    coordinates : null,
    error : null,
    isLoading :true,
  });

  const getLocation = () => {

    // Resets isLoading to true and clears any previous error before starting a new request.

    setLocationData((prev) => ({...prev, isLoading: true, error:null}));

    // this is a browser object
    if(!navigator.geolocation)
    {
      //no cordinates , no location data
      setLocationData({
        coordinates:null,
        error:"Geolocation is not supported by your browser",
        isLoading:false,
      });

      return;
    }




    // getCurrentPosition()
    //It’s a built-in browser API method that asks the user for their current geographic location (latitude and longitude).
    navigator.geolocation.getCurrentPosition((position) => {
      setLocationData({
        coordinates: {
          lat: position.coords.latitude,
          lon:position.coords.longitude,
        },
        error:null,
        isLoading: false,
      });
    }, (error) => {
       
      let errorMessage : string;

      switch(error.code){
        case error.PERMISSION_DENIED:
          errorMessage = "Location permission denied. Please enable location access.";
          break;

        case error.POSITION_UNAVAILABLE:
          errorMessage = "Location information is unavailable.";
          break;

         case error.TIMEOUT:
          errorMessage = "Location request timed out.";
          break;

          default:
           errorMessage = "An unknown error occurred";
      }

      setLocationData({
        coordinates:null,
        error: errorMessage,
        isLoading:false,
      });

    
    },
    {
      //parameters

      enableHighAccuracy: true,
      timeout : 5000,
      maximumAge : 0,
    }
  );
  };

  // useEffect: to trigger geolocation logic when the component mounts
  useEffect(()=> {
      /// called only once when the components mounts
       getLocation();
  },[])

  return {
    ...locationData,getLocation,
  }
}
// The getLocation function (so the component can re-trigger location fetching manually)
// You return getLocation so that consuming components can manually trigger a fresh geolocation request (or retry on demand), while coordinates, error, and isLoading expose the current status and results of the latest request.(which is in locationData)
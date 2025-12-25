package com.zippee.nativebridge

import com.facebook.react.bridge.*
import com.zippee.data.LocationRepository
import kotlinx.coroutines.*

class LocationModule(
    reactContext: ReactApplicationContext
) : ReactContextBaseJavaModule(reactContext) {

    override fun getName() = "LocationModule"

    @ReactMethod
    fun getNearbyPlaces(promise: Promise) {
        CoroutineScope(Dispatchers.IO).launch {
            try {
                val repository = LocationRepository()
                val places = repository.getNearbyPlaces()

                val array = Arguments.createArray()

                places.forEach { place ->
                    val map = Arguments.createMap()
                    map.putString("name", place.name)
                    map.putDouble("latitude", place.latitude)
                    map.putDouble("longitude", place.longitude)
                    map.putDouble("distance", place.distanceKm)
                    array.pushMap(map)
                }

                withContext(Dispatchers.Main) {
                    promise.resolve(array)
                }
            } catch (e: Exception) {
                promise.reject("ERROR", e.message)
            }
        }
    }
}

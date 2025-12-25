package com.zippee.data

import com.zippee.model.Place
import kotlinx.coroutines.delay
import kotlin.math.*

class LocationRepository {

    private val currentLat = 28.6139
    private val currentLng = 77.2090

    suspend fun getNearbyPlaces(): List<Place> {
        delay(1000)

        val places = listOf(
            Triple("Hospital", 28.6100, 77.2100),
            Triple("Cafe", 28.6155, 77.2080),
            Triple("Police Station", 28.6200, 77.2150)
        )

        return places.map { place ->
            Place(
                name = place.first,
                latitude = place.second,
                longitude = place.third,
                distanceKm = calculateDistance(
                    currentLat,
                    currentLng,
                    place.second,
                    place.third
                )
            )
        }
    }

    private fun calculateDistance(
        lat1: Double, lon1: Double,
        lat2: Double, lon2: Double
    ): Double {
        val R = 6371.0
        val dLat = Math.toRadians(lat2 - lat1)
        val dLon = Math.toRadians(lon2 - lon1)

        val a = sin(dLat / 2).pow(2.0) +
                cos(Math.toRadians(lat1)) *
                cos(Math.toRadians(lat2)) *
                sin(dLon / 2).pow(2.0)

        val c = 2 * atan2(sqrt(a), sqrt(1 - a))
        return String.format("%.2f", R * c).toDouble()
    }
}

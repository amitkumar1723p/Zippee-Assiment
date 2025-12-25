package com.zippee.ui

import androidx.lifecycle.*
import com.zippee.data.LocationRepository
import com.zippee.model.Place
import kotlinx.coroutines.launch

class MainViewModel : ViewModel() {

    private val repository = LocationRepository()

    private val _places = MutableLiveData<List<Place>>()
    val places: LiveData<List<Place>> = _places

    fun fetchPlaces() {
        viewModelScope.launch {
            _places.postValue(repository.getNearbyPlaces())
        }
    }
}

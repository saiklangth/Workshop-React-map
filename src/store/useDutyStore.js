import { create } from "zustand";
import { api } from "../lib/api";

const dutyStore = (set, get) => ({
  personnel: [],
  locations: [],
  assignments: [],
  selectedLocationId: null,
  fetchAll: async () => {
    // fn body
    try {
      // const personnel = await api.get('/personnel')
      // // console.log('this is res in Zustand', personnel)
      // const locations = await api.get('/locations')
      // const assignments = await api.get('/locationPersonnel')

      const [personnel, locations, assignments] = await Promise.all([
        api.get('/personnel'),
        api.get('/locations'),
        api.get('/locationPersonnel')
      ])
      // console.log(kaika)

      set({
        personnel: personnel,
        locations: locations,
        assignments: assignments,
      })
    } catch (error) {
      console.log(error)
    }
  },
  addLocation: async (lat, lng, name) => {
    try {
      await api.post('/locations', { name: name, lat: Number(lat), lng: Number(lng), maxCapacity: 5 })
      await get().fetchAll()
    } catch (error) {
      console.log('Add Location Error', error)
    }
  },
  assignPerson: async (personId, locationId) => {
    try {
      // console.log(personId, locationId)
      const res = await api.post('/locationPersonnel', { personId: personId, locationId: locationId })
    } catch (error) {
      console.log(error)
    }
  },
})

const useDutyStore = create(dutyStore)

export default useDutyStore;
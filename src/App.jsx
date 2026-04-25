import { useEffect, useState } from "react"
import Header from "./components/layout/Header"
import LocationList from "./components/locations/LocationList"
import MapView from "./components/map/MapView"
import PersonelList from "./components/people/PersonelList"
import axios from "axios"
import useDutyStore from "./store/useDutyStore"
import AddLocationModal from "./components/locations/AddLocationModal"

const App = () => {
  // JS
  const [adding, setAdding] = useState(false)
  const [pending, setPending] = useState(null)

  const fetchAll = useDutyStore((state) => state.fetchAll)

  useEffect(() => {
    fetchAll()
  }, [])

  // function เก็บ lat long
  const onPick = (lat, lng) => {
    // console.log(lat, long)
    setPending({
      lat: lat,
      lng: lng
    })
  }
  console.log(pending)

  // JSX
  return (
    <div className="flex h-screen bg-gray-100">
      <PersonelList />

      <div className="flex flex-col flex-1">
        <Header adding={adding} setAdding={setAdding} />

        <div className="flex flex-1 overflow-hidden">
          <MapView adding={adding} onPick={onPick} />
          <LocationList />
        </div>
      </div>
      {
        pending && <AddLocationModal lat={pending.lat} lng={pending.lng} setAdding={setAdding} setPending={setPending} />
      }

    </div>
  )
}
export default App
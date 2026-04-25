import { useState } from "react"
import useDutyStore from "../../store/useDutyStore"

const AddLocationModal = ({ lat, lng, setAdding, setPending }) => {
  // JS
  const [name, setName] = useState("")
  // console.log(name)

  const addLocation = useDutyStore(state => state.addLocation)

  const hdlAddLocation = async () => {
    // console.log(lat, lng, name)
    addLocation(lat, lng, name)
    setAdding(false)
    setPending(null)
  }

  const hdlCancel = async () => {
    setAdding(false)
    setPending(null)
  }

  // JSX
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-9999">
      <div className="bg-white p-6 rounded-xl shadow-2xl w-96">
        <h3 className="text-xs text-gray-500 mb-2">เพิ่มจุดเข้าเวรใหม่</h3>
        <div className="text-xs text-gray-500 mb-2">Lat: {lat.toFixed(6)}, Lng: {lng.toFixed(6)}</div>
        {/* Input Name */}
        <input
          className="w-full bg-gray-100 border border-gray-300 rounded-sm px-4 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Input Name"
          autoFocus
          onChange={(e) => setName(e.target.value)}
        />
        <div className="flex gap-4">
          {/* Save Button */}
          <button
            className="flex-1 bg-blue-600 text-white py-3 rounded-md hover:bg-blue-800"
            onClick={hdlAddLocation}
            disabled={!name.trim()}
          >Save</button>
          {/* Cancel Button */}
          <button className="flex-1 bg-gray-300 rounded-md hover:bg-gray-500"
            onClick={hdlCancel}
          >Cancel</button>
        </div>
      </div>
    </div>
  )
}
export default AddLocationModal
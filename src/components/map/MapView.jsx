import { MapContainer, Marker, Popup, Tooltip, useMapEvent } from 'react-leaflet'

import 'leaflet/dist/leaflet.css'
import Layers from './Layers'
import useDutyStore from '../../store/useDutyStore'

const ClickToAdd = ({ adding, onPick }) => {
  const map = useMapEvent({
    click(e) {
      // console.log(e.latlng)
      // map.flyTo(e.latlng, 15)
      if (adding) onPick(e.latlng.lat, e.latlng.lng)
    }
  })
  return
}

const MapView = ({ adding, onPick }) => {
  // console.log(adding, onPick)
  const locations = useDutyStore((state) => state.locations)

  const center = [13, 100]

  return (
    <div className="flex-1">
      <MapContainer className='h-full' center={center} zoom={7}>

        <Layers />
        <ClickToAdd adding={adding} onPick={onPick} />

        {
          locations.map((item) => {
            return <Marker key={item.id} position={[item.lat, item.lng]}>
              <Popup>
                <div className='text-sm'>{item.name}</div>
                <div className='text-sm text-gray-500'>{item.lat.toFixed(6)}, {item.lng.toFixed(6)}</div>
              </Popup>
              <Tooltip direction='center'>
                {item.name}
              </Tooltip>
            </Marker>
          })
        }

      </MapContainer>
    </div>
  )
}
export default MapView
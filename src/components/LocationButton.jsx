export default function LocationButton({ onGetLocation }) {
  return (
    <button onClick={onGetLocation} className="location-btn">
      Gunakan Lokasi Saya
    </button>
  );
}
import { motion } from "framer-motion";
import "./TravelToolbox.css";

interface TravelToolboxProps {
  bookingUrl?: string;
  skyscannerUrl?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export default function TravelToolbox({
  bookingUrl,
  skyscannerUrl,
  coordinates,
}: TravelToolboxProps) {
  const hasTools = bookingUrl || skyscannerUrl || coordinates;

  if (!hasTools) return null;

  return (
    <motion.section
      className="travel-toolbox"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="toolbox-header">
        <h3 className="toolbox-title">Planifica tu Viaje</h3>
        <p className="toolbox-subtitle">
          Herramientas esenciales para organizar tu aventura
        </p>
      </div>

      <div className="toolbox-grid">
        {bookingUrl && (
          <motion.a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="toolbox-card toolbox-card-booking"
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="toolbox-icon">🏨</div>
            <div className="toolbox-content">
              <h4 className="toolbox-card-title">Encuentra Alojamiento</h4>
              <p className="toolbox-card-description">
                Descubre las mejores opciones de hospedaje
              </p>
            </div>
            <span className="toolbox-arrow">→</span>
          </motion.a>
        )}

        {skyscannerUrl && (
          <motion.a
            href={skyscannerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="toolbox-card toolbox-card-flights"
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="toolbox-icon">✈️</div>
            <div className="toolbox-content">
              <h4 className="toolbox-card-title">Busca Vuelos</h4>
              <p className="toolbox-card-description">
                Compara precios y encuentra las mejores ofertas
              </p>
            </div>
            <span className="toolbox-arrow">→</span>
          </motion.a>
        )}

        {coordinates && (
          <motion.div
            className="toolbox-card toolbox-card-map"
            whileHover={{ y: -4, scale: 1.02 }}
          >
            <div className="toolbox-icon">📍</div>
            <div className="toolbox-content">
              <h4 className="toolbox-card-title">Ver en el Mapa</h4>
              <p className="toolbox-card-description">
                Lat: {coordinates.lat.toFixed(4)}, Lng:{" "}
                {coordinates.lng.toFixed(4)}
              </p>
            </div>
            <a
              href={`https://www.google.com/maps?q=${coordinates.lat},${coordinates.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="toolbox-arrow"
            >
              →
            </a>
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}

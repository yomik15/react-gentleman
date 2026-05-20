import type { Action } from "../reducers/types/reducer-types"
import { styles } from "../../styles/styles"

// ─── DIAGNÓSTICO: visualiza acciones en vivo ──────────────
export function ActionLog({ log }: { log: Action[] }) {
  return (
    <div style={styles.debug}>
      <strong>📋 Acciones dispatched (últimas 5):</strong>
      {log.length === 0 && (
        <p style={{ color: "#94a3b8", fontSize: 13 }}>
          Ninguna aún — agrega productos
        </p>
      )}
      {log
        .slice(-5)
        .reverse()
        .map((entry, i) => (
          <div key={i} style={styles.logEntry}>
            <code style={styles.logType}>{entry.type}</code>
            {entry.type === "ADD" && entry.product && (
              <span style={styles.logDetail}>
                {" "}
                → {entry.product.name}
              </span>
            )}
            {entry.type === "REST" ||
              (entry.type === "REMOVE" && (
                <span style={styles.logDetail}>
                  {" "}
                  → id:{entry.id}
                </span>
              ))}
          </div>
        ))}
      <p style={styles.hint}>
        💡 <strong>Prueba de pureza del reducer:</strong>
        <br />
        cartReducer({"{items:[]}"},{" "}
        {"{type:'ADD', product:PRODUCTS[0]}"}) → siempre el
        mismo resultado
      </p>
    </div>
  )
}

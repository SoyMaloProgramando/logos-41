/*
  Muestra un dato real si existe; si es null, muestra un marcador "por confirmar".
  Así la página nunca inventa nombres, fechas ni datos institucionales.
*/
export default function Pendiente({ valor, children = 'Por confirmar', como: Etiqueta = 'span', className = '' }) {
  if (valor != null && String(valor).trim() !== '') {
    return <Etiqueta className={className}>{valor}</Etiqueta>
  }
  return (
    <Etiqueta className={`pendiente ${className}`} title="Dato por confirmar: complétalo en la carpeta src/content">
      {children}
    </Etiqueta>
  )
}

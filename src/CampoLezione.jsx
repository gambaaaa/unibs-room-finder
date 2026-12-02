export default function CampoLezione({ etichetta, valore, className = "" }) {
  return (
    <div className="lesson-field">
      <span className="lesson-label">[{etichetta}]</span>
      <span className={`lesson-value ${className}`} title={valore}>
        {valore}
      </span>
    </div>
  );
}
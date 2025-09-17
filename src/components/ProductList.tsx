"use client";

export default function ProductList({
  products,
  onToggle,
  onDelete
}: {
  products: any[],
  onToggle: (id: number) => void,
  onDelete: (id: number) => void
}) {
  if (!products.length) return <p>Keine Produkte erfasst.</p>;

  return (
    <div className="">
      {products.map(p => (
        <div className="product-col " key={p.id}>
          <div className="card">
            <div className="card-body">

              {/* Links */}
              <div>
                <h2 className={`card-title ${p.status ? "text-decoration-line-through" : ""}`}>
                  {p.title}
                </h2>
                <p className="card-text mb-0">
                  Person: {p.person || "-"} <br />
                  Datum: {p.date}
                </p>
              </div>

              {/* Rechts */}
              <div className="card-actions">
                <div className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={p.status}
                    onChange={() => onToggle(p.id)}
                  />
                  <label className="form-check-label">
                    {p.status ? "Gekauft" : "Offen"}
                  </label>
                </div>
                <button
                  className="btn-delete"
                  onClick={() => onDelete(p.id)}
                  title="Löschen">
                  ✕
                </button>
                löschen
              </div>
            </div>

          </div>
        </div>
      ))}
    </div>
  );
}

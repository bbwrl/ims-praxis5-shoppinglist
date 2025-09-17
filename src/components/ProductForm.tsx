"use client";

import { useState } from "react";

export default function ProductForm({ onAdd }: { onAdd: (p: any) => void }) {
  const [title, setTitle] = useState("");
  const [person, setPerson] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    const product = {
      id: Date.now(),
      title,
      person,
      date: new Date().toLocaleDateString(),
      status: false
    };
    onAdd(product);
    setTitle("");
    setPerson("");
  };

  return (
    <form onSubmit={handleSubmit} className="">
      <div>
        <div>
          <input className="form-control" placeholder="Produkt" value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div>
          <input className="form-control" placeholder="Person" value={person} onChange={e => setPerson(e.target.value)} />
        </div>
        <div>
          <button className="btn btn-primary" type="submit">Hinzufügen</button>
        </div>
      </div>
    </form>
  );
}

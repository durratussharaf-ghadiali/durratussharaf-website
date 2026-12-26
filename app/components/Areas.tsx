"use client";

import { useState } from "react";
import { areas, type AreaId } from "../content";
import Figure from "./Figure";

export default function Areas() {
  const [active, setActive] = useState<AreaId>("back");

  return (
    <div className="areas">
      <div className="areas-stage">
        <Figure area={active} />
      </div>
      <ul className="areas-list">
        {areas.map((area) => {
          const open = area.id === active;
          return (
            <li key={area.id} className={open ? "area area-open" : "area"}>
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`area-${area.id}`}
                  onClick={() => setActive(area.id)}
                >
                  {area.name}
                </button>
              </h3>
              <div className="area-body" id={`area-${area.id}`} inert={!open}>
                <div>
                  <ul className="area-treats">
                    {area.treats.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <p>{area.approach}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

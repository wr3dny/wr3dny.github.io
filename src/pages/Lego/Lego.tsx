import { useMemo } from "react";
import { useJson } from "../../hooks/useJson";
import type { LegoSet } from "../../types/collection";
import styles from "./Lego.module.css";

const getLabel = (item: LegoSet) =>
  `${item.series} ${item.setNumber}, ${item.year} — ${item.price} zł`;

export const Lego = () => {
  const { data, error, isLoading } = useJson<LegoSet[]>("lego.json");

  // Cheapest first.
  const sorted = useMemo(
    () => [...(data ?? [])].sort((left, right) => left.price - right.price),
    [data],
  );

  return (
    <section className={styles.page} aria-labelledby="lego-heading">
      <h1 id="lego-heading">LEGO — lista życzeń</h1>
      <p>
        Wybrane zestawy, które chcę mieć. Ceny są orientacyjne, a odnośniki
        prowadzą do zewnętrznego serwisu.
      </p>
      {isLoading && <p role="status">Ładowanie zestawów…</p>}
      {error && (
        <p role="alert">
          Nie udało się pobrać listy zestawów. Spróbuj odświeżyć stronę.
        </p>
      )}
      <div className={styles.grid}>
        {sorted.map((item) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.card}
            aria-label={`${getLabel(item)} — otwórz w nowej karcie`}
          >
            <img
              src={item.image}
              alt={item.alt}
              loading="lazy"
              decoding="async"
            />
            <span>{getLabel(item)}</span>
          </a>
        ))}
      </div>
    </section>
  );
};

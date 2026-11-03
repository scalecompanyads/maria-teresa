import { Fragment } from "react";

/** Renderiza trechos entre *asteriscos* na fonte serifada de destaque. */
export function Rich({ text }: { text: string }) {
  const parts = text.split("*");
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <em key={i} className="serif">
            {part}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** Texto puro, sem os marcadores (para metadados). */
export const plain = (text: string) => text.replaceAll("*", "");

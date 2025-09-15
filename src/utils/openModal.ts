import * as basicLightbox from "basiclightbox";
import "basiclightbox/dist/basicLightbox.min.css";
import type { Pattern } from "../types/pattern";
import css from './openModal.module.css'

interface LightboxInstance {
    element: () => HTMLElement;
    close: () => void;
    show: () => void;
}

export function openModal(p: Pattern) {
  const safeDesc = p.description ?? "Опис відсутній";
  const safeSize = p.size ?? "—";
  const safeColors = (p.colors ?? "—").toString();

  const instance = basicLightbox.create(
    `
    <div class="${css.modal}" role="dialog" aria-modal="true" aria-label="${p.title}">
    <button class="${css.close}" aria-label="Закрити модалку">✕</button>
      <div class="${css.header}">
        <h2 class="${css.title}">${p.title}</h2>
      </div>

      <div class="${css.body}">
        <img class="${css.imgModal}" src="${p.full}" alt="${p.title}" />
        <div class="${css.textWrapper}">
          <p><strong>Опис:</strong> ${safeDesc}</p>
          <p><strong>Розмір вишивки:</strong> ${safeSize}</p>
          <p><strong>Кількість кольорів:</strong> ${safeColors}</p>
        </div>
      </div>

      
    </div>
    `,
    {
        
      onShow: (inst: LightboxInstance) => {
        document.body.classList.add("no-scroll");

        // закриття по кнопці
        const btn = inst.element().querySelector(`.${css.close}`) as HTMLButtonElement | null;
        btn?.addEventListener("click", () => inst.close());

        // закриття по Escape
        const onKey = (e: KeyboardEvent) => {if(e.key === "Escape") inst.close()};
        document.addEventListener("keydown", onKey);

        // прибираємо слухач при закритті
        inst.element().addEventListener("basiclightbox:close", () => {
          document.removeEventListener("keydown", onKey);
        });

        // закриття по бекдропу
        inst.element().addEventListener("click", (e: MouseEvent) => {
          if (e.target === inst.element()) inst.close();
        });
      },
      onClose: () => { document.body.classList.remove("no-scroll"); },
    }
  );

  instance.show();
}
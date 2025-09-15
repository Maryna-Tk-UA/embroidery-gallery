import type { Pattern } from "../../types/pattern"
import { openModal } from "../../utils/openModal";
import css from './GalleryItem.module.css'


interface GalleryItemProps {
  pattern: Pattern;
}

function GalleryItem({pattern}: GalleryItemProps) {

  
  return (
    <li className={css.item}
    ><button
       type="button"
       className={css.cardBtn}
       onClick={() => openModal(pattern)}
       aria-label={`Відкрити ${pattern.title}`}>
        <img 
          src={pattern.preview}  
          alt={pattern.title}
          className={css.imgItem}/>
        <h3 className={css.title}>{pattern.title}</h3>
        </button>
    </li>
  )
}

export default GalleryItem





















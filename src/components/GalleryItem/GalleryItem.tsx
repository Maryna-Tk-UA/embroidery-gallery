import type { Pattern } from "../../types/pattern"
import css from './GalleryItem.module.css'


interface GalleryItemProps {
  pattern: Pattern;
}

function GalleryItem({pattern}: GalleryItemProps) {

  
  return (
    <li className={css.item}
    >
        <img 
          src={pattern.preview}  
          alt={pattern.title}
          className={css.imgItem}/>
        <h3 className={css.title}>{pattern.title}</h3>
    </li>
  )
}

export default GalleryItem





















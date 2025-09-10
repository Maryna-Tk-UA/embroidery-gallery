import type { Pattern } from "../../types/pattern"
import css from './GalleryItem.module.css'

interface GalleryItemProps {
    pattern: Pattern;
    onClick: (pattern: Pattern) => void;
}

export default function GalleryItem({ pattern, onClick }: GalleryItemProps) {
  return (
    <li className={css.item}
    onClick={() => onClick(pattern)}>
        <img 
          src={pattern.preview}  
          alt={pattern.title}
          className={css.imgItem}/>
        <p>{pattern.title}</p>
    </li>
  )
}


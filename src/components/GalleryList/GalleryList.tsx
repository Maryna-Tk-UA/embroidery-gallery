import type { Pattern } from "../../types/pattern"
import css from './GalleryList.module.css'
import GalleryItem from "../GalleryItem/GalleryItem";


interface GalleryListProps {
  activeCat: string;
  patterns: Pattern[];
}

function GalleryList({ activeCat, patterns }: GalleryListProps) {
  const filtered = 
      activeCat === "all" 
          ? patterns
          : patterns.filter(pattern => pattern.category === activeCat)
 
  return (
    <ul className={css.list}>
      {filtered.map(el => (
        <GalleryItem key={el.id} pattern={el}/>
      ))}
    </ul>
  )
}

export default GalleryList




















// import { useMemo, useState } from 'react';
// import css from './GalleryList.module.css'
// import type { Pattern } from '../../types/pattern';
// import GalleryItem from '../GalleryItem/GalleryItem';
// import ReactPaginate from 'react-paginate';
// import Modal from '../Modal/Modal';

// const ITEM_PER_PAGE = 8;
// const ALL = "Всі дізайни";

// type GalleryListProps = {
//   patterns: Pattern[];
//   activeCat: string;     // прийде від App
// }

// export default function GalleryList({ patterns, activeCat }: GalleryListProps) {
//   const [page, setPage] = useState<number>(0);
//   const [selected, setSelected] = useState<Pattern | null>(null);

// //  Фільтрую за активною катигорією
// const filtered = useMemo(() => {
//   if(activeCat === ALL) return patterns;
//   return patterns.filter(pattern => pattern.category === activeCat)
// }, [activeCat, patterns])

//   // Місцева пагінація
// const pageCount = Math.ceil(filtered.length / ITEM_PER_PAGE);
// const start = page * ITEM_PER_PAGE;
// const currentItems = filtered.slice(start, start + ITEM_PER_PAGE);


//   return (
//     <>
//     <ul className={css.list}>
//       {currentItems.map((item) => (
//         <GalleryItem key={item.id} pattern={item} onClick={setSelected}/>
//       ))}
//     </ul>

//     <ReactPaginate
//         breakLabel="..."
//         nextLabel=">"
//         previousLabel="<"
//         pageCount={pageCount}
//         onPageChange={(e) => setPage(e.selected)}
//         containerClassName={css.pagination}
//         activeClassName={css.active}
//       />

//       {selected && (
//         <Modal onClose={() => setSelected(null)}>
//           <img src={selected.full} alt={selected.title} style={{ maxWidth: "100%" }} />
//           <div className={css.textWrapper}>
//             <h4>{selected.title}</h4>
//             <p>{selected.description}</p>
//             <p>Розмір: {selected.size}</p>
//             <p>Кількість кольорів: {selected.colors}</p>
//           </div>
//         </Modal>
//       )}
//     </>
//   )
// }


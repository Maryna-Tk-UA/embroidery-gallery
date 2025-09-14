import { useState } from 'react';
import css from './GalleryList.module.css'
import type { Pattern } from '../../types/pattern';
import patterns from '../../assets/data/patterns.json'
import GalleryItem from '../GalleryItem/GalleryItem';
import ReactPaginate from 'react-paginate';
import Modal from '../Modal/Modal';

const ITEM_PER_PAGE = 8;

export default function GalleryList() {
  const [page, setPage] = useState<number>(0);
  const [selected, setSelected] = useState<Pattern | null>(null)


  // Місцева пагінація
  const start = (page) * ITEM_PER_PAGE;
  const currentItems = (patterns as Pattern[]).slice(start, start + ITEM_PER_PAGE)
  // patterns as Pattern[] - типізація
  // .slice(start, start + ITEM_PER_PAGE) - від першого до останнього + перший не включно
  const pageCount = Math.ceil(patterns.length / ITEM_PER_PAGE);


  return (
    <>
    <ul className={css.list}>
      {currentItems.map((item) => (
        <GalleryItem key={item.id} pattern={item} onClick={setSelected}/>
      ))}
    </ul>

    <ReactPaginate
        breakLabel="..."
        nextLabel=">"
        previousLabel="<"
        pageCount={pageCount}
        onPageChange={(e) => setPage(e.selected)}
        containerClassName={css.pagination}
        activeClassName={css.active}
      />

      {selected && (
        <Modal onClose={() => setSelected(null)}>
          <img src={selected.full} alt={selected.title} style={{ maxWidth: "100%" }} />
          <div className={css.textWrapper}>
            <h4>{selected.title}</h4>
            <p>{selected.description}</p>
            <p>Розмір: {selected.size}</p>
            <p>Кількість кольорів: {selected.colors}</p>
          </div>
        </Modal>
      )}
    </>
  )
}


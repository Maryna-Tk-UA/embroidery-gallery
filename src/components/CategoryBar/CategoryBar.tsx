import clsx from "clsx";
import type { Pattern } from "../../types/pattern"
import css from './CategoryBar.module.css'

interface CategoryBarProps {
  elements: Pattern[];
  active: string;
  onChange: (element: string) => void;
}

function CategoryBar({ elements, active, onChange }: CategoryBarProps) {
 const filterCategory = elements
   .map(el => el.category)
  //  Залишаю у масиві тільки ті елементи, які трапляються вперше
   .filter((cat, i, arr) => arr.indexOf(cat) === i)
  
  return (
    <div className={css.categoryBar}>
      <button 
        className={clsx(css.categoryBtn, active === 'Всі дизайни' && css.isActive)}
        onClick={() => onChange('Всі дизайни')}>
          Всі дизайни
        </button>
      {filterCategory.map(cat => (
        <button 
           className={clsx(css.categoryBar, active === cat && css.isActive)}
           key={cat}
           onClick={() => onChange(cat)}>
             {cat}
           </button>
      ))}
    </div>
  )
}

export default CategoryBar


















// import clsx from 'clsx';
// import css from './CategoryBar.module.css'

// interface CategoryBarProps {
//     categories: string[];
//     active: string;
//     onChange: (category: string) => void;
// }

// export default function CategoryBar(
//     { categories = [], active, onChange }: CategoryBarProps
// ) {
//    if(!categories.length) return null;

//   return (
//     <div className={css.categoryBar}>
//         {categories.map(cat=>(
//             <button 
//               key={cat}
//               className={clsx(css.categoryBtn, active === cat && css.isActive)} 
//               onClick={() => onChange(cat)}
//               >
//                 {cat}
//             </button>
//         ))}
//     </div>
//   )
// }


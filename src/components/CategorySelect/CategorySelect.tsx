import Select from "react-select";
import type { Pattern } from "../../types/pattern";
import css from './CategorySelected.module.css'

interface CategorySelectProps {
  elements: Pattern[];
  value: string;
  onChange: (element: string) => void;
}

function CategorySelect({ elements, value, onChange }: CategorySelectProps) {

  const uniqCat = elements
    .map((el) => el.category)
    .filter((cat, i, arr) => arr.indexOf(cat) === i);

  const options = [{ value: "all", label: "Всі дизайни" }]  
    .concat(uniqCat.map(c => ({ value: c, label: c })))

  return (<div className={css.selectWrap}>
    <Select
      options={options}
      value={options.find(o => o.value === value)}
      onChange={(opt) => onChange((opt as {value: string}).value)}
      menuPortalTarget={document.body} // щоб меню не “обрізалось”
      styles={{
        menuPortal: (base) => ({ ...base, zIndex: 9999 }),
       control: (base, state) => ({
      ...base,
      borderRadius: 10,
      backgroundColor: "transparent",
      borderColor: state.isFocused ? "#aaa" : "#ccc", 
      boxShadow: state.isFocused ? "0 0 0 1px #aaa" : "none", 
      "&:hover": {borderColor: "#aaa",},
      
    }),
        menu: (base) => ({ ...base, 
                         borderRadius: 12,
                         boxShadow: "0 8px 16px rgba(0,0,0,0.15)",
                         "&:hover": {borderColor: "#aaa",}
                        
                         }),
        option: (base, state) => ({
      ...base,
      backgroundColor: state.isFocused
        ? "#ececec"     // сірий фон при наведенні
        : state.isSelected
        ? "#dbdbdb"     // темніший сірий, якщо вибраний
        : "#f9f5f5",
      color: "#000",
      cursor: "pointer",
    }),                
      }}
      placeholder="Категорія…"
      isSearchable={false}
    />
    </div>
  )
}

export default CategorySelect










//* Класичний селект 

// import type { Pattern } from "../../types/pattern";
// import css from './CategorySelected.module.css'

// interface CategorySelectProps {
//   elements: Pattern[];
//   value: string;
//   onChange: (element: string) => void;
// }

// function CategorySelect({ elements, value, onChange }: CategorySelectProps) {
//   const filterCategory = elements
//     .map((el) => el.category)
//     //  Залишаю у масиві тільки ті елементи, які трапляються вперше
//     .filter((cat, i, arr) => arr.indexOf(cat) === i);

//   return (
//   <label className={css.labelCategory}>
//     Категорія:   
//   <select
//     className={css.selectCategory}
//     value={value}   // керуємося станом зверху
//     onChange={e => onChange(e.target.value)} // піднімаємо вібир вгору
//     >  
//     <option value="all">Всі дизайни</option>
//     {filterCategory.map(cat=> (
//         <option key={cat} value={cat}>{cat}</option>
//     ))}
//   </select>
//   </label>);
// }

// export default CategorySelect;

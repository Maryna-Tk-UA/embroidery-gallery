import { useState } from "react";
import patterns from "../../assets/data/patterns.json"
import type { Pattern } from "../../types/pattern"
import CategorySelect from "../CategorySelect/CategorySelect";
import GalleryList from "../GalleryList/GalleryList";
import css from './App.module.css'

function App() {
  const [activeCat, setActiveCat] = useState<string>("all")

  const elementsForGallery = patterns as Pattern[];

 
  return (
    <div className={css.app}>
      <CategorySelect 
        elements={elementsForGallery} 
        value={activeCat} 
        onChange={setActiveCat}/>
      <GalleryList activeCat={activeCat} patterns={elementsForGallery}/>  
    </div>
  )
}

export default App;





















function Modal() {
  return (
    <div>Modal</div>
  )
}

export default Modal






















// import type React from "react";
// import { useEffect } from "react";
// import { createPortal } from "react-dom";
// import css from './Modal.module.css'


// interface ModalProps {
//     onClose: () => void;
//     children: React.ReactNode;
// }

// export default function Modal({ onClose, children }: ModalProps) {
//     // Закриття по Esc
//     useEffect(() => {
//         const handleEsc = (e: KeyboardEvent) => {
//             if (e.key === "Escape") onClose();
//         };
//         document.addEventListener("keydown", handleEsc);
//         return document.removeEventListener("keydown", handleEsc)
//     }, [onClose]);

//   return createPortal (
//     <div 
//       className={css.backdrop}
//       onClick={onClose}>
//         <div 
//           className={css.modal}
//           onClick={(e) => e.stopPropagation()}>
//             <button
//               className={css.modalClose}
//               onClick={onClose}>
//                 ✖
//             </button>
//             {children}
//         </div>
//     </div>,
//     document.body
//   )
// }




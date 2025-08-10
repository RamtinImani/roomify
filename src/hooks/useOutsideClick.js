import { useEffect } from "react";
//! outside click custom hook
export default function useOutsideClick(optionsRef, exceptionId, cb) {
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        optionsRef.current &&
        !optionsRef.current.contains(event.target) &&
        event.target.id !== exceptionId
      ) {
        cb();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [optionsRef, exceptionId, cb]);
}

import React, { useEffect } from "react";
import { FiX } from "react-icons/fi";

// =============================================================================
// MODAL HELPER — Usage Notes
// =============================================================================
//
// This is a reusable <Modal /> shell. Wrap any content inside it.
//
// BASIC USAGE:
//   <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="My Modal">
//     <p>Your content here</p>
//   </Modal>
//
// PROPS:
//   isOpen      boolean               — controls visibility
//   onClose     () => void            — called on backdrop click or X button
//   title?      string                — optional header title
//   size?       "sm"|"md"|"lg"|"xl"  — modal width (default: "md")
//   hideHeader? boolean               — hides the title/close bar entirely
//   className?  string                — extra classes on the panel
//
// SIZES:
//   sm  → max-w-sm   (~384px)
//   md  → max-w-lg   (~512px)  ← default
//   lg  → max-w-2xl  (~672px)
//   xl  → max-w-4xl  (~896px)
//
// CLOSING BEHAVIOUR:
//   - Clicking the backdrop calls onClose
//   - Pressing Escape calls onClose
//   - Clicking the X button calls onClose
//   The parent controls `isOpen`; the modal never closes itself.
//
// EXAMPLE WITH STATE:
//   const [open, setOpen] = useState(false);
//   <button onClick={() => setOpen(true)}>Open</button>
//   <Modal isOpen={open} onClose={() => setOpen(false)} title="Hello">
//     ...
//   </Modal>
//
// =============================================================================

const SIZES = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
  hideHeader = false,
  className = "",
}) => {
  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  // Lock body scroll while open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Panel — stop propagation so clicks inside don't close */}
      <div
        className={`relative w-full ${SIZES[size] ?? SIZES.md} bg-white rounded-2xl shadow-2xl
          flex flex-col max-h-[90vh] ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        {!hideHeader && (
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 shrink-0">
            {title ? (
              <h2 className="text-sm font-bold text-slate-800">{title}</h2>
            ) : (
              <span />
            )}
            <button
              onClick={onClose}
              className="size-7 rounded-lg flex items-center justify-center text-slate-400
                hover:text-slate-600 hover:bg-slate-100 transition-all duration-150"
              aria-label="Close modal"
            >
              <FiX size={15} />
            </button>
          </div>
        )}

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
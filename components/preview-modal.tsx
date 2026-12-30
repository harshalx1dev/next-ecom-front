"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import usePreviewModal from "@/hooks/use-preview-modal";
import { Modal } from "./ui/modal";
import { Gallery } from "./gallery";
import { Info } from "./info";

export const PreviewModal = () => {
  const { isOpen, onClose, data: product } = usePreviewModal();
  const pathname = usePathname();

  // A link inside the preview navigates underneath it, so close on any route change.
  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  if (!product) return null;

  return (
    <Modal open={isOpen} onClose={onClose} label={`Quick view: ${product.name}`}>
      <div className="grid w-full grid-cols-1 items-start gap-x-8 gap-y-8 sm:grid-cols-12">
        <div className="sm:col-span-5">
          <Gallery images={product.images} name={product.name} glow={product.color?.value} sizes="(min-width: 640px) 380px, 90vw" />
        </div>
        <div className="sm:col-span-7">
          <Info key={product.id} product={product} variant="modal" />
        </div>
      </div>
    </Modal>
  )
}

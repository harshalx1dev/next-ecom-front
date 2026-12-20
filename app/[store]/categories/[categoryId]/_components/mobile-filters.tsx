"use client";

import { CustomButton } from "@/components/ui/custom-button";
import { IconButton } from "@/components/ui/icon-button";
import { Color, Size } from "@/types";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import { Filter } from "./filter";

interface MobileFiltersProps {
  colors: Color[];
  sizes: Size[];
}

export const MobileFilters = ({ colors, sizes }: MobileFiltersProps) => {
  const [open, setOpen] = useState(false);
  const onOpen = () => setOpen(true);
  const onClose = () => setOpen(false);

  return (
    <>
      <CustomButton onClick={onOpen} variant="secondary" size="sm" className="lg:hidden">
        <SlidersHorizontal aria-hidden="true" size={18} strokeWidth={1.8} />
        Filters
      </CustomButton>
      <Dialog className="relative z-50 lg:hidden" as="div" open={open} onClose={onClose}>
        <div className="fixed inset-0 bg-black/60" aria-hidden="true" />

        <div className="fixed inset-0 z-50 flex">
          <DialogPanel className="relative ml-auto flex h-full w-full max-w-sm flex-col overflow-y-auto border-l border-line bg-surface pb-6 shadow-[var(--lift)]">
            <div className="flex items-center justify-between px-5 py-4">
              <DialogTitle className="font-display text-2xl font-bold tracking-[-0.03em] text-ink">Filters</DialogTitle>
              <IconButton label="Close filters" icon={<X aria-hidden="true" size={18} />} onClick={onClose} />
            </div>

            <div className="p-5">
              <Filter valueKey="sizeId" name="Sizes" data={sizes} />
              <Filter valueKey="colorId" name="Colours" data={colors} />
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  )
}

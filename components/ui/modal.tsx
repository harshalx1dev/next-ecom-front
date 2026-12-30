"use client";

import { Dialog, DialogPanel, Transition, TransitionChild } from "@headlessui/react";
import { Fragment } from "react";
import { IconButton } from "./icon-button";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  /** Accessible name of the dialog. */
  label: string;
  children: React.ReactNode;
}

export const Modal = ({ open, onClose, label, children }: ModalProps) => {

  return (
    <Transition show={open} appear as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose} aria-label={label}>
        <TransitionChild as={Fragment} enter="ease-out-expo duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-out-expo duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
          <div className="fixed inset-0 bg-black/60" aria-hidden="true" />
        </TransitionChild>
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <TransitionChild as={Fragment} enter="ease-out-expo duration-500" enterFrom="opacity-0 translate-y-4 scale-[0.98]" enterTo="opacity-100 translate-y-0 scale-100" leave="ease-out-expo duration-200" leaveFrom="opacity-100 scale-100" leaveTo="opacity-0 scale-[0.98]">
              <DialogPanel className="w-full max-w-4xl overflow-hidden rounded-stage border border-line text-left align-middle">
                <div className="relative flex w-full items-center overflow-hidden bg-surface px-5 pb-8 pt-16 shadow-[var(--lift)] sm:px-8 sm:pt-10 md:p-10">
                  <div className="absolute right-4 top-4">
                    <IconButton label="Close preview" icon={<X aria-hidden="true" size={18} />} onClick={onClose} />
                  </div>
                  {children}
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}

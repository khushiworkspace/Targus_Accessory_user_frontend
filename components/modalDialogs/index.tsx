'use client'

import { useContext } from 'react'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { getTranslation } from "../../utils";
import { quizText } from "../../TotalStrings";
import { TranslationContext } from "../TranslationProvider/TranslationProvider";

export default function SearchInfoModalDialogs({ open, setOpen }: { open: boolean, setOpen: (open: boolean) => void }) {
  const { translations } = useContext(TranslationContext);

  return (
    <Dialog open={open} onClose={setOpen} className="relative z-50">
      <div className="fixed inset-0 bg-black bg-opacity-30" aria-hidden="true" />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <DialogPanel className="w-full max-w-4xl rounded-xl bg-white shadow-lg transition-all">
          <div className="p-6 sm:p-8">
            <DialogTitle className="text-2xl font-bold text-gray-800 mb-4">
              {getTranslation(quizText.promptContent1, translations)}
            </DialogTitle>

            <div className="space-y-4 text-gray-700 text-base leading-relaxed">
              <p>{getTranslation(quizText.promptContent2, translations)}</p>
              <p>{getTranslation(quizText.promptContent4, translations)}</p>
              <p>{getTranslation(quizText.promptContent2, translations)}</p>

              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>
                  Product Name: <span className="text-green-600 font-semibold">[HP Elitebook G8]</span> or Model Number: <span className="text-green-600 font-semibold">[389J8PA]</span>#ABG
                </li>
                <li>
                  Lenovo ThinkPad <span className="text-green-600 font-semibold">[X1 Yoga]</span> 6th Gen or Type: <span className="text-green-600 font-semibold">[20XY]</span> or MTM: <span className="text-green-600 font-semibold">[20XY]</span>000QAU
                </li>
                <li>
                  Dell Latitude <span className="text-green-600 font-semibold">[7430]</span> 2-in-1 (not Service Tag GG2FT2)
                </li>
                <li>
                  MacBook Pro <span className="text-green-600 font-semibold">[16-inch], [2021], [MK183]xx</span>/A
                </li>
                <li>
                  Acer TravelMate TM <span className="text-green-600 font-semibold">[XS14]-51T-59GH</span> (not MODEL NO. N17W3)
                </li>
              </ul>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
              >
                Close
              </button>
            </div>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  )
}

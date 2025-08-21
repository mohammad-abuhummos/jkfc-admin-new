"use client";

import { Bars3Icon } from "@heroicons/react/24/outline";
import { useUi } from "./UiContext";
import { useI18n } from "./I18nContext";

export function ClientButtons() {
  const { toggleMobileSidebar } = useUi();
  const { lang, toggleLang, t } = useI18n();
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={toggleMobileSidebar}
        className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50"
        aria-label="Toggle sidebar"
      >
        <Bars3Icon className="h-5 w-5 text-gray-600" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={toggleLang}
        className="inline-flex h-10 items-center justify-center rounded-lg border border-gray-200 px-2 text-sm hover:bg-gray-50"
        aria-label="Toggle language"
        title="Toggle language"
      >
        {lang === "ar" ? "AR" : "EN"}
      </button>
      <div className="hidden lg:block text-sm font-medium text-gray-800">{t.adminPanel}</div>
    </div>
  );
}

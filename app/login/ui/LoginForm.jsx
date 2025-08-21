"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";
import { login } from "../actions";
import { useI18n } from "../../ui/I18nContext";

function SubmitButton() {
  const { pending } = useFormStatus();
  const { t } = useI18n();
  return (
    <button
      type="submit"
      className="w-full h-11 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 disabled:opacity-60 disabled:cursor-not-allowed"
      disabled={pending}
    >
      {pending ? t.signingIn : t.signIn}
    </button>
  );
}

export default function LoginForm() {
  const router = useRouter();
  const { t } = useI18n();
  const [state, action] = useFormState(
    async (prev, formData) => {
      const result = await login(prev, formData);
      if (result?.ok) {
        router.push("/dashboard");
      }
      return result;
    },
    { ok: true }
  );

  return (
    <form action={action} className="space-y-4">
      <div className="space-y-1">
        <label className="text-sm font-medium text-gray-700">{t.username}</label>
        <input
          name="username"
          required
          className="w-full h-11 rounded-lg border border-gray-200 px-3 outline-none focus:ring-2 focus:ring-emerald-500 text-black"
          placeholder={t.enterUsername}
        />
      </div>
      <div className="space-y-1">
        <label className="text-sm font-medium text-gray-700">{t.password}</label>
        <input
          name="password"
          type="password"
          required
          className="w-full h-11 rounded-lg border border-gray-200 px-3 outline-none focus:ring-2 focus:ring-emerald-500 text-black"
          placeholder={t.enterPassword}
        />
      </div>

      {state?.ok === false && (
        <div className="text-sm text-red-600">
          {state.message ?? "Login failed"}
        </div>
      )}

      <SubmitButton />
    </form>
  );
}

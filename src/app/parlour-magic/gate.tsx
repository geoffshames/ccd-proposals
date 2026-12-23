"use client";

import { useActionState } from "react";
import s from "./pm.module.css";
import { unlock } from "./actions";

export default function Gate() {
  const [state, action, pending] = useActionState(unlock, { error: false });
  return (
    <main className={`${s.page} ${s.gate}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control" />
      <div>
        <h1>Parlour Magic</h1>
        <p>Social media audit and proposal. Enter the password from our email.</p>
        <form action={action}>
          <label htmlFor="pw" className={s.mono}>
            Password
          </label>
          <div>
            <input id="pw" name="password" type="password" autoComplete="off" autoFocus required aria-invalid={state.error} aria-describedby="pw-msg" />
            <button type="submit" disabled={pending}>
              {pending ? "Opening" : "Open"}
            </button>
          </div>
          <p id="pw-msg" role="status">
            {state.error ? "That password didn't match. Try again, or email hello@crowdcontroldigital.com." : ""}
          </p>
        </form>
      </div>
      <span className={s.mono}>Confidential</span>
    </main>
  );
}

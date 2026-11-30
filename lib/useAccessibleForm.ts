"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";

type ValidatableControl = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

function getOrCreateLiveAnnouncer(): HTMLDivElement {
  const existing = document.getElementById("unboxed-form-announcer");
  if (existing instanceof HTMLDivElement) return existing;

  const announcer = document.createElement("div");
  announcer.id = "unboxed-form-announcer";
  announcer.setAttribute("aria-live", "polite");
  announcer.classList.add("visually-hidden");
  document.body.append(announcer);
  return announcer;
}

function linkError(el: ValidatableControl, shown: boolean) {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute("aria-describedby") || "")
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
  else el.removeAttribute("aria-describedby");
}

function spokenText(node: HTMLElement): string {
  const copy = node.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
    n.replaceWith(`${n.getAttribute("aria-label")}: `);
  });
  return (copy.textContent || "").replace(/\s+/g, " ").trim();
}

/**
 * Synchronizes :user-invalid with aria-invalid, dynamic aria-describedby,
 * and a single polite live-region announcer after interaction.
 */
export function useAccessibleForm(formRef: RefObject<HTMLFormElement | null>) {
  const dirtyState = useRef(new WeakMap<ValidatableControl, { hasInteracted: boolean; hasBlurred: boolean }>());
  const flagged = useRef(new WeakSet<ValidatableControl>());
  const announced = useRef(new WeakSet<ValidatableControl>());
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const announcedFieldRef = useRef<ValidatableControl | null>(null);

  const announceError = useCallback((el: ValidatableControl) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const errorEl = document.getElementById(errorId);
    if (!errorEl) return;

    const announcer = getOrCreateLiveAnnouncer();
    const labelEl = el.labels?.[0];
    const label = labelEl ? `${spokenText(labelEl)}: ` : "";

    clearTimeout(timerRef.current);
    announcer.textContent = "";
    announcedFieldRef.current = el;
    timerRef.current = setTimeout(() => {
      announcer.textContent = label + spokenText(errorEl);
    }, 500);
  }, []);

  const syncControl = useCallback(
    (el: ValidatableControl, announce = false, forceCheck = false) => {
      if (el instanceof HTMLInputElement && (el.type === "radio" || el.type === "checkbox" || el.type === "range")) {
        return;
      }

      const supportsUserInvalid = typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");
      let invalid = false;

      if (supportsUserInvalid && !forceCheck) {
        invalid = el.matches(":user-invalid");
      } else if (forceCheck || dirtyState.current.get(el)?.hasBlurred) {
        invalid = !el.validity.valid;
        el.classList.toggle("user-invalid-fallback", invalid);
      }

      if (invalid) {
        if (announce && !announced.current.has(el)) {
          announceError(el);
          announced.current.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.current.add(el);
      } else if (flagged.current.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        el.classList.remove("user-invalid-fallback");
        linkError(el, false);
        flagged.current.delete(el);
        announced.current.delete(el);

        if (announcedFieldRef.current === el) {
          clearTimeout(timerRef.current);
          const announcer = document.getElementById("unboxed-form-announcer");
          if (announcer) announcer.textContent = "";
        }
      }
    },
    [announceError]
  );

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const controls = Array.from(form.elements).filter(
      (el): el is ValidatableControl =>
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        el instanceof HTMLSelectElement
    );
    controls.forEach((el) => syncControl(el));

    const onInput = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement)) {
        return;
      }
      const state = dirtyState.current.get(target) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyState.current.set(target, state);
      if (target.hasAttribute("aria-invalid")) {
        syncControl(target, false, flagged.current.has(target));
      }
    };

    const onBlur = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement)) {
        return;
      }
      const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
      const state = dirtyState.current.get(target) || { hasInteracted: false, hasBlurred: false };
      state.hasBlurred = true;
      dirtyState.current.set(target, state);
      if (state.hasInteracted || target.value.length > 0) {
        syncControl(target, true, !supportsUserInvalid);
      }
    };

    const onReset = () => {
      setTimeout(() => {
        Array.from(form.elements).forEach((el) => {
          if (
            el instanceof HTMLInputElement ||
            el instanceof HTMLTextAreaElement ||
            el instanceof HTMLSelectElement
          ) {
            dirtyState.current.delete(el);
            flagged.current.delete(el);
            announced.current.delete(el);
            el.classList.remove("user-invalid-fallback");
            el.setAttribute("aria-invalid", "false");
            linkError(el, false);
          }
        });
      });
    };

    form.addEventListener("input", onInput, true);
    form.addEventListener("blur", onBlur, true);
    form.addEventListener("reset", onReset, true);

    return () => {
      form.removeEventListener("input", onInput, true);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("reset", onReset, true);
    };
  }, [formRef, syncControl]);

  const validateForm = useCallback(() => {
    const form = formRef.current;
    if (!form) return false;

    const controls = Array.from(form.elements).filter(
      (el): el is ValidatableControl =>
        (el instanceof HTMLInputElement && el.type !== "radio" && el.type !== "checkbox") ||
        el instanceof HTMLTextAreaElement ||
        el instanceof HTMLSelectElement
    );

    let firstInvalid: ValidatableControl | null = null;

    controls.forEach((el) => {
      dirtyState.current.set(el, { hasInteracted: true, hasBlurred: true });
      if (!el.checkValidity()) {
        if (!firstInvalid) firstInvalid = el;
        syncControl(el, el === firstInvalid, true);
      } else {
        syncControl(el, false, true);
      }
    });

    if (firstInvalid) {
      (firstInvalid as ValidatableControl).focus();
      return false;
    }

    return true;
  }, [formRef, syncControl]);

  return { validateForm };
}

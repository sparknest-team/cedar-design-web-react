"use client";
import { IconMessage } from "@cedar-design/icons-react/icon-message";
import { IconPhone } from "@cedar-design/icons-react/icon-phone";
import { useRef, useState } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { notifyService } from "../_utils/notify-service";
import { Button } from "../button";
import { useI18n } from "../locale/runtime";
import { peopleSelectDefault } from "../locale/defaults/people-select";
import type { PeopleSelectOption, PeopleSelectProps } from "./props";

type PersonProps = Pick<PeopleSelectProps, "showAvatar" | "showPhone" | "showChat" | "call" | "chat" | "onActionError" | "renderActions" | "disabled">;
export function Person({ person, showAvatar, showPhone, showChat, call, chat, disabled, renderActions, onActionError }: PersonProps & { person: PeopleSelectOption }) {
  const { t } = useI18n(peopleSelectDefault);
  const active = useRef(new Set<string>());
  const [pending, setPending] = useState<ReadonlySet<string>>(() => new Set());
  const errorHandler = useRef(onActionError);
  useLayoutEffect(() => {
    errorHandler.current = onActionError;
    return () => { errorHandler.current = undefined; };
  }, [onActionError]);
  const blocked = !!(disabled || person.disabled || !person.value);
  const custom = renderActions?.({ person, disabled: blocked });
  async function run(name: "call" | "chat", owner: Document) {
    const action = name === "call" ? call : chat;
    if (!action || blocked || active.current.has(name)) return;
    active.current.add(name);
    setPending(new Set(active.current));
    try { await action(person); }
    catch (error) { notifyService(owner, errorHandler.current, error, name); }
    finally { active.current.delete(name); setPending(new Set(active.current)); }
  }
  return <span className="c-people-select-person">
    {showAvatar && person.avatar && <img key={person.avatar} src={person.avatar} alt="" className="c-people-select-person__avatar"
      onError={e => { e.currentTarget.hidden = true; }} />}
    <span className="c-people-select-person__name">{person.label}</span>
    {(custom != null || showPhone || showChat) && <span className="c-people-select-person__actions"
      onClick={e => e.stopPropagation()} onPointerDown={e => e.stopPropagation()}>
      {custom ?? (["call", "chat"] as const).map(name => (name === "call" ? showPhone : showChat) &&
        <Button key={name} size="xs" variant="text" disabled={blocked || !(name === "call" ? call : chat)}
          loading={pending.has(name)} aria-label={t("peopleSelect." + name)} onClick={event => void run(name,event.currentTarget.ownerDocument)}>
          {name === "call" ? <IconPhone /> : <IconMessage />}
        </Button>)}
    </span>}
  </span>;
}

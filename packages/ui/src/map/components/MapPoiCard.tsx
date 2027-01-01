import { useRef, useState } from "react";
import { IconEdit } from "@cedar-design/icons-react";
import { Loading } from "../../loading";
import { Popconfirm } from "../../popconfirm";
import { Textarea } from "../../textarea";
import type { MapProps } from "../types";

export interface MapPoiCardProps {
  n: (suffix?: string) => string;
  classes: (...items: Array<string | false | null | undefined | [unknown, string]>) => string;
  hasSelection: boolean;
  isGeocoding: boolean;
  showName: boolean;
  poiName: string;
  poiAddress: string;
  displayAddress: string;
  canEditAddress: boolean;
  editLabel: string;
  popupContainer?: MapProps["popupContainer"];
  onCommitAddress: (address: string) => void;
}

export function MapPoiCard({
  n,
  classes,
  hasSelection,
  isGeocoding,
  showName,
  poiName,
  poiAddress,
  displayAddress,
  canEditAddress,
  editLabel,
  popupContainer,
  onCommitAddress,
}: MapPoiCardProps) {
  const [editOpen, setEditOpen] = useState(false);
  const [editSessionKey, setEditSessionKey] = useState(0);
  const editingAddressRef = useRef("");

  return (
    <div className={classes(n("poi"), [!hasSelection && !isGeocoding, n("poi--empty")])}>
      {isGeocoding ? (
        <Loading loading />
      ) : (
        <>
          {showName && poiName ? <div className={n("poi-name")}>{poiName}</div> : null}
          {displayAddress || canEditAddress ? (
            <div className={n("poi-address")}>
              {displayAddress ? <span>{displayAddress}</span> : null}
              {canEditAddress ? (
                <Popconfirm
                  open={editOpen}
                  popupContainer={popupContainer}
                  onOpenChange={nextOpen => {
                    if (nextOpen) {
                      editingAddressRef.current = poiAddress;
                      setEditSessionKey(key => key + 1);
                    }
                    setEditOpen(nextOpen);
                  }}
                  onConfirm={() => {
                    onCommitAddress(editingAddressRef.current.trim());
                    setEditOpen(false);
                  }}
                  icon={null}
                  content={
                    <Textarea
                      key={editSessionKey}
                      className={n("address-editor")}
                      defaultValue={poiAddress}
                      autoSize={{ minRows: 2, maxRows: 4 }}
                      onChange={val => {
                        editingAddressRef.current = val ?? "";
                      }}
                    />
                  }
                >
                  <button type="button" className={n("poi-edit-button")} aria-label={editLabel}>
                    <IconEdit aria-hidden="true" />
                  </button>
                </Popconfirm>
              ) : null}
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

import { useState } from "react";

type RejectedItem = { file: File; reason: string };

export default function InvoiceIntake() {
  const [unavailable, setUnavailable] = useState(false);
  const [reviewed, setReviewed] = useState<string[]>([]);
  const [rejected, setRejected] = useState<RejectedItem[]>([]);

  return (
    <CSpace direction="column" size={12}>
      <h4 style={{ margin: 0 }}>Expense attachments</h4>
      <p style={{ margin: 0 }}>Choose or drop PDF invoices.</p>
      <CCheckbox checked={unavailable} onValueChange={(next) => setUnavailable(next === true)}>
        Simulate unavailable approval
      </CCheckbox>
      <CUpload
        aria-label="PDF invoices"
        accept=".pdf"
        multiple
        draggable
        autoUpload={false}
        resolveType="file"
        beforeAdd={async (files) => {
          setReviewed(files.map((file) => file.name));
          setRejected([]);
          if (unavailable) throw new Error("Approval unavailable");
          return files;
        }}
        onRejected={setRejected}
      />
      <p style={{ margin: 0 }}>Files sent for approval <output>{reviewed.join(", ") || "None"}</output></p>
      <p style={{ margin: 0 }}>
        Rejected files{" "}
        <output>
          {rejected
            .map(({ file, reason }) => file.name + " (" + (reason === "accept" ? "PDF required" : "Approval unavailable") + ")")
            .join(", ") || "None"}
        </output>
      </p>
    </CSpace>
  );
}

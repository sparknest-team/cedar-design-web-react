import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function PickupSchedule() {
  const [pickup, setPickup] = useState<TimeModelValue>("09:30");
  const [reminder, setReminder] = useState<TimeModelValue>("08:00");
  const [open, setOpen] = useState(false);
  const [savedHours, setSavedHours] = useState("");
  return <div>
    <CTime name="pickupTime" required aria-label="Pickup time" value={pickup} onValueChange={setPickup} format="HH:mm"
      min="09:00" max="17:30" step={{minute:15}}/>
    <CForm onSubmit={(_result, event) => {
      const hours = new FormData(event.target as HTMLFormElement).getAll("pickupHours");
      setSavedHours(hours.join(" – "));
    }}>
      <CTimeRange name="pickupHours" required emptyValue={() => []} rangeGrouping="endpoint" defaultValue={["22:00", "02:00"]} format="HH:mm" showNextDay
        placeholder={["Start time", "End time"]}/>
      <CButton htmlType="submit">Save hours</CButton>
      <output>{savedHours}</output>
    </CForm>
    <CTime editMode="dblclick" aria-label="Dispatch cutoff" defaultValue="16:00" format="HH:mm"
      step={{minute:15}}/>
    <CTime value={reminder} onValueChange={setReminder} format="HH:mm" step={{minute:15}}
      open={open} onOpenChange={setOpen}>
      <CButton htmlType="button" aria-haspopup="dialog" aria-expanded={open}>
        Reminder {typeof reminder === "string" ? reminder : ""}
      </CButton>
    </CTime>
  </div>;
}

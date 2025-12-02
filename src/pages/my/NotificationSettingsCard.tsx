import { useState } from "react";

type ToggleProps = {
  checked: boolean;
  onChange?: (value: boolean) => void;
  disabled?: boolean;
};

function Toggle({ checked, onChange, disabled }: ToggleProps) {
  const handleClick = () => {
    if (disabled || !onChange) return;
    onChange(!checked);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={[
        "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
        disabled
          ? "bg-gray-200 cursor-not-allowed"
          : checked
          ? "bg-[#c4e0c9]"
          : "bg-gray-300",
      ].join(" ")}
    >
      <span
        className={[
          "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform",
          checked ? "translate-x-5" : "translate-x-1",
        ].join(" ")}
      />
    </button>
  );
}

function NotificationSettingsCard() {
  const [dailyMission, setDailyMission] = useState(true);
  const [journalReminder, setJournalReminder] = useState(true);
  const [AllAlarm, setAllAlarm] = useState(true);

  return (
    <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
      <h3 className=" font-semibold text-gray-800 mb-3">알림 설정</h3>

      <div className="space-y-3">
        <div className="flex items-center font-semibold  justify-between">
          <span className="text-sm text-gray-800">모든 알림</span>
          <Toggle checked={AllAlarm} onChange={setAllAlarm} />
        </div>
        <div className="flex items-center font-semibold  justify-between">
          <span className="text-sm text-gray-800">일일 미션 알림</span>
          <Toggle checked={dailyMission} onChange={setDailyMission} />
        </div>

        <div className="flex items-center font-semibold  justify-between">
          <span className="text-sm text-gray-800">감정일기 알림</span>
          <Toggle checked={journalReminder} onChange={setJournalReminder} />
        </div>
      </div>
    </div>
  );
}

export default NotificationSettingsCard;

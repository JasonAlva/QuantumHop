import { Shield, RadioTower, Repeat, UserRoundX } from "lucide-react";
import { setAttackMode } from "../api/client.js";

const modes = [
  ["normal", "Normal", Shield],
  ["mitm", "MITM", UserRoundX],
  ["eavesdrop", "Eavesdrop", RadioTower],
  ["replay", "Replay", Repeat],
];

export default function AttackControls({ onChange }) {
  async function chooseMode(mode) {
    await setAttackMode(mode);
    await onChange();
  }

  return (
    <section className="panel">
      <div className="panelHeader">
        <h2>Attack Mode</h2>
      </div>
      <div className="controlGrid">
        {modes.map(([mode, label, Icon]) => (
          <button key={mode} type="button" onClick={() => chooseMode(mode)}>
            <Icon size={18} />
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}


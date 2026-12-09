import { LiquidNavbar, NimbusIcons } from "@/components/ui/liquid-glass-navbar"

export default function Demo() {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 16px",
        background: "#DCEBF5",
      }}
    >
      <LiquidNavbar
        ariaLabel="Основная навигация"
        className="demo-navbar"
        tone="light"
        defaultActive={0}
        sound={false}
        items={[
          { label: "Главная", icon: NimbusIcons.home, fx: "glow" },
          { label: "Обзор", icon: NimbusIcons.globe, fx: "spin" },
          { label: "Рейсы", icon: NimbusIcons.plane, fx: "plane" },
          { label: "Погода", icon: NimbusIcons.drop, fx: "drop" },
          { label: "Профиль", icon: NimbusIcons.user, fx: "wave" },
        ]}
      />
    </div>
  )
}

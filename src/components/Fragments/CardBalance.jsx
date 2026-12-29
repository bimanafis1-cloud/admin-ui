import { useState } from "react";
import { useTheme } from "@mui/material/styles";
import Button from "@mui/material/Button";
import MobileStepper from "@mui/material/MobileStepper";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import AtomCard from "../../Latihan/atoms/AtomCard.jsx";

const balances = [
  { label: "Total saldo", amount: "Rp 24.500.000", detail: "Semua rekening" },
  { label: "Rekening utama", amount: "Rp 18.500.000", detail: "BCA ·••• 2841" },
  { label: "Tabungan", amount: "Rp 6.000.000", detail: "Target liburan" },
];

function CardBalance() {
  const [activeStep, setActiveStep] = useState(0);
  const theme = useTheme();
  const activeBalance = balances[activeStep];

  return (
    <AtomCard as="article" className="!bg-primary min-w-0 overflow-hidden border-0 !p-4 text-white lg:col-span-4">
      <div aria-atomic="true" aria-live="polite" className="min-h-24" key={activeBalance.label}>
        <p className="text-sm text-white/75">{activeBalance.label}</p>
        <p className="mt-3 text-3xl font-semibold">{activeBalance.amount}</p>
        <p className="mt-1 text-xs text-white/75">{activeBalance.detail}</p>
      </div>
      <MobileStepper
        activeStep={activeStep}
        backButton={
          <Button
            aria-label="Saldo sebelumnya"
            disabled={activeStep === 0}
            onClick={() => setActiveStep((step) => Math.max(step - 1, 0))}
            size="small"
            sx={{ color: "white", minWidth: 40, "&.Mui-disabled": { color: "rgba(255,255,255,0.35)" } }}
          >
            {theme.direction === "rtl" ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
          </Button>
        }
        nextButton={
          <Button
            aria-label="Saldo berikutnya"
            disabled={activeStep === balances.length - 1}
            onClick={() => setActiveStep((step) => Math.min(step + 1, balances.length - 1))}
            size="small"
            sx={{ color: "white", minWidth: 40, "&.Mui-disabled": { color: "rgba(255,255,255,0.35)" } }}
          >
            {theme.direction === "rtl" ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
          </Button>
        }
        position="static"
        steps={balances.length}
        sx={{
          backgroundColor: "transparent",
          borderTop: "1px solid rgba(255,255,255,0.2)",
          color: "white",
          mt: 2,
          px: 0,
          "& .MuiMobileStepper-dot": { backgroundColor: "rgba(255,255,255,0.4)" },
          "& .MuiMobileStepper-dotActive": { backgroundColor: "white" },
        }}
        variant="dots"
      />
    </AtomCard>
  );
}

export default CardBalance;
import * as React from "react";
import PropTypes from "prop-types";
import { useTheme } from "@mui/material/styles";
import MobileStepper from "@mui/material/MobileStepper";
import Button from "@mui/material/Button";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";

export default function DotsMobileStepper({ data = [] }) {
  const theme = useTheme();
  const [activeStep, setActiveStep] = React.useState(0);
  const nextButtonRef = React.useRef(null);
  const backButtonRef = React.useRef(null);
  const previousActiveStepRef = React.useRef(activeStep);
  const steps = data.length;

  const handleNext = () => {
    setActiveStep((previousStep) =>
      Math.min(previousStep + 1, Math.max(steps - 1, 0)),
    );
  };

  const handleBack = () => {
    setActiveStep((previousStep) => Math.max(previousStep - 1, 0));
  };

  React.useEffect(() => {
    const previousActiveStep = previousActiveStepRef.current;
    previousActiveStepRef.current = activeStep;

    if (activeStep === 0 && previousActiveStep === 1) {
      nextButtonRef.current?.focus();
      return;
    }

    if (activeStep === steps - 1 && previousActiveStep === steps - 2) {
      backButtonRef.current?.focus();
    }
  }, [activeStep, steps]);

  if (steps === 0) {
    return <p className="text-sm text-secondary">Tidak ada data slide.</p>;
  }

  return (
    <>
      <div
        aria-live="polite"
        className="mb-3 rounded-md bg-gray-06 p-4 text-center text-sm font-semibold text-defaultBlack"
      >
        {data[activeStep]}
      </div>
      <MobileStepper
        variant="dots"
        steps={steps}
        position="static"
        activeStep={activeStep}
        sx={{ maxWidth: 400, flexGrow: 1, backgroundColor: "transparent" }}
        slotProps={{
          progress: {
            "aria-label": "stepper dotted progress",
          },
        }}
        nextButton={
          <Button
            size="small"
            onClick={handleNext}
            disabled={activeStep === steps - 1}
            ref={nextButtonRef}
          >
            Next
            {theme.direction === "rtl" ? (
              <KeyboardArrowLeft />
            ) : (
              <KeyboardArrowRight />
            )}
          </Button>
        }
        backButton={
          <Button
            size="small"
            onClick={handleBack}
            disabled={activeStep === 0}
            ref={backButtonRef}
          >
            {theme.direction === "rtl" ? (
              <KeyboardArrowRight />
            ) : (
              <KeyboardArrowLeft />
            )}
            Back
          </Button>
        }
      />
    </>
  );
}

DotsMobileStepper.propTypes = {
  data: PropTypes.arrayOf(PropTypes.string),
};

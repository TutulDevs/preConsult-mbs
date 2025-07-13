import React, { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { STEPS } from "./chat_box_types";

export const Agreement: React.FC<{ updateStep: (x: STEPS) => void }> = ({
  updateStep,
}) => {
  const [isAgreedStatus, setIsAgreedStatus] = useState<null | Boolean>(null);

  return (
    <>
      {isAgreedStatus == null && (
        <>
          <Typography variant="body1" color="text.secondary">
            I would like to ask you some questions before you visit the doctor.
            Do you agree?
          </Typography>
          <Box sx={{ mt: 2 }}>
            <Button
              variant="outlined"
              color="error"
              sx={{ mx: 1 }}
              onClick={() => setIsAgreedStatus(false)}
            >
              No
            </Button>
            <Button
              variant="contained"
              color="success"
              sx={{ mx: 1 }}
              onClick={() => {
                setIsAgreedStatus(true);
                updateStep("userInfo");
              }}
            >
              Yes
            </Button>
          </Box>
        </>
      )}

      {isAgreedStatus == false && (
        <>
          <Typography variant="body1" color="text.secondary">
            I understand. Please let me know when you're ready to begin.
          </Typography>

          <Button
            variant="text"
            sx={{ mx: 1 }}
            onClick={() => setIsAgreedStatus(null)}
          >
            Try Again
          </Button>
        </>
      )}
    </>
  );
};

import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import { Agreement } from "./Agreement.component";
import { UserInfo } from "./UserInfo.component";
import { UserAnswers } from "./UserAnswers.component";
import { useChatBoxForm } from "./chat_box_actions";

export const ChatBoxForm = () => {
  const { step, setStep, userInfo, setUserInfo, setQAndA, isLoading } =
    useChatBoxForm();

  return (
    <>
      {step == "agreement" && <Agreement updateStep={(x) => setStep(x)} />}

      {step == "userInfo" && (
        <UserInfo
          updateStep={(x) => setStep(x)}
          info={userInfo}
          setInfo={(x) => setUserInfo(x)}
        />
      )}

      {step == "answers" && (
        <UserAnswers
          updateStep={(x) => setStep(x)}
          updateAnswers={(x, y) => setQAndA({ questionIds: x, answers: y })}
        />
      )}

      {step == "done" && isLoading && (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      )}

      {step == "submitted" && (
        <Typography variant="body1" color="text.secondary">
          Thank you for your time. Your responses have been securely stored and
          will be reviewed by your doctor.
        </Typography>
      )}
    </>
  );
};

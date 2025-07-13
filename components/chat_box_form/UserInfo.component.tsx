import React, { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { STEPS, USERINFO } from "./chat_box_types";
import { useUserInfo } from "./chat_box_actions";

export const UserInfo: React.FC<{
  updateStep: (x: STEPS) => void;
  info: USERINFO;
  setInfo: (x: USERINFO) => void;
}> = ({ updateStep, info, setInfo }) => {
  const { input, setInput, handleSubmit, getLabel } = useUserInfo(
    updateStep,
    info,
    setInfo
  );

  return (
    <>
      <Typography>{getLabel()}</Typography>

      <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
        <TextField
          fullWidth
          sx={{ flex: 1 }}
          size="small"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="Type your answer..."
        />
        <Button variant="contained" onClick={handleSubmit}>
          Submit
        </Button>
      </Box>
    </>
  );
};

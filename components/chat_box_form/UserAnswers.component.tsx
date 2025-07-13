import React, { useEffect, useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { STEPS } from "./chat_box_types";
import { useUserAnswers } from "./chat_box_actions";

export const UserAnswers: React.FC<{
  updateStep: (x: STEPS) => void;
  updateAnswers: (x: number[], y: string[]) => void;
}> = ({ updateStep, updateAnswers }) => {
  const { selected, current, input, setInput, handleSubmit } = useUserAnswers(
    updateStep,
    updateAnswers
  );

  return selected.length > 0 ? (
    <>
      <Typography>{selected[current].label}</Typography>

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
  ) : null;
};

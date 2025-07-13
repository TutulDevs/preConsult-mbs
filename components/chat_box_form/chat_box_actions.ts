import React, { useEffect, useState } from "react";
import { Agreement } from "./Agreement.component";
import { UserInfo } from "./UserInfo.component";
import { UserAnswers } from "./UserAnswers.component";
import { sleep } from "@/src/corefunctions";
import { QUESTION_ANSWER_TYPE, STEPS, USERINFO } from "./chat_box_types";

export const useChatBoxForm = () => {
  const [step, setStep] = useState<STEPS>("agreement");

  const [userInfo, setUserInfo] = useState<USERINFO>({
    username: "",
    dob: "",
    gender: "",
  });

  const [qAndA, setQAndA] = useState<QUESTION_ANSWER_TYPE>({
    questionIds: [],
    answers: [],
  });

  const [isLoading, setIsLoading] = useState(false);

  const submitData = async () => {
    try {
      setIsLoading(true);

      // submit data to api
      const payload = {
        ...userInfo,
        questionIds: qAndA.questionIds,
        answers: qAndA.answers,
      };

      await sleep(1000);
      setStep("submitted");
    } catch (error) {
      //
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (step == "done") submitData();
  }, [step]);

  return {
    step,
    setStep,
    userInfo,
    setUserInfo,
    setQAndA,
    isLoading,
  };
};

export const useUserInfo = (
  updateStep: (x: STEPS) => void,
  info: USERINFO,
  setInfo: (x: USERINFO) => void
) => {
  const [current, setCurrent] = useState<"username" | "dob" | "gender">(
    "username"
  );
  const [input, setInput] = useState("");

  const handleSubmit = () => {
    if (!input.trim()) return;
    setInfo({ ...info, [current]: input.trim() });
    if (current === "username") setCurrent("dob");
    else if (current === "dob") setCurrent("gender");
    else updateStep("answers");
    setInput("");
  };

  const getLabel = () => {
    if (current === "username") return "What is your name?";
    if (current === "dob") return "What is your date of birth (dd/mm/yyyy)?";
    return "What is your gender?";
  };

  return { input, setInput, handleSubmit, getLabel };
};

const medicalQuestions = [
  { value: 1, label: "Do you have any allergies?" },
  { value: 2, label: "Are you currently taking any medications?" },
  { value: 3, label: "Do you experience frequent headaches?" },
  { value: 4, label: "Have you had any surgeries before?" },
  { value: 5, label: "Do you have a history of chronic illness?" },
  { value: 6, label: "How often do you exercise?" },
  { value: 7, label: "Do you smoke or consume alcohol?" },
  { value: 8, label: "Have you noticed any recent weight changes?" },
  { value: 9, label: "Do you get enough sleep regularly?" },
  { value: 10, label: "Have you experienced stress or anxiety lately?" },
];

export const useUserAnswers = (
  updateStep: (x: STEPS) => void,
  updateAnswers: (x: number[], y: string[]) => void
) => {
  const [selected, setSelected] = useState<typeof medicalQuestions>([]);
  const [current, setCurrent] = useState(0);
  const [input, setInput] = useState("");
  const [answerList, setAnswerList] = useState<string[]>([]);
  const [questionIds, setQuestionIds] = useState<number[]>([]);

  useEffect(() => {
    const shuffled = [...medicalQuestions].sort(() => 0.5 - Math.random());
    const chosen = shuffled.slice(0, 5);
    setSelected(chosen);
    setQuestionIds(chosen.map((q) => q.value));
  }, []);

  const handleSubmit = () => {
    if (!input.trim()) return;

    const updatedAnswers = [...answerList, input.trim()];
    setAnswerList(updatedAnswers);
    setInput("");

    if (current === 4) {
      updateAnswers(questionIds, updatedAnswers);
      updateStep("done");
    } else {
      setCurrent((prev) => prev + 1);
    }
  };

  return { selected, current, input, setInput, handleSubmit };
};

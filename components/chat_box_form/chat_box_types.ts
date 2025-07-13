export type STEPS = "agreement" | "userInfo" | "answers" | "done" | "submitted";

export type USERINFO = {
  username: string;
  dob: string;
  gender: string;
};

export type QUESTION_ANSWER_TYPE = {
  questionIds: number[];
  answers: string[];
};

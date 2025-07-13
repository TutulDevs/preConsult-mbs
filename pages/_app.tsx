import theme from "@/src/theme";
import "@/styles/globals.css";
import { ScopedCssBaseline, ThemeProvider } from "@mui/material";
import type { AppProps } from "next/app";

export default function MyApp(props: AppProps) {
  const { Component, pageProps } = props;
  return (
    <>
      <ThemeProvider theme={theme}>
        <ScopedCssBaseline />
        <Component {...pageProps} />
      </ThemeProvider>
    </>
  );
}

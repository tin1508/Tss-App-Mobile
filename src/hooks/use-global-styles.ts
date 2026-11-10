import { useMemo } from "react";
import { useTheme } from "./use-theme";
import { makeGlobalStyles } from "@/styles/GlobalStyles";

export function useGlobalStyles(){
    const {colors} = useTheme();
    return useMemo(() => makeGlobalStyles(colors), [colors]);
}
import type { CSSProperties } from "react";
import styles from "./Subtitle.module.css";

export type ResponsiveValue<T> = {
  mobile?: T;
  tablet?: T;
  desktop?: T;
};

export type CSSVariables = CSSProperties & {
  [key: `--${string}`]: string | number | undefined;
};

export interface SubtitleProps {
  children: React.ReactNode;
  fontSize?: ResponsiveValue<CSSProperties["fontSize"]>;
  lineHeight?: ResponsiveValue<CSSProperties["lineHeight"]>;
  className?: string;
  style?: CSSProperties;
}

export const Subtitle = ({
  children,
  fontSize,
  lineHeight,
  className,
  style,
}: SubtitleProps) => {
  const customStyles: CSSVariables = {
    ...style,
    ...(fontSize?.mobile && {
      "--font-size-mobile": fontSize.mobile,
    }),
    ...(fontSize?.tablet && {
      "--font-size-tablet": fontSize.tablet,
    }),
    ...(fontSize?.desktop && {
      "--font-size-desktop": fontSize.desktop,
    }),
    ...(lineHeight?.mobile && {
      "--line-height-mobile": lineHeight.mobile,
    }),
    ...(lineHeight?.tablet && {
      "--line-height-tablet": lineHeight.tablet,
    }),
    ...(lineHeight?.desktop && {
      "--line-height-desktop": lineHeight.desktop,
    }),
  };

  return (
    <p className={`${styles.subtitle} ${className ?? ""}`} style={customStyles}>
      {children}
    </p>
  );
};

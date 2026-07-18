"use client";

import type { ComponentProps } from "react";
import { Button } from "./Button";
import { openEstimator } from "@/lib/estimator";

export function EstimatorButton(props: ComponentProps<typeof Button>) {
  const { onClick, type = "button", ...rest } = props;

  return (
    <Button
      type={type}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) openEstimator();
      }}
      {...rest}
    />
  );
}

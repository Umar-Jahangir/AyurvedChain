"use client";

import React, { ReactNode } from "react";
import '../i18n';

export default function ClientProviders({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
// context/ViewContext.tsx
"use client";

import { createContext, ReactNode, useContext, useState } from "react";

type ViewContextType = {
  component: ReactNode | null;
  setComponent: (c: ReactNode | null) => void;
};

const ViewContext = createContext<ViewContextType>({
  component: null,
  setComponent: () => {},
});

export const ViewProvider = ({ children }: { children: ReactNode }) => {
  const [component, setComponent] = useState<ReactNode | null>(null);
  return (
    <ViewContext.Provider value={{ component, setComponent }}>
      {children}
    </ViewContext.Provider>
  );
};

export const useViewContext = () => useContext(ViewContext);

// context/ViewContext.tsx

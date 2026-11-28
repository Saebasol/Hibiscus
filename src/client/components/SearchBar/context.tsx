import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useContext,
  useState,
} from 'react';

type SearchState<T> = readonly [T, Dispatch<SetStateAction<T>>];

const OpenSearchDialogContext = createContext<SearchState<boolean> | null>(null);

export function SearchProvider({ children }: { children: ReactNode }) {
  return (
    <OpenSearchDialogContext.Provider value={useState(false)}>
      {children}
    </OpenSearchDialogContext.Provider>
  );
}

export function useOpenSearchDialog() {
  const value = useContext(OpenSearchDialogContext);
  if (!value) throw new Error('Search context must be used within SearchProvider');
  return value;
}


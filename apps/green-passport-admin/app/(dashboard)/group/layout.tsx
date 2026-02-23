import { GroupStoreProvider } from './_lib/store';

export default function GroupLayout({ children }: { children: React.ReactNode }) {
  return (
    <GroupStoreProvider>
      {children}
    </GroupStoreProvider>
  );
}

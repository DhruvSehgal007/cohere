export default function LoginLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <style>{`
        body > header,
        body > footer {
          display: none !important;
        }
      `}</style>
      {children}
    </>
  );
}

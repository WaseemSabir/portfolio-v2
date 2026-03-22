export default function Footer() {
  return (
    <footer className="w-full border-t-2 border-dark bg-dark px-6 py-8 lg:px-12">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-heading text-sm font-600 text-bg/50">
          Designed & Built by{" "}
          <span className="text-bg/80">Waseem Sabir</span>
        </p>
        <p className="font-mono text-xs text-bg/30">
          &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}

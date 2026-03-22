import profile from "@/data/profile.json";

export default function Footer() {
  return (
    <footer className="w-full border-t-2 border-always-dark bg-always-dark py-10">
      <div className="mx-auto flex max-w-5xl px-6 flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-heading text-sm font-600 text-always-light/50">
          Designed & Built by{" "}
          <span className="text-always-light/80">{profile.name.full}</span>
        </p>
        <p className="font-mono text-xs text-always-light/30">
          &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}

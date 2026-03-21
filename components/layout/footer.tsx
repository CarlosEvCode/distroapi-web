import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-6 md:flex-row">
        <p className="text-sm text-muted-foreground">
          Built by{" "}
          <a
            href="https://github.com/CarlosEvCode"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Carlos
          </a>
          . Open source on{" "}
          <a
            href="https://github.com/CarlosEvCode/distroapi"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-foreground"
          >
            GitHub
          </a>
          .
        </p>
        <nav className="flex gap-4 text-sm text-muted-foreground">
          <Link href="/docs" className="hover:text-foreground">
            Docs
          </Link>
          <Link href="/playground" className="hover:text-foreground">
            Playground
          </Link>
          <Link href="/distros" className="hover:text-foreground">
            Distros
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export default function Footer() {
    return (
      <footer className="bg-yellow-100 border-t border-yellow-300 mt-12">
        <div className="max-w-6xl mx-auto px-6 py-8 text-center text-sm text-yellow-800">
          <p className="mb-2">
            © {new Date().getFullYear()} Honigwelt – Alle Rechte vorbehalten.
          </p>
          <p>
            <a
              href="/contact"
              className="hover:underline underline-offset-2"
            >
              Kontakt
            </a>{" "}
            |{" "}
            <a
              href="/about"
              className="hover:underline underline-offset-2"
            >
              Über uns
            </a>
          </p>
        </div>
      </footer>
    );
  }
  
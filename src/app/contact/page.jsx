import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="bg-yellow-50 min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-4 text-yellow-900">Kontakt</h1>
        <p className="text-lg text-gray-700 mb-6">
          Du hast Fragen zu unseren Produkten oder möchtest direkt bei uns bestellen?
          Kontaktiere uns gerne über das folgende Formular oder per E-Mail.
        </p>
        <form
          action="https://formspree.io/f/xpwlyegp"
          method="POST"
          className="grid gap-4"
        >
          <input
            type="text"
            name="name"
            required
            placeholder="Dein Name"
            className="border border-gray-300 px-4 py-2 rounded"
          />
          <input
            type="email"
            name="email"
            required
            placeholder="Deine E-Mail"
            className="border border-gray-300 px-4 py-2 rounded"
          />
          <textarea
            name="message"
            required
            rows={5}
            placeholder="Deine Nachricht"
            className="border border-gray-300 px-4 py-2 rounded resize-none"
          />
          <button
            type="submit"
            className="bg-yellow-700 text-white px-6 py-2 rounded hover:bg-yellow-800 transition-colors"
          >
            Nachricht senden
          </button>
        </form>
      </main>
      <Footer />
    </div>
  );
}

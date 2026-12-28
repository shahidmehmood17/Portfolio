"use client";

export default function ContactForm({ email }: { email: string }) {
  return (
    <form
      className="contactForm glass"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const name = String(data.get("name")).trim();
        const body =
          String(data.get("description")).trim() +
          "\r\n\r\n" +
          name +
          "\r\n" +
          data.get("email");
        window.location.href =
          "mailto:" +
          email +
          "?subject=" +
          encodeURIComponent("Portfolio enquiry from " + name) +
          "&body=" +
          encodeURIComponent(body);
      }}
    >
      <label>
        Name
        <input
          required
          name="name"
          autoComplete="name"
          maxLength={80}
          pattern=".*\S.*"
        />
      </label>
      <label>
        Email
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          maxLength={254}
        />
      </label>
      <label>
        Description
        <textarea required name="description" rows={4} maxLength={1000} />
      </label>
      <p>Review and send your message in your email app.</p>
      <button className="action primary">Open email draft ↗</button>
    </form>
  );
}

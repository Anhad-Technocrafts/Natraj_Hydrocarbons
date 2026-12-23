import { useState } from "react";
import { useSearchParams } from "react-router-dom";

const topics = {
  investing: "Investing in the next plant",
  fuel: "Buying Super Fuel",
  plastic: "Supplying waste plastic",
  technology: "Technology",
  certificate: "Request an ISCC PLUS certificate copy",
  other: "Something else",
};

export default function ContactSection({ data }) {
  const [params] = useSearchParams();
  const selected = params.get("topic");
  const [status, setStatus] = useState("");

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const { topic, name, company, email, mobile, message } = Object.fromEntries(new FormData(form));
    const subject = topics[topic];
    const body = [name, company, email, mobile, "", message].join("\n");
    if (event.nativeEvent.submitter?.value !== "send") {
      window.location.href = "mailto:info@nhcoil.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      setStatus("draft");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("https://6jv4whxrlzhwkbmiuhvkp2f2gu0qsqcv.lambda-url.ap-south-1.on.aws/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: [email], name, mobile, body: [subject, company, message].join("\n") }),
      });
      if (!response.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="container nhc-story nhc-contact">
      <div className="row gy-5">
        <div className="col-lg-7 pe-lg-5">
          <p className="nhc-kicker">Investors · Buyers · Suppliers</p>
          <h2>Write to us</h2>
          <form onSubmit={submit}>
            <label>What’s it about?
              <select key={selected} name="topic" defaultValue={Object.hasOwn(topics, selected) ? selected : "investing"}>
                {Object.entries(topics).map(([key, value]) => <option key={key} value={key}>{value}</option>)}
              </select>
            </label>
            <label>Your name<input required name="name" autoComplete="name" /></label>
            <label>Company or municipality<input name="company" autoComplete="organization" /></label>
            <label>Email<input name="email" required type="email" autoComplete="email" /></label>
            <label>Phone or WhatsApp (optional)<input name="mobile" type="tel" autoComplete="tel" /></label>
            <label>Message<textarea name="message" rows={5} required placeholder="Investors, tell us what you invest in. For fuel or plastic, include monthly quantity and location." /></label>
            <div className="nhc-actions">
              <button className="nhc-button" type="submit" value="draft" disabled={status === "sending"}>Prepare my email ↗</button>
              <button className="nhc-send" type="submit" value="send" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send via website"}</button>
            </div>
            <p role="status" className="mt-3">{{
              sent: "Thanks, your enquiry was submitted.",
              error: "We couldn’t submit your message. Please email info@nhcoil.com.",
              draft: "Send the draft from your email app. If it didn’t open, email info@nhcoil.com directly.",
            }[status]}</p>
          </form>
        </div>
        <div className="col-lg-5">
          <aside className="nhc-contact-details" aria-label="Contact details">
            <h3>Investors and technology</h3><p>Rahul Bansal, Co-founder and Director</p>
            <h3>Fuel sales and plastic supply</h3><p>Nitish Jain, Co-founder and Director</p>
            <h3>Email</h3>
            <p><a href="mailto:info@nhcoil.com">info@nhcoil.com</a></p>
            <h3>Mobile</h3>
            <p>
              <a href="tel:+919831016957">+91 98310 16957</a><br />
              <a href="tel:+919831022021">+91 98310 22021</a></p>
            <h3>Our plant</h3><p>Moyna, Purba Bardhaman, West Bengal</p>
            <h3>Registered office</h3><address>7A Bentinck Street, Old Wing, 1st Floor, Kolkata 700001, West Bengal, India</address>
            <iframe title="Bentinck Street, Kolkata" loading="lazy" src={data.locationUrl} allowFullScreen />
          </aside>
        </div>
      </div>
    </section>
  );
}

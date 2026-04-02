import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  const [values, setValues] = useState({
    first: "",
    last: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = (fieldValues = values) => {
    const temp = { ...errors };

    // First name
    if ("first" in fieldValues) {
      temp.first = !fieldValues.first.trim()
        ? "First name is required"
        : /^[a-zA-Z\s]+$/.test(fieldValues.first.trim())
        ? ""
        : "Only letters allowed";
    }

    // Last name
    if ("last" in fieldValues) {
      temp.last = !fieldValues.last.trim()
        ? "Last name is required"
        : /^[a-zA-Z\s]+$/.test(fieldValues.last.trim())
        ? ""
        : "Only letters allowed";
    }

    // Email
    if ("email" in fieldValues) {
      temp.email = !fieldValues.email.trim()
        ? "Email is required"
        : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fieldValues.email.trim())
        ? ""
        : "Enter a valid email";
    }

    // Phone - more flexible pattern
    if ("phone" in fieldValues) {
      temp.phone = !fieldValues.phone.trim()
        ? "Phone number is required"
        : /^[\d\s\+\-\(\)]{8,20}$/.test(fieldValues.phone.trim())
        ? ""
        : "Enter a valid phone number (8-20 digits)";
    }

    // Message
    if ("message" in fieldValues) {
      temp.message = !fieldValues.message.trim()
        ? "Message is required"
        : fieldValues.message.trim().length < 10
        ? "Message should be at least 10 characters"
        : "";
    }

    setErrors(temp);

    // Return true if all errors are empty strings
    return Object.values(temp).every((x) => x === "");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newValues = { ...values, [name]: value };
    setValues(newValues);
    
    // Only validate if the field has been touched or already has an error
    if (touched[name] || errors[name]) {
      validate({ [name]: value });
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched({ ...touched, [name]: true });
    validate({ [name]: values[name] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Mark all fields as touched for validation
    const allTouched = {
      first: true,
      last: true,
      email: true,
      phone: true,
      message: true,
    };
    setTouched(allTouched);
    
    // Validate all fields
    if (!validate()) return;

    try {
      setSubmitting(true);
      
      const response = await fetch('/sendmail.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          first: values.first,
          last: values.last,
          email: values.email,
          phone: values.phone,
          message: values.message
        }),
      });
      
      const result = await response.json();
      
      if (result.success) {
        alert(result.message);
        // Reset form
        setValues({ first: "", last: "", email: "", phone: "", message: "" });
        setTouched({});
        setErrors({});
      } else {
        alert(result.message || "Failed to send message");
      }
    } catch (error) {
      console.error('Error:', error);
      alert("Network error. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <p className="font-sans text-gold text-sm tracking-[0.25em] uppercase mb-4">
                Get in Touch
              </p>
              <h2 className="font-serif text-foreground text-4xl md:text-5xl font-semibold mb-6">
                Plan Your Visit
              </h2>
              <p className="font-sans text-muted-foreground text-lg mb-10">
                We'd love to welcome you to G' De Casa. Reach out to us for reservations, 
                inquiries, or any assistance you may need.
              </p>

              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-sans text-foreground font-medium mb-1">Location</h4>
                    <p className="font-sans text-muted-foreground">
                      G'de Casa<br />
                      22-2/3, Opposite to Bhagavati temple<br />
                      Kilithattumukku, Varkala - 695141
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-sans text-foreground font-medium mb-1">Phone</h4>
                    <p className="font-sans text-muted-foreground">
                      +91 94463 68826
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-sans text-foreground font-medium mb-1">Email</h4>
                    <p className="font-sans text-muted-foreground">
                      stay@gdecasa.com<br />
                      info@gdecasa.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-sans text-foreground font-medium mb-1">Check-in / Check-out</h4>
                    <p className="font-sans text-muted-foreground">
                      Check-in: 2:00 PM<br />
                      Check-out: 11:00 AM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card p-8 md:p-10 rounded-2xl shadow-lg">
              <h3 className="font-serif text-foreground text-2xl font-semibold mb-6">
                Send us a Message
              </h3>
              <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* First name */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2" htmlFor="first">
                      First Name *
                    </label>
                    <input
                      id="first"
                      name="first"
                      value={values.first}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      type="text"
                      className={`w-full px-4 py-3 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 transition-all
                        ${
                          errors.first && touched.first
                            ? "border-red-500 focus:ring-red-400"
                            : "border-border focus:ring-primary/50"
                        }`}
                      placeholder="John"
                      disabled={submitting}
                    />
                    {errors.first && touched.first && (
                      <p className="text-red-500 text-xs mt-1">{errors.first}</p>
                    )}
                  </div>

                  {/* Last name */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2" htmlFor="last">
                      Last Name *
                    </label>
                    <input
                      id="last"
                      name="last"
                      value={values.last}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      type="text"
                      className={`w-full px-4 py-3 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 transition-all
                        ${
                          errors.last && touched.last
                            ? "border-red-500 focus:ring-red-400"
                            : "border-border focus:ring-primary/50"
                        }`}
                      placeholder="Doe"
                      disabled={submitting}
                    />
                    {errors.last && touched.last && (
                      <p className="text-red-500 text-xs mt-1">{errors.last}</p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2" htmlFor="email">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      type="email"
                      className={`w-full px-4 py-3 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 transition-all
                        ${
                          errors.email && touched.email
                            ? "border-red-500 focus:ring-red-400"
                            : "border-border focus:ring-primary/50"
                        }`}
                      placeholder="john@example.com"
                      disabled={submitting}
                    />
                    {errors.email && touched.email && (
                      <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2" htmlFor="phone">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      value={values.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      type="tel"
                      className={`w-full px-4 py-3 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 transition-all
                        ${
                          errors.phone && touched.phone
                            ? "border-red-500 focus:ring-red-400"
                            : "border-border focus:ring-primary/50"
                        }`}
                      placeholder="+91 98765 43210"
                      disabled={submitting}
                    />
                    {errors.phone && touched.phone && (
                      <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2" htmlFor="message">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    rows={4}
                    className={`w-full px-4 py-3 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 transition-all resize-none
                      ${
                        errors.message && touched.message
                          ? "border-red-500 focus:ring-red-400"
                          : "border-border focus:ring-primary/50"
                      }`}
                    placeholder="Tell us about your travel plans..."
                    disabled={submitting}
                  />
                  {errors.message && touched.message && (
                    <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  size="xl"
                  className="w-full"
                  disabled={submitting}
                >
                  {submitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
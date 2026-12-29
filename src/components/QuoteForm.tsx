import { addons, business, quoteDisclaimer, quoteServices, vehicles } from "@/data/site";

export function QuoteForm() {
  return (
    <div className="quote-card" id="quote">
      <form
        className="quote-form"
        action={`https://formsubmit.co/${business.email}`}
        method="POST"
        noValidate
        data-quote-form
      >
        <input type="hidden" name="_subject" value="New quote request — AJ Car Detailing" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_next" value={`${business.site}/contact?sent=1`} />
        <input type="text" name="_honey" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <input type="hidden" name="Estimator context" defaultValue="" data-estimate-context />

        <p className="quote-form__status" data-form-status role="status" />
        <p className="quote-form__context" data-quote-context hidden />

        <div className="form-row">
          <div className="field">
            <label htmlFor="full-name">Full Name <span aria-hidden="true">*</span></label>
            <input id="full-name" name="Full Name" type="text" autoComplete="name" required data-validate="name" />
            <p className="field__error" data-error-for="full-name" />
          </div>
          <div className="field">
            <label htmlFor="phone">Phone Number <span aria-hidden="true">*</span></label>
            <input id="phone" name="Phone Number" type="tel" autoComplete="tel" inputMode="tel" placeholder="(703) 555-0100" required data-validate="phone" />
            <p className="field__error" data-error-for="phone" />
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="email">Email Address <span aria-hidden="true">*</span></label>
            <input id="email" name="Email Address" type="email" autoComplete="email" required data-validate="email" />
            <p className="field__error" data-error-for="email" />
          </div>
          <div className="field">
            <label htmlFor="city">City <span aria-hidden="true">*</span></label>
            <input id="city" name="City" type="text" autoComplete="address-level2" placeholder="Ashburn" required data-validate="city" />
            <p className="field__error" data-error-for="city" />
          </div>
        </div>

        <div className="form-row form-row--3">
          <div className="field">
            <label htmlFor="year">Vehicle Year <span aria-hidden="true">*</span></label>
            <input id="year" name="Vehicle Year" type="text" inputMode="numeric" autoComplete="off" required data-validate="year" />
            <p className="field__error" data-error-for="year" />
          </div>
          <div className="field">
            <label htmlFor="make">Vehicle Make <span aria-hidden="true">*</span></label>
            <input id="make" name="Vehicle Make" type="text" autoComplete="off" required data-validate="text" />
            <p className="field__error" data-error-for="make" />
          </div>
          <div className="field">
            <label htmlFor="model">Vehicle Model <span aria-hidden="true">*</span></label>
            <input id="model" name="Vehicle Model" type="text" autoComplete="off" required data-validate="text" />
            <p className="field__error" data-error-for="model" />
          </div>
        </div>

        <div className="field">
          <label htmlFor="vehicle-type">Vehicle Type</label>
          <select id="vehicle-type" name="Vehicle Type" defaultValue="">
            <option value="">Select if you know it</option>
            {vehicles.map((item) => (
              <option key={item.id} value={item.label} data-id={item.id}>{item.label}</option>
            ))}
          </select>
        </div>

        <fieldset className="field" data-service-group>
          <legend>Service Interested In <span aria-hidden="true">*</span></legend>
          <div className="checks">
            {quoteServices.map((service) => (
              <label className="check" key={service.slug}>
                <input type="checkbox" name="Service Interested In" value={service.name} data-service={service.slug} />
                <span>{service.name}</span>
              </label>
            ))}
          </div>
          <p className="field__error" data-error-for="services" />
        </fieldset>

        <fieldset className="field">
          <legend>Additional Services</legend>
          <div className="checks">
            {addons.map((service) => (
              <label className="check" key={service.slug}>
                <input type="checkbox" name="Additional Services" value={service.name} data-addon={service.slug} />
                <span>{service.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="field">
          <label htmlFor="comments">Additional Comments</label>
          <textarea id="comments" name="Additional Comments" rows={5} />
        </div>

        <button type="submit" className="btn btn--accent btn--large btn--full">
          <span className="quote-form__label">Request My Free Quote</span>
          <span className="quote-form__sending">Sending</span>
        </button>
        <p className="quote-form__fine">No payment, deposit, or appointment is taken on this form. {quoteDisclaimer}</p>
      </form>
      <div className="quote-form__success" data-form-success hidden>
        <h2>Request received.</h2>
        <p>Your quote request was sent to AJ Car Detailing. You should also get an email confirming we received it. AJ will follow up by phone or email with a personalized estimate. This is not a final quote, and nothing has been booked.</p>
        <a href={`tel:${business.phoneTel}`} className="btn btn--dark">Call {business.phoneDisplay}</a>
      </div>
    </div>
  );
}

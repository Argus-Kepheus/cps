import{a as e}from"./chunk-55JHTTGY.js";import{a}from"./chunk-D2XV4R5X.js";import"./chunk-65ESAS5F.js";function o(){return`
    <details class="contact-section" id="contact-message" data-reading-anchor open>
      <summary data-i18n="contact.sections.message">${a("contact.sections.message")}</summary>
      <div class="contact-form">
        <form id="contact-form" action="https://formspree.io/f/xzzveoqq" method="POST">
          <div class="form-group">
            <label for="name" data-i18n="contact.form.name">${a("contact.form.name")}</label>
            <input type="text" id="name" name="name" autocomplete="name" required data-i18n-placeholder="form.placeholders.name" placeholder="${a("form.placeholders.name")}">
          </div>
          <div class="form-group">
            <label for="email" data-i18n="contact.form.email">${a("contact.form.email")}</label>
            <input type="email" id="email" name="email" autocomplete="email" required data-i18n-placeholder="form.placeholders.email" placeholder="${a("form.placeholders.email")}">
          </div>
          <div class="form-group">
            <label for="subject" data-i18n="contact.form.subject">${a("contact.form.subject")}</label>
            <input type="text" id="subject" name="subject" required data-i18n-placeholder="form.placeholders.subject" placeholder="${a("form.placeholders.subject")}">
          </div>
          <div class="form-group">
            <label for="message" data-i18n="contact.form.message">${a("contact.form.message")}</label>
            <textarea id="message" name="message" rows="5" required data-i18n-placeholder="form.placeholders.message" placeholder="${a("form.placeholders.message")}"></textarea>
          </div>
          <div class="form-group">
            <div class="checkbox-container">
              <input type="checkbox" id="privacy-consent" name="privacy-consent" required>
              <label for="privacy-consent">
                <span data-i18n="privacy.consent">${a("privacy.consent")}</span>
                <a href="#privacy-policy" class="privacy-link">${a("privacy.title")}</a>
              </label>
            </div>
          </div>
          <button type="submit" class="btn primary" data-i18n="contact.form.send">${a("contact.form.send")}</button>
        </form>
        <div id="form-status" class="form-status hidden" role="status" aria-live="polite"></div>
      </div>
    </details>
  `}function i(){let t=`
    <h1 data-i18n="contact.title">${a("contact.title")}</h1>
    <p class="page-description" data-i18n="contact.description">${a("contact.description")}</p>


    <div class="contact-forms">
      ${o()}
    </div>

    <p class="contact-submission-note" id="contact-submission-note" data-reading-anchor>
      <span data-i18n="contact.submissionNote">${a("contact.submissionNote")}</span>
      <a href="#challenges/mittag-leffler/participation-test" data-i18n="contact.submissionLink">${a("contact.submissionLink")}</a>
    </p>
  `;return e("contact",t)}export{i as buildContactPage};

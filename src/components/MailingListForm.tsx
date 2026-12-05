import "./MailingListForm.scss";

// Buttondown embeddable subscribe form (https://buttondown.com) for WaddlesJr.
// Markup/classes/action/method must stay as Buttondown provided them.
function MailingListForm() {
  return (
    <form
      action="https://buttondown.com/api/emails/embed-subscribe/WaddlesJr"
      method="post"
      className="embeddable-buttondown-form"
    >
      <label htmlFor="bd-email">Enter your email</label>
      <input type="email" name="email" id="bd-email" />
      <input type="submit" value="Subscribe" />
      <p>
        <a href="https://buttondown.com/refer/WaddlesJr" target="_blank" rel="noreferrer">
          Powered by Buttondown.
        </a>
      </p>
    </form>
  );
}

export default MailingListForm;

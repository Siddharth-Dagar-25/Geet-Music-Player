import React, { useEffect } from "react";

const FeedbackForm = () => {
  useEffect(() => {
    const existing = document.querySelector(
      'script[src="https://forms.app/static/formEmbed.js"]'
    );
    if (existing) return undefined;

    const script = document.createElement("script");
    script.src = "https://forms.app/static/formEmbed.js";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    return undefined;
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <p className="font-display text-xl font-semibold text-mist-100">
          Shape Geet with us
        </p>
        <p className="mt-2 text-sm leading-relaxed text-mist-300">
          Tell us what to improve — new genres, bugs, or features you want next.
          Your note goes straight into our feedback board.
        </p>
      </div>
      <div
        className="formsapp_button"
        formsapp-id="65da3e26cd824c8379e235d7"
      />
    </div>
  );
};

export default FeedbackForm;

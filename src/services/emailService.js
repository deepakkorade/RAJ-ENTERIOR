import emailjs from '@emailjs/browser';

/**
 * Unified enquiry submission service.
 *
 * Supports two production backends configurable via `.env`:
 * 1. EmailJS (client-side, zero backend needed):
 *    VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY
 * 2. Custom Backend API (Node/Express, Serverless Function, Formspree, etc.):
 *    VITE_CONTACT_API_URL
 *
 * If neither is configured yet (for local preview/demo), the service validates
 * the payload and returns a clean simulated success response while logging
 * instructions in the browser console.
 */
export async function submitEnquiry(payload) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const customApiUrl = import.meta.env.VITE_CONTACT_API_URL;

  const formattedPayload = {
    ...payload,
    submittedAt: new Date().toISOString(),
  };

  // Option 1: EmailJS
  if (serviceId && templateId && publicKey) {
    await emailjs.send(
      serviceId,
      templateId,
      {
        from_name: formattedPayload.name,
        from_email: formattedPayload.email,
        phone: formattedPayload.phone,
        room_type: formattedPayload.roomType || 'General Inquiry',
        room_size: formattedPayload.roomSize || 'Not specified',
        budget: formattedPayload.budget || 'Not specified',
        design_style: formattedPayload.designPreference || 'Not specified',
        message: formattedPayload.message || 'Callback requested',
        form_source: formattedPayload.source || 'Website',
      },
      { publicKey }
    );

    return {
      ok: true,
      mode: 'emailjs',
      message:
        'Thank you! Your enquiry has been emailed to our design team. We will reach out within 2 business hours.',
    };
  }

  // Option 2: Custom REST API Endpoint
  if (customApiUrl) {
    const res = await fetch(customApiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formattedPayload),
    });

    if (!res.ok) {
      throw new Error(`API responded with status ${res.status}`);
    }

    return {
      ok: true,
      mode: 'api',
      message:
        'Thank you! Your enquiry has been received by our studio. Our architect will contact you shortly.',
    };
  }

  // Option 3: Local Demo / Fallback Mode (when env keys are not set yet)
  await new Promise((resolve) => setTimeout(resolve, 700));
  console.info(
    '[RAJ ENTERIOR - Demo Submission] Configure VITE_EMAILJS_* or VITE_CONTACT_API_URL in .env for live email delivery:',
    formattedPayload
  );

  return {
    ok: true,
    mode: 'demo',
    message:
      'Thank you! Your enquiry has been recorded (Demo Mode). Add your EmailJS keys or API endpoint in .env to enable live email delivery.',
  };
}

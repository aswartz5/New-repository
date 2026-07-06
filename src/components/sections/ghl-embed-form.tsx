import Script from "next/script";

export default function GHLEmbedForm({
  formId,
  formName,
  height,
}: {
  formId: string;
  formName: string;
  height: number;
}) {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-border-strong bg-card"
      style={{ minHeight: height }}
    >
      <iframe
        src={`https://api.leadconnectorhq.com/widget/form/${formId}`}
        style={{ width: "100%", height: "100%", minHeight: height, border: "none", borderRadius: "16px" }}
        id={`inline-${formId}`}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name={formName}
        data-height={height}
        data-layout-iframe-id={`inline-${formId}`}
        data-form-id={formId}
        title={formName}
      />
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
    </div>
  );
}

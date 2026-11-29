import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/content/site";
import { formatDate } from "@/lib/format";

export type CertificateData = {
  studentName: string;
  courseName: string;
  certificateId: string;
  issueDate: string; // YYYY-MM-DD
};

/**
 * Sanctum Cyber certificate layout (landscape, ~A4 ratio).
 * Replace or adjust this to match the official certificate reference design once supplied.
 */
export function CertificateTemplate({ data, sample = false }: { data: CertificateData; sample?: boolean }) {
  const { signatoryName, signatoryTitle } = siteConfig.certificate;
  const verifyUrl = `${siteConfig.url.replace(/^https?:\/\//, "")}/certifications`;

  return (
    <div className="relative aspect-[1.414] w-full overflow-hidden rounded-xl bg-navy-900 text-center shadow-[0_30px_80px_-20px_rgb(8_127_199/0.5)] [container-type:inline-size]">
      {/* layered silver / blue frame */}
      <div className="absolute inset-[1.6cqw] rounded-lg border-[0.25cqw] border-silver/60" />
      <div className="absolute inset-[2.4cqw] rounded-md border-[0.12cqw] border-cyan/40" />
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="absolute -left-[10cqw] -top-[10cqw] h-[35cqw] w-[35cqw] rounded-full bg-electric/25 blur-[8cqw]" />
      <div className="absolute -bottom-[12cqw] -right-[8cqw] h-[35cqw] w-[35cqw] rounded-full bg-cyan/20 blur-[8cqw]" />

      {sample && (
        <span className="absolute right-[4cqw] top-[4cqw] rounded-full border border-amber-300/50 bg-amber-300/10 px-[1.4cqw] py-[0.4cqw] font-mono text-[1.3cqw] tracking-[0.3em] text-amber-200">
          SAMPLE
        </span>
      )}

      <div className="relative flex h-full flex-col items-center justify-between px-[8cqw] py-[6cqw]">
        <div className="flex flex-col items-center">
          <span className="font-display text-[2.6cqw] font-bold tracking-[0.35em] text-metallic">
            SANCTUM <span className="text-cyan">CYBER</span>
          </span>
          <span className="mt-[0.6cqw] font-mono text-[1.1cqw] tracking-[0.45em] text-silver/70">{siteConfig.tagline}</span>
        </div>

        <div className="flex flex-col items-center">
          <h3 className="whitespace-nowrap font-display text-[3.6cqw] font-bold uppercase tracking-[0.1em] text-white">Certificate of Achievement</h3>
          <div className="my-[1.4cqw] h-[0.2cqw] w-[22cqw] bg-gradient-to-r from-transparent via-cyan to-transparent" />
          <p className="text-[1.7cqw] text-silver/80">This is to certify that</p>
          <p className="mt-[1.2cqw] font-display text-[5cqw] font-semibold leading-tight text-gradient">{data.studentName}</p>
          <p className="mt-[1.2cqw] text-[1.7cqw] text-silver/80">has successfully completed the</p>
          <p className="mt-[0.8cqw] font-display text-[2.6cqw] font-semibold text-white">{data.courseName}</p>
        </div>

        <div className="grid w-full grid-cols-3 items-end gap-[3cqw] text-[1.35cqw]">
          <div className="text-left">
            <p className="font-mono text-[1.1cqw] uppercase tracking-[0.2em] text-silver-dim">Certificate ID</p>
            <p className="mt-[0.4cqw] font-mono font-semibold text-cyan">{data.certificateId}</p>
            <p className="mt-[1cqw] font-mono text-[1.1cqw] uppercase tracking-[0.2em] text-silver-dim">Issue date</p>
            <p className="mt-[0.4cqw] font-semibold text-white">{formatDate(data.issueDate)}</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex h-[9cqw] w-[9cqw] items-center justify-center rounded-full border-[0.3cqw] border-silver/60 bg-gradient-to-br from-electric/40 to-navy-800 shadow-[0_0_3cqw_-0.5cqw_#20bceb]">
              <ShieldCheck className="h-[4.5cqw] w-[4.5cqw] text-white" strokeWidth={1.5} />
            </div>
          </div>
          <div className="text-right">
            <div className="ml-auto h-[3cqw] w-[20cqw]" />
            <div className="ml-auto h-[0.12cqw] w-[20cqw] bg-silver/60" />
            <p className="mt-[0.6cqw] font-semibold text-white">{signatoryName || "Authorized Signatory"}</p>
            <p className="text-[1.15cqw] text-silver-dim">{signatoryTitle || siteConfig.name}</p>
          </div>
        </div>
        <p className="absolute bottom-[3.2cqw] left-0 right-0 text-[1cqw] text-silver/50">
          Verify this certificate at {verifyUrl}
        </p>
      </div>
    </div>
  );
}

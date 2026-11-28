import React, { useState } from 'react';
import { Award, Calendar, Eye, Upload, X } from 'lucide-react';
import { CertificateItem } from '../types/portfolio';
import { PortfolioImage } from './PortfolioImage';

interface CertificatesSectionProps {
  certificates: CertificateItem[];
  ownerName: string;
  onManageCertificates: () => void;
}

export const CertificatesSection: React.FC<CertificatesSectionProps> = ({
  certificates,
  ownerName,
  onManageCertificates,
}) => {
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null);

  const renderCertificateGraphic = (cert: CertificateItem, large = false) => {
    if (cert.imageUrl) {
      return (
        <PortfolioImage
          src={cert.imageUrl}
          alt={cert.title}
          fallbackTitle={cert.title}
          className="w-full h-full object-cover"
        />
      );
    }

    // Crisp architectural placeholder certificate frame (no fake image URLs)
    return (
      <div
        className={`w-full h-full flex flex-col justify-between bg-gradient-to-br from-[#FAFBFD] via-[#F2EFFB] to-[#E6E1F9] dark:from-[#0C1930] dark:via-[#112140] dark:to-[#1E244D] ${
          large ? 'p-8 sm:p-10' : 'p-5'
        } border border-[#DCD6F5] dark:border-[#2A3960]`}
      >
        <div className="flex items-center justify-between">
          <div className="w-9 h-9 rounded-lg bg-[#0B192C] dark:bg-[#B8ADF8] text-white dark:text-[#07101F] flex items-center justify-center">
            <Award className="w-4 h-4" />
          </div>
          <span className="font-mono-tabular text-[11px] text-[#5B4BC4] dark:text-[#C8BFF8]">
            Credential Placeholder
          </span>
        </div>

        <div className="my-auto py-3">
          <p className="text-[11px] font-medium text-[#596883] dark:text-[#98A7C4] mb-1">
            Awarded to {ownerName}
          </p>
          <p
            className={`font-display font-bold text-[#0B192C] dark:text-white leading-snug ${
              large ? 'text-xl sm:text-2xl' : 'text-sm line-clamp-2'
            }`}
          >
            {cert.title}
          </p>
        </div>

        <div className="pt-3 border-t border-[#DCD6F5] dark:border-[#243558] flex items-center justify-between gap-2 text-[11px] text-[#4A5873] dark:text-[#A9B8D4]">
          <span className="truncate">{cert.issuer}</span>
          <span className="font-mono-tabular shrink-0">{cert.completionDate}</span>
        </div>
      </div>
    );
  };

  return (
    <section
      id="certificates"
      className="py-20 lg:py-24 bg-[#F5F6FA] dark:bg-[#091426] border-b border-[#E3E5F2] dark:border-[#1B2B47]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-[#5B4BC4] dark:text-[#B8ADF8] mb-2">
              Certificates &amp; Achievements
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white">
              Credentials &amp; Verified Learning
            </h2>
            <p className="text-sm text-[#4A5873] dark:text-[#9CADCA] mt-2 max-w-2xl">
              Placeholder certificates are shown below until you upload your actual certificate images and details.
            </p>
          </div>

          <button
            type="button"
            onClick={onManageCertificates}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border border-[#DCE0EE] dark:border-[#233554] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-[#E8E4FA] hover:border-[#7C6AE6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload / Add Certificate</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <article
              key={cert.id}
              className="group flex flex-col rounded-2xl overflow-hidden border border-[#E2E5F2] dark:border-[#1D2F4E] bg-white dark:bg-[#0C192F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9E92EC] dark:hover:border-[#7C6AE6]"
            >
              <div className="aspect-[4/3] overflow-hidden border-b border-[#E6E8F4] dark:border-[#1A2B48]">
                {renderCertificateGraphic(cert)}
              </div>

              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#596883] dark:text-[#98A7C4] mb-2">
                    <span>{cert.issuer}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#0B192C] dark:text-white leading-snug mb-3">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-[#4A5873] dark:text-[#A9B8D4] mb-5">
                    <Calendar className="w-3.5 h-3.5 text-[#5B4BC4] dark:text-[#B8ADF8]" />
                    <span className="font-mono-tabular">{cert.completionDate}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCertificate(cert)}
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg text-xs font-medium bg-[#0B192C] text-white hover:bg-[#172E50] dark:bg-[#B8ADF8] dark:text-[#07101F] dark:hover:bg-[#D0C8FC] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Certificate</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {activeCertificate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07101F]/75 backdrop-blur-sm"
          onClick={() => setActiveCertificate(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-white dark:bg-[#0C192F] border border-[#DCE0EE] dark:border-[#233554] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveCertificate(null)}
              aria-label="Close certificate preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 dark:bg-[#0B192C]/95 text-[#0B192C] dark:text-white border border-[#DCE0EE] dark:border-[#233554] flex items-center justify-center hover:border-[#7C6AE6] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E6E8F4] dark:border-[#1A2B48]">
              {renderCertificateGraphic(activeCertificate, true)}
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-[#5B4BC4] dark:text-[#B8ADF8] mb-1">
                {activeCertificate.issuer}
              </p>
              <h3
                id="cert-modal-title"
                className="font-display text-xl sm:text-2xl font-bold text-[#0B192C] dark:text-white mb-2"
              >
                {activeCertificate.title}
              </h3>
              <p className="font-mono-tabular text-xs text-[#4A5873] dark:text-[#9CADCA] mb-4">
                Completed: {activeCertificate.completionDate}
              </p>
              <p className="text-sm text-[#4A5873] dark:text-[#A9B8D4] leading-relaxed">
                {activeCertificate.credentialNote}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

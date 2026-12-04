import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  QrCode,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  EmptyState,
  ErrorBanner,
  QrCodeImage,
  QrScannerModal,
  SoftCard,
  StatusPill,
} from '../components/Common';
import { downloadCertificatePdf } from '../lib/certificatePdf';
import { buildCertificateQrPayload, parseQrPayload } from '../lib/qr';
import type {
  CertificateVerification,
  CourseCertificate,
  UserProfile,
} from '../types/models';

export function CertificatesPage({
  profile,
  certificates,
  onVerifyToken,
  onRevokeCertificate,
}: {
  profile: UserProfile;
  certificates: CourseCertificate[];
  onVerifyToken: (token: string) => Promise<CertificateVerification>;
  onRevokeCertificate: (cert: CourseCertificate, reason: string) => Promise<void>;
}) {
  const isFaculty = profile.role === 'FACULTY';
  const [tokenInput, setTokenInput] = useState('');
  const [verification, setVerification] = useState<CertificateVerification | null>(null);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [showScanner, setShowScanner] = useState(false);

  const [qrModalCert, setQrModalCert] = useState<CourseCertificate | null>(null);
  const [revokeTarget, setRevokeTarget] = useState<CourseCertificate | null>(null);
  const [revokeReason, setRevokeReason] = useState('');
  const [busy, setBusy] = useState(false);

  const runVerify = async (rawToken: string) => {
    const parsed = parseQrPayload(rawToken);
    const token = parsed ? parsed.token : rawToken.trim();
    setTokenInput(token);
    setVerifyError(null);
    setVerification(null);
    setVerifying(true);
    try {
      const res = await onVerifyToken(token);
      setVerification(res);
    } catch (err) {
      setVerifyError(err instanceof Error ? err.message : 'Verification failed.');
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1E1B4B]">Certificates & Verification</h1>
          <p className="text-sm text-[#5B5F7A]">
            {isFaculty
              ? 'View issued student credentials, inspect QR proofs, or revoke invalid certificates'
              : 'Download official PDF certificates and verify credentials via QR or token'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowScanner(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B4CE4] text-white text-sm font-semibold hover:bg-[#4338CA]"
        >
          <QrCode className="w-4 h-4" /> Scan Certificate QR
        </button>
      </div>

      {/* Verification Box */}
      <SoftCard className="space-y-4">
        <h2 className="text-base font-bold text-[#1E1B4B]">Verify a Certificate</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (tokenInput.trim()) void runVerify(tokenInput);
          }}
          className="flex flex-col sm:flex-row gap-2.5"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#5B5F7A] absolute left-3.5 top-3" />
            <input
              type="text"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder="Enter verification token (e.g. VER_...) or atoai://verify/..."
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={verifying || !tokenInput.trim()}
            className="px-5 py-2.5 rounded-xl bg-[#5B4CE4] text-white text-sm font-semibold hover:bg-[#4338CA] disabled:opacity-50"
          >
            {verifying ? 'Checking...' : 'Verify'}
          </button>
        </form>

        {verifyError && <ErrorBanner message={verifyError} onDismiss={() => setVerifyError(null)} />}

        {verification && (
          <div
            className={`p-4 rounded-2xl border space-y-2 ${
              verification.status === 'VALID'
                ? 'bg-[#CCFBF1]/45 border-[#0D9488]/30'
                : 'bg-[#FEE2E2]/55 border-[#DC2626]/30'
            }`}
          >
            <div className="flex items-center justify-between">
              <StatusPill tone={verification.status === 'VALID' ? 'mint' : 'rose'}>
                {verification.status === 'VALID' ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <ShieldAlert className="w-3.5 h-3.5" />
                )}
                {verification.status === 'VALID' ? 'Authentic & Valid' : 'REVOKED'}
              </StatusPill>
              <span className="text-xs font-mono text-[#5B5F7A]">
                {verification.certificateNumber}
              </span>
            </div>
            <div className="text-sm font-bold text-[#1E1B4B]">
              Awarded to {verification.studentName}
            </div>
            <div className="text-xs text-[#5B5F7A]">
              Course: <span className="font-semibold">{verification.courseName}</span> • Issued by{' '}
              {verification.issuingPlatform} on{' '}
              {new Date(verification.completionDateMillis).toLocaleDateString()}
            </div>
            {verification.status === 'REVOKED' && verification.revocationReason && (
              <p className="text-xs text-[#DC2626] font-medium">
                Reason: {verification.revocationReason}
              </p>
            )}
          </div>
        )}
      </SoftCard>

      {/* Certificates List */}
      {certificates.length === 0 ? (
        <EmptyState
          icon={<Award className="w-6 h-6" />}
          title="No Certificates Yet"
          subtitle={
            isFaculty
              ? 'Certificates are automatically issued when enrolled students complete all requirements of your courses.'
              : 'Complete all lessons, quizzes, and required assessments in a course to earn your verified certificate.'
          }
        />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {certificates.map((cert) => (
            <SoftCard key={cert.id} className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/certificate-seal.jpg"
                    alt="Seal"
                    className="w-12 h-12 rounded-xl object-cover border border-[#E4DFFA]"
                  />
                  <div>
                    <h3 className="font-bold text-base text-[#1E1B4B]">{cert.courseName}</h3>
                    <p className="text-xs text-[#5B5F7A]">
                      {cert.studentName} • {cert.courseSubject}
                    </p>
                  </div>
                </div>
                <StatusPill tone={cert.status === 'VALID' ? 'mint' : 'rose'}>
                  {cert.status}
                </StatusPill>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF9FF] border border-[#E4DFFA] text-xs text-[#5B5F7A] space-y-1">
                <div>
                  <span className="font-semibold text-[#1E1B4B]">Certificate #:</span>{' '}
                  <span className="font-mono">{cert.certificateNumber}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#1E1B4B]">Token:</span>{' '}
                  <span className="font-mono">{cert.verificationToken}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#1E1B4B]">Issued:</span>{' '}
                  {new Date(cert.completionDateMillis).toLocaleDateString()} • Instructor:{' '}
                  {cert.facultyName}
                </div>
                {cert.status === 'REVOKED' && cert.revocationReason && (
                  <div className="text-[#DC2626]">Revoked: {cert.revocationReason}</div>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void downloadCertificatePdf(cert)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5B4CE4] text-white text-xs font-semibold hover:bg-[#4338CA]"
                >
                  <Download className="w-3.5 h-3.5" /> Download PDF
                </button>
                <button
                  type="button"
                  onClick={() => setQrModalCert(cert)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F3F0FF] text-[#5B4CE4] text-xs font-semibold hover:bg-[#EDE9FE]"
                >
                  <QrCode className="w-3.5 h-3.5" /> Show QR
                </button>
                {isFaculty && cert.status === 'VALID' && (
                  <button
                    type="button"
                    onClick={() => {
                      setRevokeTarget(cert);
                      setRevokeReason('');
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FEE2E2] text-[#DC2626] text-xs font-semibold hover:bg-[#FECACA]"
                  >
                    Revoke
                  </button>
                )}
              </div>
            </SoftCard>
          ))}
        </div>
      )}

      {showScanner && (
        <QrScannerModal
          title="Scan Certificate QR"
          placeholder="atoai://verify/VER_..."
          onDetected={(raw) => {
            setShowScanner(false);
            void runVerify(raw);
          }}
          onClose={() => setShowScanner(false)}
        />
      )}

      {qrModalCert && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="soft-card w-full max-w-sm p-6 text-center space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base">Verification QR</h3>
              <button type="button" onClick={() => setQrModalCert(null)}>
                <X className="w-5 h-5 text-[#5B5F7A]" />
              </button>
            </div>
            <div className="flex justify-center">
              <QrCodeImage value={buildCertificateQrPayload(qrModalCert.verificationToken)} />
            </div>
            <p className="text-xs font-mono text-[#5B5F7A] break-all">
              {qrModalCert.verificationToken}
            </p>
          </div>
        </div>
      )}

      {revokeTarget && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="soft-card w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base">Revoke Certificate</h3>
              <button type="button" onClick={() => setRevokeTarget(null)}>
                <X className="w-5 h-5 text-[#5B5F7A]" />
              </button>
            </div>
            <p className="text-xs text-[#5B5F7A]">
              Revoking <strong>{revokeTarget.certificateNumber}</strong> will mark it as REVOKED on
              all verification checks.
            </p>
            <textarea
              rows={3}
              value={revokeReason}
              onChange={(e) => setRevokeReason(e.target.value)}
              placeholder="Enter revocation reason (min 4 chars)..."
              className="w-full px-3 py-2 rounded-xl border border-[#E4DFFA] bg-[#FAF9FF] text-sm"
            />
            <button
              type="button"
              disabled={busy || revokeReason.trim().length < 4}
              onClick={async () => {
                setBusy(true);
                try {
                  await onRevokeCertificate(revokeTarget, revokeReason);
                  setRevokeTarget(null);
                } finally {
                  setBusy(false);
                }
              }}
              className="w-full py-2.5 rounded-xl bg-[#DC2626] text-white text-sm font-semibold disabled:opacity-50"
            >
              {busy ? 'Revoking...' : 'Confirm Revocation'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

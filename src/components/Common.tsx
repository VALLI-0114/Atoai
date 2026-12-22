import React, { useEffect, useId, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { AlertCircle, Camera, ImageUp, Loader2, X } from 'lucide-react';
import { generateQrDataUrl } from '../lib/qr';

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <img
        src="/images/a2ai-logo.png"
        alt="A2AI"
        className="h-9 w-auto object-contain"
      />
      <img
        src="/images/jntugv-logo.png"
        alt="JNTU-GV"
        className="h-9 w-9 object-contain"
      />
      {!compact && (
        <div className="leading-tight">
          <div className="font-bold text-sm tracking-tight text-[#1D2D35]">Learning & ExamFlow</div>
        </div>
      )}
    </div>
  );
}

export function SoftCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`soft-card p-5 ${className}`}>{children}</div>;
}

export function StatusPill({
  children,
  tone = 'indigo',
}: {
  children: React.ReactNode;
  tone?: 'indigo' | 'blue' | 'mint' | 'amber' | 'rose' | 'slate';
}) {
  const styles: Record<string, string> = {
    indigo: 'bg-[#FFF0F1] text-[#E15B64]',
    blue: 'bg-[#E0F2FE] text-[#2563EB]',
    mint: 'bg-[#CCFBF1] text-[#0D9488]',
    amber: 'bg-[#FEF3C7] text-[#B45309]',
    rose: 'bg-[#FEE2E2] text-[#DC2626]',
    slate: 'bg-[#F1F5F9] text-[#1D2D35]',
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${styles[tone]}`}
    >
      {children}
    </span>
  );
}

export function LoadingBox({ label = 'Loading...' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 gap-3 text-[#5B5F7A]">
      <Loader2 className="w-7 h-7 animate-spin text-[#5B4CE4]" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}

export function ErrorBanner({
  message,
  onDismiss,
}: {
  message: string;
  onDismiss?: () => void;
}) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#991B1B] text-sm">
      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#DC2626]" />
      <div className="flex-1">{message}</div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="text-[#991B1B] hover:opacity-75 p-0.5"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  subtitle,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  action?: React.ReactNode;
}) {
  return (
    <SoftCard className="text-center py-12 flex flex-col items-center gap-3">
      <div className="w-12 h-12 rounded-2xl bg-[#F3F0FF] text-[#5B4CE4] flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-base font-bold text-[#1E1B4B]">{title}</h3>
      <p className="text-sm text-[#5B5F7A] max-w-md">{subtitle}</p>
      {action && <div className="mt-2">{action}</div>}
    </SoftCard>
  );
}

export function QrCodeImage({
  value,
  size = 200,
  className = '',
}: {
  value: string;
  size?: number;
  className?: string;
}) {
  const [src, setSrc] = useState<string>('');

  useEffect(() => {
    let active = true;
    generateQrDataUrl(value, size * 2).then((url) => {
      if (active) setSrc(url);
    });
    return () => {
      active = false;
    };
  }, [value, size]);

  if (!src) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`rounded-2xl bg-[#F3F0FF] animate-pulse ${className}`}
      />
    );
  }

  return (
    <img
      src={src}
      alt="QR Code"
      style={{ width: size, height: size }}
      className={`rounded-2xl border border-[#E4DFFA] bg-white p-2 ${className}`}
    />
  );
}

export function QrScannerModal({
  title,
  placeholder,
  onDetected,
  onClose,
}: {
  title: string;
  placeholder: string;
  onDetected: (rawText: string) => void;
  onClose: () => void;
}) {
  const regionId = useId().replace(/:/g, '_');
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [manualValue, setManualValue] = useState('');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraActive, setCameraActive] = useState(false);

  const stopCamera = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop();
      } catch {
        // ignore if already stopped
      }
      try {
        await scannerRef.current.clear();
      } catch {
        // ignore clear errors
      }
      scannerRef.current = null;
      setCameraActive(false);
    }
  };

  useEffect(() => {
    return () => {
      void stopCamera();
    };
  }, []);

  const startCamera = async () => {
    setCameraError(null);
    await stopCamera();
    try {
      const html5Qr = new Html5Qrcode(regionId);
      scannerRef.current = html5Qr;
      setCameraActive(true);

      let cameraConfig: string | { facingMode: string } = { facingMode: 'environment' };
      try {
        const cameras = await Html5Qrcode.getCameras();
        if (cameras.length > 0) {
          const backCam = cameras.find((c) => /back|rear|environment/i.test(c.label));
          cameraConfig = (backCam || cameras[0]).id;
        }
      } catch {
        cameraConfig = { facingMode: 'user' };
      }

      await html5Qr.start(
        cameraConfig,
        { fps: 10, qrbox: { width: 220, height: 220 } },
        (decodedText) => {
          void stopCamera().then(() => onDetected(decodedText));
        },
        () => {}
      );
    } catch (err) {
      setCameraActive(false);
      setCameraError(
        err instanceof Error
          ? `${err.message}. You can upload the QR image or paste the token below.`
          : 'Camera unavailable or permission denied. Upload the QR image or paste the token below.'
      );
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCameraError(null);
    await stopCamera();
    try {
      const fileScanner = new Html5Qrcode(`${regionId}_file`);
      const decodedText = await fileScanner.scanFile(file, false);
      try {
        await fileScanner.clear();
      } catch {
        // ignore
      }
      onDetected(decodedText);
    } catch {
      setCameraError('Could not find a valid QR code in that image. Please try another QR image or paste the token.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="soft-card w-full max-w-md p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-[#1D2D35]">{title}</h3>
          <button
            type="button"
            onClick={() => {
              void stopCamera();
              onClose();
            }}
            className="p-1.5 rounded-xl hover:bg-[#FFF0F1] text-[#4B5563]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          <div className="w-full min-h-[220px] rounded-2xl bg-[#F5F6F8] border border-[#E5E7EB] flex flex-col items-center justify-center overflow-hidden">
            {/* Keep html5-qrcode mount node empty so React never collides with its <video> */}
            <div id={regionId} className={cameraActive ? 'w-full' : 'hidden'} />
            <div id={`${regionId}_file`} className="hidden" />

            {!cameraActive && (
              <div className="p-6 text-center space-y-3">
                <Camera className="w-8 h-8 text-[#F28B82] mx-auto" />
                <p className="text-xs text-[#4B5563]">
                  Scan Faculty&apos;s Exam QR with your camera or upload the shared QR image.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={startCamera}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F28B82] text-white text-xs font-bold hover:bg-[#EC756C] transition"
                  >
                    <Camera className="w-3.5 h-3.5" /> Start Camera
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2D3134] text-white text-xs font-bold hover:bg-[#1D2D35] transition"
                  >
                    <ImageUp className="w-3.5 h-3.5" /> Upload QR Image
                  </button>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            )}
          </div>

          {cameraActive && (
            <button
              type="button"
              onClick={() => void stopCamera()}
              className="w-full py-2 rounded-xl border border-[#E5E7EB] text-xs font-semibold text-[#4B5563] hover:bg-[#F5F6F8]"
            >
              Stop Camera
            </button>
          )}

          {cameraError && <p className="text-xs text-[#DC2626] font-medium">{cameraError}</p>}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (manualValue.trim()) {
                void stopCamera();
                onDetected(manualValue.trim());
              }
            }}
            className="space-y-2 pt-2 border-t border-[#E5E7EB]"
          >
            <label className="block text-xs font-semibold text-[#4B5563]">
              Or paste QR payload / access token
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={manualValue}
                onChange={(e) => setManualValue(e.target.value)}
                placeholder={placeholder}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-[#F5F6F8] text-sm text-[#1D2D35] focus:outline-none focus:ring-2 focus:ring-[#F28B82]/40"
              />
              <button
                type="submit"
                disabled={!manualValue.trim()}
                className="px-4 py-2.5 rounded-xl bg-[#F28B82] text-white text-sm font-bold disabled:opacity-50 hover:bg-[#EC756C]"
              >
                Start
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

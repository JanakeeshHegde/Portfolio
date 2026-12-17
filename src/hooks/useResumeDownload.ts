import { useCallback, useState } from 'react';
import { RESUME_FILENAME, RESUME_URL } from '../data/portfolio';

export type ResumeStatus = 'idle' | 'checking' | 'downloaded' | 'unavailable';

export function useResumeDownload() {
  const [status, setStatus] = useState<ResumeStatus>('idle');

  const triggerDownload = useCallback(async () => {
    setStatus('checking');
    try {
      const response = await fetch(RESUME_URL, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') ?? '';
      const isPdf = response.ok && contentType.toLowerCase().includes('pdf');

      if (!isPdf) {
        setStatus('unavailable');
        return;
      }

      const link = document.createElement('a');
      link.href = RESUME_URL;
      link.download = RESUME_FILENAME;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setStatus('downloaded');
      window.setTimeout(() => setStatus('idle'), 3500);
    } catch {
      setStatus('unavailable');
    }
  }, []);

  const dismissNotice = useCallback(() => {
    setStatus('idle');
  }, []);

  return { status, triggerDownload, dismissNotice };
}

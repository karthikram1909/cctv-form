import { CheckCircle, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

interface StatusPopupProps {
  status: 'success' | 'error' | 'idle';
  onClose: () => void;
}

export function StatusPopup({ status, onClose }: StatusPopupProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (status !== 'idle') {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 300); // Wait for exit animation
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [status, onClose]);

  if (status === 'idle') return null;

  return (
    <div className={`fixed inset-0 flex items-center justify-center z-50 pointer-events-none transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <div className={`bg-white rounded-2xl shadow-2xl p-8 flex flex-col items-center transform transition-transform duration-500 ${isVisible ? 'scale-100 translate-y-0' : 'scale-90 translate-y-4'}`}>
        {status === 'success' ? (
          <div className="rounded-full bg-green-100 p-4 mb-4 animate-[bounce_1s_ease-in-out_1]">
            <CheckCircle className="w-16 h-16 text-green-600" />
          </div>
        ) : (
          <div className="rounded-full bg-red-100 p-4 mb-4 animate-[shake_0.5s_ease-in-out_1]">
            <XCircle className="w-16 h-16 text-red-600" />
          </div>
        )}
        
        <h3 className={`text-xl font-bold mb-2 ${status === 'success' ? 'text-green-800' : 'text-red-800'}`}>
          {status === 'success' ? 'Submitted!' : 'Failed!'}
        </h3>
        <p className="text-gray-600 text-center text-sm">
          {status === 'success' 
            ? "We've received your enquiry." 
            : "Please try again later."}
        </p>
      </div>
      <div className="absolute inset-0 bg-black/20 -z-10" />
    </div>
  );
}
